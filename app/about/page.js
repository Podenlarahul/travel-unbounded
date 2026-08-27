export const metadata = { title: 'About Travel Unbounded', description: 'About Travel Unbounded - Experiential Travel Experts' };
export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black">About Travel Unbounded</h1>
      <p className="mt-4 text-zinc-600 max-w-3xl">Travel Unbounded is India's Most Trusted Experiential Travel Company. We design journeys around people, culture and stories — not just places. Founded with a passion for offbeat travel, we specialize in handcrafted itineraries across India, Africa and beyond.</p>
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border"><h3 className="font-bold">Bengaluru</h3><p className="text-sm mt-2 text-zinc-600">541, 7th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru - 560008</p></div>
        <div className="bg-white p-6 rounded-2xl border"><h3 className="font-bold">Kochi</h3><p className="text-sm mt-2 text-zinc-600">LR Towers, S Janatha Road, Palarivattom, Kochi - 682025</p></div>
        <div className="bg-white p-6 rounded-2xl border"><h3 className="font-bold">Nairobi</h3><p className="text-sm mt-2 text-zinc-600">Westpark Towers, Muthithi Road, Nairobi, P.O. Box 6950, Postal Code 00100</p></div>
      </div>
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 p-6 rounded-2xl"><h4 className="font-bold">Why Choose Us?</h4><ul className="mt-3 text-sm list-disc ml-5 space-y-1"><li>Experiential & Human-Centric</li><li>Local Experts in India & Africa</li><li>10,000+ Happy Travelers</li></ul></div>
        <div className="bg-white p-6 rounded-2xl border"><h4 className="font-bold">Our Story</h4><p className="text-sm mt-2 text-zinc-600">From Kerala to Kenya, we build trips that connect you with local communities.</p></div>
        <div className="bg-white p-6 rounded-2xl border"><h4 className="font-bold">Our Promise</h4><p className="text-sm mt-2 text-zinc-600">Correctness and clarity over extra features. No hidden costs.</p></div>
      </div>
    </div>
  );
}
