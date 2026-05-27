import { getTranslations } from 'next-intl/server';
import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import CoverageMap from '@/components/home/CoverageMap';
import ValuesSection from '@/components/home/ValuesSection';

export default async function HomePage({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  const tProd = await getTranslations('site');

  return (
    <>
      <Hero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        cta={t('hero.cta')}
        locale={locale}
      />
      <FeaturedProducts
        title={t('features.title')}
        items={t.raw('features.items')}
      />
      <CoverageMap
        title={t('coverage.title')}
        subtitle={t('coverage.subtitle')}
        desc={t('coverage.desc')}
      />
      <ValuesSection
        title={t('values.title')}
        items={t.raw('values.items')}
      />
    </>
  );
}
