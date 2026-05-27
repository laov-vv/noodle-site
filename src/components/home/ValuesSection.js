'use client';

export default function ValuesSection({ title, items }) {
  if (!items) return null;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-16">
        {title}
      </h2>

      <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex-1 max-w-sm text-center"
          >
            {/* Number */}
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-teal/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-teal">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-dark mb-3">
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
