"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Filter, ChevronDown } from "lucide-react";

const ALL_PRODUCTS = [
  {
    id: 1,
    name: "The Obsidian Blend",
    type: "Dark Roast",
    origin: "Sumatra & Ethiopia",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800",
    price: "$45.00",
  },
  {
    id: 2,
    name: "Golden Hour Single Origin",
    type: "Light Roast",
    origin: "Sidama, Ethiopia",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
    price: "$38.00",
  },
  {
    id: 3,
    name: "Alabaster Roast",
    type: "Medium Roast",
    origin: "Nariño, Colombia",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    price: "$42.00",
  },
  {
    id: 4,
    name: "Velvet Morning",
    type: "Light Roast",
    origin: "Yirgacheffe, Ethiopia",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=800",
    price: "$40.00",
  },
  {
    id: 5,
    name: "Midnight Espresso",
    type: "Dark Roast",
    origin: "Brazil & Vietnam",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800",
    price: "$36.00",
  },
  {
    id: 6,
    name: "Ethereal Light",
    type: "Light Roast",
    origin: "Antigua, Guatemala",
    image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=800",
    price: "$48.00",
  },
];

export default function CollectionPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal items one by one
      gsap.from(".product-card", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.5,
      });

      // Reveal title
      gsap.from(".collection-title", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-[#F9F8F4] min-h-screen text-[#1C1C1C]">
      <Navbar />

      {/* HEADER SECTION */}
      <section className="pt-48 pb-20 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.4em] opacity-40 font-medium block mb-6">The Catalog</span>
            <h1 className="collection-title text-6xl md:text-7xl font-serif">Curated Collections</h1>
          </div>
          <p className="text-[14px] leading-relaxed opacity-50 max-w-sm mb-2">
            Explore our meticulously roasted beans, each chosen for its singular character and exceptional quality.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="sticky top-24 z-40 bg-[#F9F8F4] border-y border-[#1C1C1C]/5 py-6 px-8 md:px-16 lg:px-24 mb-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-10 items-center">
            <button className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium hover:opacity-100 transition-opacity">
              <Filter size={14} strokeWidth={1.5} /> Filter
            </button>
            <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-medium opacity-40">
              <span className="cursor-pointer hover:opacity-100">All</span>
              <span className="cursor-pointer hover:opacity-100">Light Roast</span>
              <span className="cursor-pointer hover:opacity-100">Medium Roast</span>
              <span className="cursor-pointer hover:opacity-100">Dark Roast</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium">
            Sort By <ChevronDown size={14} strokeWidth={1.5} />
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="px-8 md:px-16 lg:px-24 pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {ALL_PRODUCTS.map((product) => (
            <div key={product.id} className="product-card group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-[#F0EFEA]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-[#1C1C1C] text-[#F9F8F4] text-[9px] uppercase tracking-[0.2em] px-3 py-1 font-medium">
                    {product.type}
                  </span>
                </div>
                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-[#1C1C1C]/0 group-hover:bg-[#1C1C1C]/5 transition-colors duration-500"></div>
                <button className="absolute bottom-0 left-0 w-full bg-[#1C1C1C] text-[#F9F8F4] py-5 text-[10px] uppercase tracking-[0.2em] font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  Quick View
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-serif mb-2">{product.name}</h3>
                  <p className="text-[12px] uppercase tracking-[0.1em] opacity-40">{product.origin}</p>
                </div>
                <p className="text-lg font-serif">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
