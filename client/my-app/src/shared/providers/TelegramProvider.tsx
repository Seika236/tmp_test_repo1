'use client';

import { useEffect } from 'react';

export default function TelegramProvider({ children }) {
  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      tg.headerColor = 'secondary_bg_color';
    }
  }, []);

  return <>{children}</>;
}