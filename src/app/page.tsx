"use client";

import { useEffect, useRef, useLayoutEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PRODUCTS = [
  {
    name: "The Obsidian Blend",
    notes: "Dark Chocolate, Roasted Hazelnut, Smoke",
    origin: "Sumatra & Ethiopia",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=1200",
    price: "$45.00",
  },
  {
    name: "Golden Hour Single Origin",
    notes: "Bergamot, Jasmine, Honeycomb",
    origin: "Sidama, Ethiopia",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200",
    price: "$38.00",
  },
  {
    name: "Alabaster Roast",
    notes: "Cream, Vanilla Bean, White Peach",
    origin: "Nariño, Colombia",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1200",
    price: "$42.00",
  },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const magneticButtonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Text Reveal (Masked Reveal)
      const splitText = heroTextRef.current?.innerText.split(" ") || [];
      if (heroTextRef.current) {
        heroTextRef.current.innerHTML = splitText
          .map((word) => `<span class="inline-block overflow-hidden"><span class="inline-block transform translate-y-full">${word}&nbsp;</span></span>`)
          .join("");

        gsap.to(heroTextRef.current.querySelectorAll("span span"), {
          y: 0,
          duration: 1.5,
          ease: "power4.out",
          stagger: 0.1,
          delay: 0.5,
        });
      }

      // 2. Parallax Images in Catalog
      gsap.utils.toArray<HTMLElement>(".parallax-image").forEach((image) => {
        gsap.to(image, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // 3. Magnetic Button Effect
      const button = magneticButtonRef.current;
      if (button) {
        const xTo = gsap.quickTo(button, "x", { duration: 0.8, ease: "power3.out" });
        const yTo = gsap.quickTo(button, "y", { duration: 0.8, ease: "power3.out" });

        const handleMouseMove = (e: MouseEvent) => {
          const { left, top, width, height } = button.getBoundingClientRect();
          const centerX = left + width / 2;
          const centerY = top + height / 2;
          const distanceX = e.clientX - centerX;
          const distanceY = e.clientY - centerY;
          
          const maxDistance = 60;
          if (Math.abs(distanceX) < maxDistance && Math.abs(distanceY) < maxDistance) {
            xTo(distanceX * 0.4);
            yTo(distanceY * 0.4);
          } else {
            xTo(0);
            yTo(0);
          }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="relative overflow-x-hidden min-h-screen">
      {/* HEADER */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="h-screen w-full relative flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-[#F9F8F4]">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000"
            alt="Coffee Pour"
            fill
            className="object-cover scale-110"
            priority
          />
        </div>
        
        <div className="z-10 max-w-4xl">
          <p className="text-[12px] uppercase tracking-[0.4em] mb-12 opacity-50 font-medium">Est. 2024 — Artisanal Roastery</p>
          <h1 ref={heroTextRef} className="text-6xl md:text-8xl mb-16 font-serif">
            The Art of the Perfect Pour
          </h1>
          <button 
            ref={magneticButtonRef}
            className="group relative px-12 py-5 bg-[#1C1C1C] text-[#F9F8F4] rounded-full overflow-hidden transition-all duration-500 hover:scale-105"
          >
            <span className="relative z-10 text-[11px] uppercase tracking-[0.2em] font-medium flex items-center gap-2">
              Explore Catalog <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-[#1C1C1C]"></div>
        </div>
      </section>

      {/* CATALOG SECTION */}
      <section className="py-40 px-8 md:px-24 bg-[#F9F8F4]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-40 gap-8">
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                Meticulously sourced, <br /> roasted with precision.
              </h2>
              <p className="text-[15px] leading-relaxed opacity-60 font-light">
                Every bean in our collection is treated like a singular masterpiece. We work directly with small-batch farmers who share our obsessive commitment to quality and ethical sustainability.
              </p>
            </div>
            <div className="flex gap-4 items-center">
              <span className="h-[1px] w-20 bg-[#1C1C1C] opacity-20 hidden md:block"></span>
              <p className="text-[12px] uppercase tracking-[0.2em] font-medium opacity-50 cursor-pointer hover:opacity-100 transition-opacity">View All Editions</p>
            </div>
          </div>

          {/* ASYMMETRICAL GRID */}
          <div className="space-y-64">
            {PRODUCTS.map((product, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-20 items-center`}
              >
                <div className="w-full md:w-3/5 h-[600px] md:h-[800px] relative overflow-hidden group cursor-pointer">
                  <div className="parallax-image absolute inset-0 h-[120%] -top-[10%]">
                    <Image 
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover scale-110 transition-transform duration-1000 group-hover:scale-100"
                    />
                  </div>
                  {/* Subtle Overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                <div className="w-full md:w-2/5 flex flex-col justify-center">
                  <span className="text-[11px] uppercase tracking-[0.3em] mb-6 opacity-40 font-medium">Edition {idx + 1} / 12</span>
                  <h3 className="text-4xl font-serif mb-6 leading-tight">{product.name}</h3>
                  <p className="text-[13px] uppercase tracking-[0.1em] opacity-40 mb-10">{product.origin}</p>
                  
                  <div className="mb-12">
                    <p className="text-[11px] uppercase tracking-[0.2em] opacity-40 mb-4 font-bold">Flavor Profile</p>
                    <p className="text-[18px] font-serif italic opacity-60 leading-relaxed">"{product.notes}"</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#1C1C1C]/10 pt-10">
                    <p className="text-xl font-serif">{product.price}</p>
                    <button className="text-[11px] uppercase tracking-[0.2em] font-medium py-3 px-8 border border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#F9F8F4] transition-all duration-300">
                      Add to Collection
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
