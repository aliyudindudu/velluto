"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight } from "lucide-react";

const JOURNAL_ENTRIES = [
  {
    id: 1,
    date: "February 14, 2026",
    title: "The Art of Roasting: A Study in Time and Temperature",
    excerpt: "Explore the delicate balance between heat and timing that transforms a raw green bean into a symphony of complex flavors.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200",
    category: "Craft",
  },
  {
    id: 2,
    date: "January 28, 2026",
    title: "Ethical Sourcing: The Human Connection Behind Every Cup",
    excerpt: "We travel to the remote highlands of Ethiopia to meet the farmers who share our obsession with quality and sustainability.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1200",
    category: "Origins",
  },
  {
    id: 3,
    date: "January 12, 2026",
    title: "Home Brewing: Elevating the Daily Ritual into a Sacred Practice",
    excerpt: "Discover the essential tools and techniques required to master the perfect pour-over in the comfort of your own kitchen.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1200",
    category: "Guide",
  },
];

export default function JournalPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal items one by one
      gsap.from(".journal-entry", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5,
      });

      // Reveal title
      gsap.from(".journal-title", {
        y: 30,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-[#F9F8F4] min-h-screen text-[#1C1C1C]">
      <Navbar />

      {/* HEADER SECTION */}
      <section className="pt-48 pb-32 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto border-b border-[#1C1C1C]/10 pb-20">
          <span className="text-[11px] uppercase tracking-[0.4em] opacity-40 font-medium block mb-8">The Journal</span>
          <h1 className="journal-title text-7xl md:text-9xl font-serif leading-tight">Stories & <br /> Perspectives</h1>
        </div>
      </section>

      {/* JOURNAL LIST */}
      <section className="px-8 md:px-16 lg:px-24 pb-64">
        <div className="max-w-7xl mx-auto space-y-48">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <article key={entry.id} className="journal-entry group cursor-pointer">
              <div className={`flex flex-col ${idx % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"} gap-16 md:gap-24 items-center`}>
                {/* Image Container */}
                <div className="w-full md:w-1/2 aspect-[16/10] relative overflow-hidden bg-[#F0EFEA]">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-8 left-8">
                    <span className="bg-[#1C1C1C] text-[#F9F8F4] text-[9px] uppercase tracking-[0.2em] px-4 py-2 font-medium">
                      {entry.category}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <time className="text-[11px] uppercase tracking-[0.3em] mb-6 opacity-40 font-medium">
                    {entry.date}
                  </time>
                  <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight group-hover:opacity-60 transition-opacity duration-500">
                    {entry.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed opacity-50 font-light mb-12 max-w-md">
                    {entry.excerpt}
                  </p>
                  <div className="flex items-center gap-4 group-hover:gap-6 transition-all duration-500">
                    <span className="text-[11px] uppercase tracking-[0.2em] font-bold">Read Full Story</span>
                    <ArrowUpRight size={18} strokeWidth={1.5} className="opacity-40" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER SECTION (Sophisticated / Minimalist) */}
      <section className="bg-[#1C1C1C] text-[#F9F8F4] py-48 px-8 md:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[11px] uppercase tracking-[0.4em] opacity-40 font-medium block mb-12">Newsletter</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-16 leading-tight">
            Stay inspired with our monthly <br /> editorial dispatch.
          </h2>
          <form className="relative max-w-lg mx-auto border-b border-[#F9F8F4]/20 pb-4">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="w-full bg-transparent border-none text-[11px] uppercase tracking-[0.2em] placeholder:text-[#F9F8F4]/20 focus:outline-none"
            />
            <button className="absolute right-0 top-0 text-[11px] uppercase tracking-[0.2em] font-bold opacity-40 hover:opacity-100 transition-opacity">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
