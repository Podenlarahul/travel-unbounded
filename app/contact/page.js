import BookingForm from '@/components/BookingForm';
export const metadata = { title: 'Plan Your Trip | Travel Unbounded', description: 'Contact Travel Unbounded for your next trip' };
export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="text-4xl font-black">Plan Your Trip</h1>
        <p className="mt-4 text-zinc-600">Fill the form and our expert will contact you within 24 hours.</p>
        <div className="mt-8 space-y-4 text-sm"><p><strong>Email:</strong> hello@travelunbounded.com</p><p><strong>Phone:</strong> +91 98765 43210</p></div>
      </div>
      <BookingForm />
    </div>
  );
}
