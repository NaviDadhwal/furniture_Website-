import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service.js';
import { env } from '../../config/env.js';
import { verifyAccessToken, verifyRefreshToken } from '../../utils/jwt.js';

const COOKIE_NAME = 'refreshToken';
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: (env.NODE_ENV === 'production' ? 'none' : 'lax') as 'none' | 'lax' | 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

export class AuthController {
  static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      const { accessToken, refreshToken, user } = await AuthService.login(email, password);

      res.cookie(COOKIE_NAME, refreshToken, COOKIE_OPTIONS);

      res.status(200).json({
        success: true,
        data: {
          accessToken,
          user
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const token = req.cookies?.[COOKIE_NAME];
      if (!token) {
        res.status(401).json({
          success: false,
          error: {
            code: 'REFRESH_TOKEN_REQUIRED',
            message: 'Refresh token cookie not provided'
          }
        });
        return;
      }

      const { accessToken, refreshToken, user } = await AuthService.refresh(token);

      res.cookie(COOKIE_NAME, refreshToken, COOKIE_OPTIONS);

      res.status(200).json({
        success: true,
        data: {
          accessToken,
          user: {
            _id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
          }
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        if (token) {
          try {
            const decoded = verifyAccessToken(token);
            if (decoded?.userId) {
              await AuthService.logout(decoded.userId);
            }
          } catch {
            // Access token might be expired, check cookie below
          }
        }
      }

      const cookieToken = req.cookies?.[COOKIE_NAME];
      if (cookieToken) {
        try {
          const decodedRefresh = verifyRefreshToken(cookieToken);
          if (decodedRefresh?.userId) {
            await AuthService.logout(decodedRefresh.userId);
          }
        } catch {
          // Ignore invalid refresh token during logout
        }
      }

      res.clearCookie(COOKIE_NAME, COOKIE_OPTIONS);
      res.status(200).json({
        success: true,
        data: {
          message: 'Logged out successfully'
        }
      });
    } catch (error) {
      next(error);
    }
  }
}
