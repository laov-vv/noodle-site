import { getTranslations } from 'next-intl/server';
import ProductCard from '@/components/products/ProductCard';

// Product data — replace with CMS content later
const products = [
  {
    id: 'classic-beef',
    name: { uz: 'Klassik mol go\'shti', ru: 'Классическая говядина', en: 'Classic Beef' },
    desc: { uz: 'An\'anaviy mol go\'shti ta\'mi', ru: 'Классический вкус говядины', en: 'Traditional beef flavor' },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'chicken',
    name: { uz: 'Tovuq', ru: 'Курица', en: 'Chicken' },
    desc: { uz: 'Yumshoq tovuq ta\'mi', ru: 'Нежный куриный вкус', en: 'Savory chicken flavor' },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'spicy-lagman',
    name: { uz: 'Achchiq lag\'mon', ru: 'Острый лагман', en: 'Spicy Lagman' },
    desc: { uz: 'Markaziy Osiyo achchiq ta\'mi', ru: 'Острый вкус Центральной Азии', en: 'Central Asian spicy flavor' },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'vegetable',
    name: { uz: 'Sabzavotli', ru: 'Овощная', en: 'Vegetable' },
    desc: { uz: 'Yengil sabzavotli ta\'m', ru: 'Легкий овощной вкус', en: 'Light vegetable flavor' },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'tom-yum',
    name: { uz: 'Tom Yum', ru: 'Том Ям', en: 'Tom Yum' },
    desc: { uz: 'Sharqiy Osiyodan ilhomlangan', ru: 'Вдохновленный Юго-Восточной Азией', en: 'Southeast Asian inspired' },
    image: '/images/products/placeholder.svg',
  },
  {
    id: 'mushroom',
    name: { uz: 'Qo\'ziqorinli', ru: 'Грибная', en: 'Mushroom' },
    desc: { uz: 'Boy qo\'ziqorin ta\'mi', ru: 'Богатый грибной вкус', en: 'Rich mushroom flavor' },
    image: '/images/products/placeholder.svg',
  },
];

export default async function ProductsPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative py-20 pattern-geo">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-earth/70 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name[locale]}
              desc={product.desc[locale]}
              image={product.image}
              href={`/${locale}/products/${product.id}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
