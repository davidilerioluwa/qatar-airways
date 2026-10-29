"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plane, MessageCircle, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
          ? "w-full max-w-full mt-0 rounded-none bg-white/50 backdrop-blur-sm backdrop-saturate-150 border-b border-white/20"
          : "w-[calc(100%-2rem)] max-w-7xl mt-4 rounded-2xl bg-white/70 backdrop-blur-sm  backdrop-saturate-150 border border-white/40"
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-1.5 group">
                <div className="bg-brand-maroon p-1.5 rounded-lg text-white group-hover:bg-[#4A0428] transition-colors duration-200">
                  <Plane className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold tracking-tight text-brand-maroon ml-1">
                  QatarAirwaysTravels
                </span>
              </Link>
            </div>

            <nav className="hidden md:flex gap-8">
              <Link href="/" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Flights</Link>
              <Link href="/routes" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Routes</Link>
              <Link href="/#services" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Services</Link>
              <Link href="/#contact" className="text-sm font-bold text-brand-maroon hover:text-[#4A0428] transition-colors">Contact</Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              <a 
                href="https://wa.me/2349134280508?text=Hello%20QatarAirwaysTravels,%20I%20would%20like%20to%20inquire%20about%20a%20flight%20booking."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-brand-maroon hover:bg-[#4A0428] text-white px-3 sm:px-4 py-2 rounded-full font-medium transition-colors shadow-sm" 
                aria-label="Chat with Agent on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline text-sm font-semibold">Chat with Agent</span>
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-1.5 text-brand-maroon hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-black/5 flex flex-col gap-4 animate-in slide-in-from-top-2 fade-in duration-200">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-brand-maroon px-2 py-1 hover:bg-black/5 rounded-lg transition-colors">Flights</Link>
              <Link href="/routes" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-brand-maroon px-2 py-1 hover:bg-black/5 rounded-lg transition-colors">Routes</Link>
              <Link href="/#services" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-brand-maroon px-2 py-1 hover:bg-black/5 rounded-lg transition-colors">Services</Link>
              <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-brand-maroon px-2 py-1 hover:bg-black/5 rounded-lg transition-colors">Contact</Link>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
