import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
export const metadata = {
  title: 'Travel Unbounded | Experiential Travel Experts',
  description: 'Discover journeys built around people, culture and unforgettable experiences.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#FFFBF5] text-zinc-900 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
