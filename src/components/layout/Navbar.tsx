'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-warmGray/40">
      <div className="section-container flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center group-hover:bg-sage/20 transition-colors">
            <MapPin className="w-6 h-6 text-sage" strokeWidth={2.5} />
          </div>
          <span className="font-serif text-2xl font-normal text-navy hidden sm:block">
            Lodging
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-navy hover:text-sage transition-colors font-medium"
          >
            Browse
          </Link>
          <button className="btn-primary text-sm">
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}