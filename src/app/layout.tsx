import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import ThemeProvider from 'src/theme';
import MainLayout from 'src/layouts/main';
import { CartProvider } from 'src/contexts/cart-context';

import 'src/global.css';

export const metadata: Metadata = {
  title: { default: 'نستا | مبلمان گرم و مینیمال', template: '%s | نستا' },
  description: 'فروشگاه مبل نستا؛ مبل‌های دست‌ساز با پارچه‌های باکیفیت، مجله دکوراسیون و راهنمای خرید.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <ThemeProvider>
          <CartProvider>
          <MainLayout>{children}</MainLayout>
        </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
