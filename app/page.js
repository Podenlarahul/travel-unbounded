import Hero from '@/components/Hero';
import DestinationSection from '@/components/DestinationSection';
import BookingForm from '@/components/BookingForm';
import { indiaDestinations, internationalDestinations } from '@/data/destinations';
import Link from 'next/link';
export default function Home() {
  return (
    <>
      <Hero />
      <div id="destinations">
        <DestinationSection title="India Destinations" destinations={indiaDestinations} />
        <DestinationSection title="International Destinations" destinations={internationalDestinations} />
      </div>
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="bg-zinc-900 text-white rounded-[2rem] p-10">
          <h3 className="text-3xl font-black">Ready for your next unforgettable journey?</h3>
          <p className="mt-3 text-zinc-300">Talk to our experiential travel expert today.</p>
          <Link href="/contact" className="inline-block mt-6 bg-white text-zinc-900 px-6 py-2.5 rounded-full font-medium">Enquire Now</Link>
        </div>
        <div id="enquiry"><BookingForm /></div>
      </section>
    </>
  );
}
