import Link from 'next/link';
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block bg-emerald-100 text-emerald-800 text-xs px-3 py-1 rounded-full font-semibold tracking-wide">ESTD. 2015 • 10,000+ TRAVELERS</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-black leading-[0.95]">India's Most Trusted <span className="text-emerald-700">Experiential Travel Experts</span></h1>
          <p className="mt-5 text-zinc-600 text-lg">Discover journeys built around people, culture and unforgettable experiences. From Kerala backwaters to Kenya savannah.</p>
          <div className="mt-8 flex gap-3">
            <Link href="/contact" className="bg-zinc-900 text-white px-7 py-3 rounded-full font-medium">Plan Your Trip</Link>
            <Link href="#destinations" className="border border-zinc-900 px-7 py-3 rounded-full font-medium">Explore</Link>
          </div>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=900&q=80" className="rounded-[2rem] w-full h-[420px] object-cover" alt="travel"/>
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl"><p className="text-sm font-semibold">Trusted by</p><p className="text-2xl font-black">10K+ Explorers</p></div>
        </div>
      </div>
    </section>
  );
}
