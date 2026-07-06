'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy text-cream mt-24">
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl mb-4 text-cream">Lodging</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Discover extraordinary stays across the world. From luxury retreats to
              budget-friendly hostels.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-cream">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-cream/70 hover:text-cream transition-colors">
                  Browse Hotels
                </Link>
              </li>
              <li>
                <Link href="/" className="text-cream/70 hover:text-cream transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/" className="text-cream/70 hover:text-cream transition-colors">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4 text-cream">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-cream/70 hover:text-cream transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="text-cream/70 hover:text-cream transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/" className="text-cream/70 hover:text-cream transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-cream">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-cream/70">
                <Mail className="w-4 h-4" />
                support@lodging.com
              </li>
              <li className="flex items-center gap-2 text-cream/70">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2 text-cream/70">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Travel Street, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-cream/60 text-sm">
            © 2024 Lodging. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm mt-4 sm:mt-0">
            <Link href="/" className="text-cream/60 hover:text-cream transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="text-cream/60 hover:text-cream transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}