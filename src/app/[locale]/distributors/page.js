import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function DistributorsPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'distributors' });
  const benefits = t.raw('benefits');

  return (
    <div className="min-h-screen">
      <section className="relative py-20 pattern-geo">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-earth/70 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div>
            <p className="text-lg text-earth/80 leading-relaxed mb-8">
              {t('desc')}
            </p>

            <h3 className="font-semibold text-dark text-lg mb-4">
              {t('countries')}
            </h3>
            <p className="text-earth/70 mb-8">
              {t('countryList')}
            </p>

            <h3 className="font-semibold text-dark text-lg mb-4">
              Benefits
            </h3>
            <ul className="space-y-3">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-3 text-earth/70">
                  <svg className="w-5 h-5 flex-shrink-0 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Card */}
          <div className="bg-white rounded-2xl border border-sand/20 p-8 shadow-sm">
            <h3 className="text-xl font-bold text-dark mb-4">
              {t('cta')}
            </h3>
            <p className="text-earth/70 mb-6">
              {t('desc')}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-block w-full text-center px-6 py-3 bg-sand text-white font-semibold rounded-xl hover:bg-sand/90 transition-colors"
            >
              {t('cta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Coverage Map Section */}
      <section className="py-16 px-4 bg-dark/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-dark text-center mb-8">
            {t('countries')}
          </h2>
          <div className="aspect-[16/9] bg-warm-white rounded-2xl border-2 border-sand/20 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-teal/10 flex items-center justify-center">
                <svg className="w-16 h-16 text-teal/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <p className="text-earth/40 text-sm">{t('countryList')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
