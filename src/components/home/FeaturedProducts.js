'use client';

export default function FeaturedProducts({ title, items }) {
  if (!items) return null;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-12">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="group relative bg-white rounded-2xl border border-sand/10 p-8 hover:shadow-lg hover:border-sand/30 transition-all duration-300"
          >
            {/* Icon placeholder */}
            <div className="w-14 h-14 rounded-xl bg-sand/10 flex items-center justify-center mb-6 group-hover:bg-sand/20 transition-colors">
              <svg className="w-7 h-7 text-sand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {idx === 0 && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                )}
                {idx === 1 && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                )}
                {idx === 2 && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                )}
              </svg>
            </div>
            <h3 className="text-xl font-bold text-dark mb-3">
              {item.title}
            </h3>
            <p className="text-earth/70 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
