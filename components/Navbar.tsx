"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plane, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    // Check initially in case of refresh midway down
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none">
      <header
        className={`pointer-events-auto transition-all duration-[800ms] ease-in-out ${isScrolled
          ? "w-full max-w-full mt-0 rounded-none bg-white/70 backdrop-blur-xl backdrop-saturate-150 border-b border-white/20"
          : "w-[calc(100%-2rem)] max-w-7xl mt-4 rounded-2xl bg-white/90 backdrop-blur-xl backdrop-saturate-150 border border-white/40"
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-brand-maroon p-2 rounded-lg text-white group-hover:bg-[#4A0428] transition-colors duration-200">
                  <Plane className="h-6 w-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-brand-maroon ml-1">
                  QatarTravels
                </span>
              </Link>
            </div>

            <nav className="hidden md:flex gap-8">
              <Link href="#" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Flights</Link>
              <Link href="#" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Visa Support</Link>
              <Link href="#" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Contact</Link>
            </nav>

            <div className="flex items-center gap-5">
              <Link href="#" className="flex items-center gap-2 bg-brand-maroon hover:bg-[#4A0428] text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm">
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline text-sm font-semibold">Chat with Agent</span>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
