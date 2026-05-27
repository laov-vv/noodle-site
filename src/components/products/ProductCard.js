'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function ProductCard({ name, desc, image, href }) {
  const t = useTranslations('products');

  return (
    <Link href={href} className="group block">
      <div className="bg-white rounded-2xl border border-sand/10 overflow-hidden hover:shadow-lg hover:border-sand/30 transition-all duration-300">
        {/* Image area */}
        <div className="aspect-square bg-warm-white flex items-center justify-center p-8 group-hover:bg-sand/5 transition-colors">
          <div className="w-32 h-32 rounded-full bg-sand/10 flex items-center justify-center">
            <svg className="w-16 h-16 text-sand/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-dark mb-2 group-hover:text-sand transition-colors">
            {name}
          </h3>
          <p className="text-sm text-earth/60 mb-4 line-clamp-2">
            {desc}
          </p>
          <span className="text-sm font-medium text-sand group-hover:text-sand/80 transition-colors">
            {t('viewDetails')} &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
