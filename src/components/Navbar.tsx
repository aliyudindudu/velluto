"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center transition-all duration-700 px-8 md:px-16 text-[#1C1C1C] ${
      isScrolled ? "py-6 bg-[#F9F8F4]/80 backdrop-blur-md border-b border-[#1C1C1C]/5 shadow-sm" : "py-10 bg-transparent"
    }`}>
      <div className="flex-1 hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-medium opacity-60">
        <Link href="/collection" className="hover:opacity-100 transition-opacity">Collection</Link>
        <Link href="/journal" className="hover:opacity-100 transition-opacity">Journal</Link>
      </div>
      <div className="flex-1 flex justify-center">
        <Link href="/">
          <h1 className="text-2xl font-serif font-bold tracking-[0.1em] uppercase">Kopi Mantap Jaya</h1>
        </Link>
      </div>
      <div className="flex-1 flex justify-end gap-6 items-center">
        <Search size={18} strokeWidth={1} className="cursor-pointer" />
        <Link href="/cart" className="relative cursor-pointer hover:opacity-100 transition-opacity">
          <ShoppingBag size={18} strokeWidth={1} />
          <span className="absolute -top-1 -right-2 text-[8px] bg-[#1C1C1C] text-[#F9F8F4] w-3 h-3 flex items-center justify-center rounded-full">2</span>
        </Link>
        <Menu size={18} strokeWidth={1} className="cursor-pointer md:hidden" />
      </div>
    </nav>
  );
}
