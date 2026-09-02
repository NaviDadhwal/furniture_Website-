import { app } from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import { User } from './modules/users/user.model.js';
import http from 'http';

let server: http.Server;

async function initDefaultAdmin() {
  try {
    const existingAdmin = await User.findOne({ email: env.ADMIN_DEFAULT_EMAIL }).select('+password');
    if (!existingAdmin) {
      const admin = new User({
        name: env.ADMIN_DEFAULT_NAME,
        email: env.ADMIN_DEFAULT_EMAIL,
        password: env.ADMIN_DEFAULT_PASSWORD,
        role: 'superadmin'
      });
      await admin.save();
      logger.info(`✅ Default admin account created for ${env.ADMIN_DEFAULT_EMAIL}`);
    } else {
      const isMatch = await existingAdmin.comparePassword(env.ADMIN_DEFAULT_PASSWORD);
      if (!isMatch) {
        existingAdmin.password = env.ADMIN_DEFAULT_PASSWORD;
        existingAdmin.loginAttempts = 0;
        existingAdmin.lockUntil = null;
        await existingAdmin.save();
        logger.info(`✅ Admin password synchronized with environment configuration for ${env.ADMIN_DEFAULT_EMAIL}`);
      }
    }
  } catch (err) {
    logger.warn('Admin account auto-initialization skipped:', err);
  }
}

async function bootstrap() {
  await connectDB();
  await initDefaultAdmin();

  server = app.listen(env.PORT, () => {
    logger.info(`🚀 Spiritual Home Solutions Backend is live!`);
    console.log(`\n  ➜  Local:    http://localhost:${env.PORT}/`);
    console.log(`  ➜  API:      http://localhost:${env.PORT}/api/v1`);
    console.log(`  ➜  Health:   http://localhost:${env.PORT}/health`);
    console.log(`  ➜  Projects: http://localhost:${env.PORT}/api/v1/projects\n`);
  });

  const shutdown = async (signal: string) => {
    logger.info(`Received ${signal}. Shutting down gracefully...`);
    if (server) {
      server.close(async () => {
        logger.info('HTTP server closed.');
        await disconnectDB();
        process.exit(0);
      });
    } else {
      process.exit(0);
    }
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

process.on('unhandledRejection', (reason: unknown) => {
  logger.error('Unhandled Promise Rejection:', reason);
});

process.on('uncaughtException', (error: Error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

bootstrap();
