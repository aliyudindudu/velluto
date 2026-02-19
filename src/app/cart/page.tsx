"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Minus, Plus, X, ArrowRight } from "lucide-react";

// Mock cart data for initial view
const INITIAL_CART = [
  {
    id: 1,
    name: "The Obsidian Blend",
    type: "Dark Roast",
    origin: "Sumatra & Ethiopia",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400",
    price: 45.00,
    quantity: 1,
  },
  {
    id: 3,
    name: "Alabaster Roast",
    type: "Medium Roast",
    origin: "Nariño, Colombia",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400",
    price: 42.00,
    quantity: 2,
  },
];

export default function CartPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cart, setCart] = useState(INITIAL_CART);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 15.00;
  const total = subtotal + shipping;

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal items
      gsap.from(".cart-item", {
        x: -20,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.5,
      });

      // Reveal summary
      gsap.from(".cart-summary", {
        x: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.7,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-[#F9F8F4] min-h-screen text-[#1C1C1C]">
      <Navbar />

      <section className="pt-48 pb-40 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-[11px] uppercase tracking-[0.4em] opacity-40 font-medium block mb-6">Your Selection</span>
            <h1 className="text-6xl md:text-7xl font-serif">Shopping Bag</h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-24 items-start">
            {/* CART ITEMS */}
            <div className="w-full lg:w-2/3 space-y-12">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.id} className="cart-item flex gap-8 md:gap-12 pb-12 border-b border-[#1C1C1C]/5">
                    {/* Item Image */}
                    <div className="relative w-24 h-32 md:w-32 md:h-44 overflow-hidden bg-[#F0EFEA] flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl md:text-2xl font-serif mb-2">{item.name}</h3>
                          <p className="text-[11px] uppercase tracking-[0.1em] opacity-40 mb-1">{item.type}</p>
                          <p className="text-[11px] uppercase tracking-[0.1em] opacity-40">{item.origin}</p>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="opacity-20 hover:opacity-100 transition-opacity"
                        >
                          <X size={18} strokeWidth={1} />
                        </button>
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-6 border border-[#1C1C1C]/10 px-4 py-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="opacity-40 hover:opacity-100"><Minus size={14} /></button>
                          <span className="text-[12px] font-medium w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="opacity-40 hover:opacity-100"><Plus size={14} /></button>
                        </div>
                        <p className="text-lg font-serif">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center border-t border-[#1C1C1C]/5">
                  <p className="text-lg opacity-40 mb-10">Your bag is empty.</p>
                  <Link href="/collection" className="text-[11px] uppercase tracking-[0.2em] font-bold border-b border-[#1C1C1C] pb-1">
                    Return to Catalog
                  </Link>
                </div>
              )}
            </div>

            {/* CART SUMMARY */}
            <div className="cart-summary w-full lg:w-1/3 bg-[#F0EFEA] p-12 md:p-16 sticky top-32">
              <h2 className="text-2xl font-serif mb-12">Summary</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex justify-between text-[12px] uppercase tracking-[0.1em] opacity-50">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[12px] uppercase tracking-[0.1em] opacity-50">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="pt-6 border-t border-[#1C1C1C]/10 flex justify-between font-serif text-xl">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-[#1C1C1C] text-[#F9F8F4] py-6 text-[11px] uppercase tracking-[0.3em] font-medium flex items-center justify-center gap-3 group">
                Checkout Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-10 space-y-4 opacity-30 text-[10px] uppercase tracking-[0.1em] text-center">
                <p>Secure SSL Encrypted Checkout</p>
                <p>Complimentary Global Shipping</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
