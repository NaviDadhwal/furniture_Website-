'use client';

import React, { useState, useEffect } from 'react';
import { AdminLoginView } from '@/components/admin/AdminLoginView';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { getStoredAdminUser, tokenStore } from '@/lib/api';
import { AdminUser } from '@/types';
import { Loader2 } from 'lucide-react';

export default function AdminPage() {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Check for existing session token & stored user
    const token = tokenStore.get();
    const user = getStoredAdminUser();

    if (token && user) {
      setCurrentUser(user);
    }
    setIsInitializing(false);
  }, []);

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#2C221E] text-[#FEFAF6] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A79277]" />
          <span className="text-xs uppercase tracking-widest text-[#D1BB9E] font-semibold">
            Loading Admin Gateway...
          </span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <AdminLoginView onLoginSuccess={(user) => setCurrentUser(user)} />;
  }

  return (
    <AdminDashboard
      currentUser={currentUser}
      onLogout={() => setCurrentUser(null)}
    />
  );
}
