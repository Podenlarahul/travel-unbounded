'use client';
import Link from 'next/link';
import { useState } from 'react';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-black text-xl tracking-tight">TRAVEL <span className="text-emerald-700">UNBOUNDED</span></Link>
        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </div>
        <Link href="/contact" className="hidden md:block bg-zinc-900 text-white px-5 py-2 rounded-full text-sm">Plan Your Trip</Link>
        <button onClick={()=>setOpen(!open)} className="md:hidden text-xl">☰</button>
      </div>
      {open && <div className="md:hidden px-4 pb-4 flex flex-col gap-3"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>}
    </nav>
  );
}
