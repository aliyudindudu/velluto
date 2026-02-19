"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-[#F9F8F4] py-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-40">
          <div className="md:col-span-2">
            <Link href="/">
              <h1 className="text-3xl font-serif font-bold tracking-[0.1em] uppercase mb-10">Kopi Mantap Jaya</h1>
            </Link>
            <p className="text-[14px] leading-relaxed opacity-40 max-w-sm">
              Elevating the coffee experience from a daily routine to a sacred ritual. We celebrate the intersection of art, science, and the perfect pour.
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] mb-8 font-bold opacity-30">Studio</p>
            <ul className="space-y-4 text-[13px] opacity-60">
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Our Process</li>
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Journal</li>
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Wholesale</li>
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Careers</li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] mb-8 font-bold opacity-30">Legal</p>
            <ul className="space-y-4 text-[13px] opacity-60">
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Terms</li>
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Privacy</li>
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Shipping</li>
              <li className="hover:opacity-100 cursor-pointer transition-opacity">Returns</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-[#F9F8F4]/10 pt-12 text-[10px] uppercase tracking-[0.3em] opacity-40">
          <p>&copy; 2026 Kopi Mantap Jaya. All Rights Reserved.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Vimeo</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
