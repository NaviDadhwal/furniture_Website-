'use client';

import React from 'react';
import { DesignSelectionProvider } from '@/context/DesignSelectionContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <DesignSelectionProvider>{children}</DesignSelectionProvider>;
};
