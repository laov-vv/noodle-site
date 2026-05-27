'use client';

export default function CoverageMap({ title, subtitle, desc }) {
  return (
    <section className="py-20 px-4 bg-dark/5">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-4">
          {title}
        </h2>
        <p className="text-lg text-earth/70 text-center mb-4">
          {subtitle}
        </p>
        <p className="text-earth/60 text-center mb-12 max-w-xl mx-auto">
          {desc}
        </p>

        {/* Central Asia map placeholder */}
        <div className="aspect-[21/9] max-w-3xl mx-auto bg-warm-white rounded-2xl border-2 border-sand/20 flex items-center justify-center overflow-hidden relative">
          <div className="text-center p-8">
            <svg className="w-24 h-24 mx-auto mb-4 text-sand/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <p className="text-earth/40 text-sm">Central Asia Map</p>
            <p className="text-earth/30 text-xs mt-1">Replace with an SVG map of 5 countries</p>
          </div>

          {/* Overlay country labels */}
          <div className="absolute inset-0 pointer-events-none">
            <span className="absolute top-[30%] left-[30%] text-xs text-earth/30 font-medium">UZ</span>
            <span className="absolute top-[15%] left-[45%] text-xs text-earth/30 font-medium">KZ</span>
            <span className="absolute top-[40%] left-[50%] text-xs text-earth/30 font-medium">KG</span>
            <span className="absolute top-[55%] left-[45%] text-xs text-earth/30 font-medium">TJ</span>
            <span className="absolute top-[35%] left-[20%] text-xs text-earth/30 font-medium">TM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
