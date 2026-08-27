import DestinationCard from './DestinationCard';
export default function DestinationSection({ title, destinations }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl md:text-3xl font-black">{title}</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map(d => <DestinationCard key={d.id} destination={d} />)}
      </div>
    </section>
  );
}
