import { Hero } from '@/components/sections/home/Hero';
import { Stats } from '@/components/sections/home/Stats';
import { type Locale } from '@/lib/i18n/config';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Hero locale={locale} />
      <Stats locale={locale} />
    </>
  );
}
