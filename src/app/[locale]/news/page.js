import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function NewsPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'news' });

  // Placeholder — articles come from Decap CMS in production
  const articles = [];

  return (
    <div className="min-h-screen">
      <section className="relative py-20 pattern-geo">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-earth/70">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-4xl mx-auto">
        {articles.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-sand/10 flex items-center justify-center">
              <svg className="w-10 h-10 text-sand/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <p className="text-earth/50 text-lg">{t('noNews')}</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {articles.map((article, idx) => (
              <article key={idx} className="bg-white rounded-2xl border border-sand/20 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <time className="text-sm text-teal font-medium">{article.date}</time>
                  <h2 className="text-xl font-bold text-dark mt-2 mb-3">
                    {article.title}
                  </h2>
                  <p className="text-earth/70 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/${locale}/news/${article.slug}`}
                    className="text-sand font-medium hover:text-sand/80 transition-colors"
                  >
                    {t('readMore')} &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
