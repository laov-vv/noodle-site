import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

// Same product data — in production this comes from CMS
const products = [
  {
    id: 'classic-beef',
    name: { uz: 'Klassik mol go\'shti', ru: 'Классическая говядина', en: 'Classic Beef' },
    desc: { uz: 'An\'anaviy mol go\'shti ta\'mi', ru: 'Классический вкус говядины', en: 'Traditional beef flavor' },
    ingredients: {
      uz: 'Bug\'doy uni, palma yog\'i, tuz, mol go\'shti ekstrakti, ziravorlar, E621',
      ru: 'Пшеничная мука, пальмовое масло, соль, экстракт говядины, специи, E621',
      en: 'Wheat flour, palm oil, salt, beef extract, spices, E621',
    },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'chicken',
    name: { uz: 'Tovuq', ru: 'Курица', en: 'Chicken' },
    desc: { uz: 'Yumshoq tovuq ta\'mi', ru: 'Нежный куриный вкус', en: 'Savory chicken flavor' },
    ingredients: {
      uz: 'Bug\'doy uni, palma yog\'i, tuz, tovuq ekstrakti, ziravorlar',
      ru: 'Пшеничная мука, пальмовое масло, соль, куриный экстракт, специи',
      en: 'Wheat flour, palm oil, salt, chicken extract, spices',
    },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'spicy-lagman',
    name: { uz: 'Achchiq lag\'mon', ru: 'Острый лагман', en: 'Spicy Lagman' },
    desc: { uz: 'Markaziy Osiyo achchiq ta\'mi', ru: 'Острый вкус Центральной Азии', en: 'Central Asian spicy flavor' },
    ingredients: {
      uz: 'Bug\'doy uni, palma yog\'i, tuz, achchiq qalampir, zira, koriander',
      ru: 'Пшеничная мука, пальмовое масло, соль, острый перец, зира, кориандр',
      en: 'Wheat flour, palm oil, salt, chili pepper, cumin, coriander',
    },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'vegetable',
    name: { uz: 'Sabzavotli', ru: 'Овощная', en: 'Vegetable' },
    desc: { uz: 'Yengil sabzavotli ta\'m', ru: 'Легкий овощной вкус', en: 'Light vegetable flavor' },
    ingredients: {
      uz: 'Bug\'doy uni, palma yog\'i, tuz, sabzavot ekstrakti, quritilgan sabzavotlar',
      ru: 'Пшеничная мука, пальмовое масло, соль, овощной экстракт, сушёные овощи',
      en: 'Wheat flour, palm oil, salt, vegetable extract, dried vegetables',
    },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'tom-yum',
    name: { uz: 'Tom Yum', ru: 'Том Ям', en: 'Tom Yum' },
    desc: { uz: 'Sharqiy Osiyodan ilhomlangan', ru: 'Вдохновленный Юго-Восточной Азией', en: 'Southeast Asian inspired' },
    ingredients: {
      uz: 'Bug\'doy uni, palma yog\'i, tuz, limon o\'ti, galangal, chili',
      ru: 'Пшеничная мука, пальмовое масло, соль, лемонграсс, галангал, чили',
      en: 'Wheat flour, palm oil, salt, lemongrass, galangal, chili',
    },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'mushroom',
    name: { uz: 'Qo\'ziqorinli', ru: 'Грибная', en: 'Mushroom' },
    desc: { uz: 'Boy qo\'ziqorin ta\'mi', ru: 'Богатый грибной вкус', en: 'Rich mushroom flavor' },
    ingredients: {
      uz: 'Bug\'doy uni, palma yog\'i, tuz, qo\'ziqorin ekstrakti, quritilgan qo\'ziqorin',
      ru: 'Пшеничная мука, пальмовое масло, соль, грибной экстракт, сушёные грибы',
      en: 'Wheat flour, palm oil, salt, mushroom extract, dried mushrooms',
    },
    image: '/images/products/placeholder.svg',
  },
];

export default async function ProductDetailPage({ params }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });
  const product = products.find((p) => p.id === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <section className="max-w-4xl mx-auto px-4 py-20">
        <Link
          href={`/${locale}/products`}
          className="inline-flex items-center text-teal hover:text-teal/80 mb-8 transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('title')}
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="aspect-square bg-warm-white rounded-2xl border-2 border-sand/20 flex items-center justify-center overflow-hidden">
            <div className="text-center p-8">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-sand/10 flex items-center justify-center">
                <svg className="w-16 h-16 text-sand/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-earth/40 text-sm">Product Image</p>
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-dark mb-4">
              {product.name[locale]}
            </h1>
            <p className="text-lg text-earth/70 mb-8">
              {product.desc[locale]}
            </p>

            {/* Ingredients */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-dark mb-3">
                {t('ingredients')}
              </h2>
              <p className="text-earth/70">{product.ingredients[locale]}</p>
            </div>

            {/* Preparation */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-dark mb-3">
                {t('preparation')}
              </h2>
              <ol className="space-y-2">
                {t.raw('prepSteps').map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-earth/70">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal/10 text-teal flex items-center justify-center text-sm font-medium">
                      {idx + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
