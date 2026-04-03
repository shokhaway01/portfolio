'use client';

import { PageTransition } from '@/components/layout/PageTransition';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import type { Locale } from '@/lib/i18n/config';

export function LocaleLayoutClient({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 pt-20">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer locale={locale} />
    </>
  );
}