export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div><h3 className="text-white font-bold text-lg">Travel Unbounded</h3><p className="mt-3 text-sm leading-relaxed">India's Most Trusted Experiential Travel Experts. Journeys built around people, culture and unforgettable experiences.</p></div>
        <div><h4 className="text-white font-semibold">Offices</h4><p className="text-sm mt-2">Bengaluru: 541, 7th Main Rd, HAL 2nd Stage, Indiranagar - 560008<br/>Kochi: LR Towers, S Janatha Road, Palarivattom - 682025<br/>Nairobi: Westpark Towers, Muthithi Road, P.O Box 6950, 00100</p></div>
        <div><h4 className="text-white font-semibold">Contact</h4><p className="text-sm mt-2">hello@travelunbounded.com<br/>+91 98765 43210</p></div>
      </div>
      <div className="border-t border-zinc-800 text-center py-4 text-xs">© {new Date().getFullYear()} Travel Unbounded</div>
    </footer>
  );
}
