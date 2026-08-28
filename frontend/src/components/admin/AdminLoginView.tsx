'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, Loader2, KeyRound } from 'lucide-react';
import { adminLogin } from '@/lib/api';
import { AdminUser } from '@/types';

interface AdminLoginViewProps {
  onLoginSuccess: (user: AdminUser) => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setErrorMsg('');
    setLoading(true);

    try {
      const res = await adminLogin(email.trim(), password);
      if (res.success && res.data?.user) {
        onLoginSuccess(res.data.user);
      } else {
        setErrorMsg(res.error || 'Authentication failed. Please verify your credentials.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@spiritualhomesolutions.com');
    setPassword('AdminSecurePassword123!');
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2C221E] via-[#241D19] to-[#1E1714] text-[#FEFAF6] flex flex-col justify-between relative overflow-hidden">
      {/* Luxury Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#A79277]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#D1BB9E]/10 blur-3xl pointer-events-none" />

      {/* Top Brand Bar */}
      <header className="p-6 sm:p-8 flex items-center justify-between relative z-10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#A79277] flex items-center justify-center text-[#FEFAF6] font-serif-luxury font-bold text-lg shadow-md group-hover:scale-105 transition-transform border border-[#FEFAF6]/30">
            SH
          </div>
          <div className="flex flex-col">
            <span className="font-serif-luxury font-bold text-[#FEFAF6] text-lg tracking-tight">
              Spiritual Home
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#D1BB9E]">
              Executive Portal
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs text-[#D1BB9E] hover:text-[#FEFAF6] transition-colors flex items-center gap-1.5"
        >
          <span>← Back to Website</span>
        </Link>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 relative z-10">
        <div className="w-full max-w-md bg-[#2C221E]/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl sm:rounded-[2.5rem] border border-[#A79277]/35 shadow-2xl space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#A79277]/20 border border-[#A79277]/40 text-[#D1BB9E] flex items-center justify-center mx-auto mb-3 shadow-inner">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#FEFAF6]">
              Admin Authentication
            </h1>
            <p className="text-xs sm:text-sm text-[#EAD8C0]/80">
              Sign in to manage client pipeline, lead inquiries, and BOQ estimates.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-2.5 animate-in fade-in">
              <span className="font-bold">Error:</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-[#D1BB9E] uppercase tracking-wider mb-1.5">
                Staff Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#A79277] absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@spiritualhomesolutions.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#1E1714] border border-[#A79277]/40 text-sm text-[#FEFAF6] focus:outline-none focus:ring-2 focus:ring-[#A79277] transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-[#D1BB9E] uppercase tracking-wider mb-1.5">
                Secure Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#A79277] absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#1E1714] border border-[#A79277]/40 text-sm text-[#FEFAF6] focus:outline-none focus:ring-2 focus:ring-[#A79277] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-[#A79277] hover:text-[#FEFAF6] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me Toggle */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-[#EAD8C0]/80">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#A79277] text-[#A79277] focus:ring-[#A79277] bg-[#1E1714]"
                />
                <span>Remember session</span>
              </label>

              <button
                type="button"
                onClick={handleFillDemo}
                className="text-[#D1BB9E] hover:text-[#FEFAF6] underline text-[11px] flex items-center gap-1 cursor-pointer"
              >
                <KeyRound className="w-3 h-3" />
                <span>Fill Default Credentials</span>
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl hover:shadow-[#A79277]/40 active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-[#FEFAF6]/20 disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Access Admin Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-[#A79277]/20 flex items-center justify-center gap-2 text-[11px] text-[#D1BB9E]/70 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-Bit SSL Encrypted Admin Gateway</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-xs text-[#EAD8C0]/50 relative z-10">
        © {new Date().getFullYear()} Spiritual Home Solutions Private Limited. All internal systems monitored.
      </footer>
    </div>
  );
};
