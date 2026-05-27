import { getTranslations } from 'next-intl/server';

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  const timeline = t.raw('timeline.items');

  return (
    <div className="min-h-screen">
      {/* Hero */}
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

      {/* Story */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg leading-relaxed text-earth/80 mb-6">
              {t('story')}
            </p>
            <blockquote className="border-l-4 border-sand pl-6 italic text-earth/70 text-lg">
              &ldquo;{t('mission')}&rdquo;
            </blockquote>
          </div>
          <div className="aspect-[4/3] bg-warm-white rounded-2xl border-2 border-sand/20 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-teal/10 flex items-center justify-center">
                <svg className="w-12 h-12 text-teal/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <p className="text-earth/40 text-sm">Factory Photo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 bg-dark/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-dark text-center mb-12">
            {t('timeline.title')}
          </h2>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-sand/30" />

            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative pl-20">
                  {/* Dot */}
                  <div className="absolute left-5 top-1 w-6 h-6 rounded-full bg-sand border-4 border-warm-white shadow-sm" />
                  {/* Content */}
                  <div>
                    <span className="text-teal font-bold text-lg">{item.year}</span>
                    <p className="text-earth/80 mt-1">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Factory note */}
      <section className="py-16 px-4 max-w-4xl mx-auto text-center">
        <p className="text-lg text-earth/80 leading-relaxed max-w-2xl mx-auto">
          {t('factory')}
        </p>
      </section>
    </div>
  );
}
