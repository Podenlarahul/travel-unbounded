export default function DestinationCard({ destination }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border shadow-sm hover:shadow-xl transition">
      <img src={destination.image} alt={destination.name} className="h-52 w-full object-cover"/>
      <div className="p-5">
        <h3 className="font-bold text-lg">{destination.name}</h3>
        <p className="text-sm text-zinc-500 mt-1 line-clamp-2">{destination.description}</p>
        <p className="mt-3 font-semibold">Starting from ₹{destination.price.toLocaleString('en-IN')}</p>
        <div className="mt-4 flex gap-2">
          <button className="flex-1 border rounded-full py-2 text-sm">View Details</button>
          <a href="/contact" className="flex-1 bg-zinc-900 text-white rounded-full py-2 text-sm text-center">Enquire</a>
        </div>
      </div>
    </div>
  );
}
