'use client';

import { Link } from '@/i18n/navigation';

export default function Hero({ title, subtitle, cta, locale }) {
  return (
    <section className="relative min-h-[80vh] flex items-center pattern-geo overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-sand/5" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-teal/5" />
        {/* Geometric pattern hint */}
        <svg className="absolute top-20 left-10 w-24 h-24 text-sand/10" viewBox="0 0 100 100">
          <polygon points="50,5 95,50 50,95 5,50" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-20 right-10 w-32 h-32 text-teal/10" viewBox="0 0 100 100">
          <polygon points="50,5 95,50 50,95 5,50" fill="currentColor" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-3xl">
          {/* Bowl icon */}
          <div className="w-16 h-16 mb-8 rounded-2xl bg-sand/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-sand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-dark leading-tight mb-6">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-earth/70 max-w-2xl mb-10 leading-relaxed">
            {subtitle}
          </p>
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-sand text-white font-semibold rounded-xl hover:bg-sand/90 transition-colors shadow-lg shadow-sand/20"
          >
            {cta}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-warm-white to-transparent" />
    </section>
  );
}
