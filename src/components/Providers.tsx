'use client';

import React from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {children}
    </LanguageProvider>
  );
}
