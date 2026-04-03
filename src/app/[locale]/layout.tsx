import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { i18n, type Locale } from '@/lib/i18n/config';
import { LocaleLayoutClient } from '@/components/layout/LocaleLayoutClient';

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale: locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  
  if (!i18n.locales.includes(locale)) {
    return { title: 'Not Found' };
  }
  
  const titles: Record<Locale, string> = {
    uz: 'Frontend Dasturchi',
    ru: 'Frontend-razrabotchik',
    en: 'Frontend Developer',
  };
  
  const descriptions: Record<Locale, string> = {
    uz: 'Zamonaviy veb-ilovalar yarataman',
    ru: 'Sozdau cifrovye produkty budushchego',
    en: 'Creating digital products of the future',
  };
  
  return {
    title: titles[locale],
    description: descriptions[locale],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  
  if (!i18n.locales.includes(locale)) {
    notFound();
  }
  
  return <LocaleLayoutClient locale={locale}>{children}</LocaleLayoutClient>;
}
