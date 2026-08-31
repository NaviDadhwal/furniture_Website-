'use client';

import React from 'react';
import { DesignSelectionProvider } from '@/context/DesignSelectionContext';
import { WelcomeOfferModal } from '@/components/modals/WelcomeOfferModal';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <DesignSelectionProvider>
      {children}
      <WelcomeOfferModal delayMs={1800} />
    </DesignSelectionProvider>
  );
};

