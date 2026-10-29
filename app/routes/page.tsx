"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  Plane, 
  ArrowRight, 
  Search, 
  Clock, 
  Luggage, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  MessageCircle, 
  SlidersHorizontal,
  Loader2 
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { RouteItem } from "../api/routes/route";

function RoutesContent() {
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search") || "";
  const urlOrigin = searchParams.get("origin") || "ALL";
  const urlRegion = searchParams.get("region") || "all";

  const [routes, setRoutes] = useState<RouteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [origin, setOrigin] = useState<string>(urlOrigin);
  const [selectedRegion, setSelectedRegion] = useState<string>(urlRegion);
  const [searchQuery, setSearchQuery] = useState<string>(urlSearch);
  const [sortOrder, setSortOrder] = useState<string>("popular");

  // Keep state synced with URL parameters if user navigated from homepage
  useEffect(() => {
    if (urlSearch) setSearchQuery(urlSearch);
    if (urlOrigin) setOrigin(urlOrigin);
    if (urlRegion) setSelectedRegion(urlRegion);
  }, [urlSearch, urlOrigin, urlRegion]);

  // Fetch routes from live API
  useEffect(() => {
    async function fetchRoutes() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (origin !== "ALL") params.set("origin", origin);
        if (selectedRegion !== "all") params.set("region", selectedRegion);
        if (searchQuery.trim()) params.set("search", searchQuery.trim());
        if (sortOrder) params.set("sort", sortOrder);

        const res = await fetch(`/api/routes?${params.toString()}`);
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to load routes");
        }

        setRoutes(data.data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch live flight routes");
      } finally {
        setLoading(false);
      }
    }

    fetchRoutes();
  }, [origin, selectedRegion, searchQuery, sortOrder]);

  const regions = [
    { id: "all", label: "All Regions" },
    { id: "middle-east", label: "Middle East & Doha" },
    { id: "europe", label: "UK & Europe" },
    { id: "asia", label: "Asia & Far East" },
    { id: "americas", label: "North America" },
  ];

  const getWhatsAppBookingUrl = (route: RouteItem) => {
    const text = `Hello QatarAirwaysTravels! I want to book a flight from ${route.from} to ${route.to} (${route.formattedPrice}). Please check available dates for me.`;
    return `https://wa.me/2349134280508?text=${encodeURIComponent(text)}`;
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] flex flex-col">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-28 lg:pt-36 pb-12 lg:pb-16 px-6 lg:px-12 bg-white border-b border-slate-200">
        <div className="w-full max-w-7xl mx-auto">
          {/* Breadcrumb / Back Link */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-maroon transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium text-slate-900 tracking-tighter leading-none mb-4">
                All Routes
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl font-light">
                Explore scheduled Qatar Airways routes from Lagos (LOS) and Abuja (ABV) across 150+ worldwide destinations via Doha (DOH).
              </p>
            </div>

            {/* Quick stats counter */}
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 self-start lg:self-auto">
              <div>
                <span className="text-2xl lg:text-3xl font-black text-brand-maroon block leading-tight">
                  {loading ? "..." : routes.length}
                </span>
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                  Available Routes
                </span>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <span className="text-2xl lg:text-3xl font-black text-slate-900 block leading-tight">
                  2
                </span>
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                  Nigerian Hubs
                </span>
              </div>
            </div>
          </div>

          {/* Controls: Search, Origin Pills, Sort */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between pt-6 border-t border-slate-100">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search city, code (e.g. LHR, JFK), or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-brand-maroon focus:bg-white transition-colors"
              />
            </div>

            {/* Origin Pills */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start md:self-auto">
              <button
                onClick={() => setOrigin("ALL")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  origin === "ALL"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                All Hubs
              </button>
              <button
                onClick={() => setOrigin("LOS")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  origin === "LOS"
                    ? "bg-brand-maroon text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Lagos (LOS)
              </button>
              <button
                onClick={() => setOrigin("ABV")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  origin === "ABV"
                    ? "bg-brand-maroon text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Abuja (ABV)
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 self-end md:self-auto">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-brand-maroon"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Lowest Price</option>
                <option value="price-desc">Highest Price</option>
              </select>
            </div>
          </div>

          {/* Region Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-1 no-scrollbar">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedRegion === region.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Routes Grid Section */}
      <section className="pt-10 pb-24 lg:pt-14 lg:pb-36 px-6 lg:px-12 flex-1">
        <div className="w-full max-w-7xl mx-auto">
          {/* Loading State */}
          {loading && (
            <div className="py-20 flex flex-col items-center justify-center gap-4 text-slate-400">
              <Loader2 className="h-10 w-10 animate-spin text-brand-maroon" />
              <p className="text-base font-medium">Fetching real-time routes & fares...</p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="py-16 text-center max-w-md mx-auto">
              <p className="text-red-600 font-bold mb-2">Error loading routes</p>
              <p className="text-slate-500 text-sm mb-4">{error}</p>
              <button
                onClick={() => setOrigin("ALL")}
                className="px-5 py-2.5 bg-brand-maroon text-white font-bold rounded-xl text-sm"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && routes.length === 0 && (
            <div className="py-20 text-center max-w-md mx-auto">
              <Plane className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No routes found</h3>
              <p className="text-slate-500 text-sm mb-6">
                Try searching for a different destination city or reset your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setOrigin("ALL");
                  setSelectedRegion("all");
                }}
                className="px-5 py-2.5 bg-brand-maroon text-white font-bold rounded-xl text-sm"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Grid of Route Cards */}
          {!loading && !error && routes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {routes.map((route) => (
                <div
                  key={route.id}
                  className="group flex flex-col gap-4 bg-white p-4 rounded-[2rem] border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-brand-maroon/5 transition-all duration-500"
                >
                  {/* Top: City Image */}
                  <div className="relative h-56 w-full rounded-[1.5rem] overflow-hidden bg-slate-100">
                    <Image
                      src={route.imageSrc}
                      alt={`Flight to ${route.toCity}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />

                    {/* Flight Type Badge */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="bg-white/95 backdrop-blur-md text-slate-900 text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-full shadow-sm">
                        {route.type}
                      </span>
                    </div>

                    {/* Stopover Badge if applicable */}
                    {route.stopoverEligible && (
                      <div className="absolute top-4 right-4 z-20">
                        <span className="bg-brand-maroon/90 text-white text-[9px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full shadow-sm">
                          Doha Stopover
                        </span>
                      </div>
                    )}

                    {/* Country text on bottom image overlay */}
                    <div className="absolute bottom-3 left-4 z-20 text-white">
                      <span className="text-xs font-semibold text-white/80 block">
                        {route.country}
                      </span>
                      <span className="text-lg font-black tracking-tight leading-none text-white">
                        {route.toCity}
                      </span>
                    </div>
                  </div>

                  {/* Route & Flight Visualization */}
                  <div className="px-2 pt-1 flex flex-col flex-1">
                    <div className="flex items-center justify-between w-full mb-4">
                      <div className="flex flex-col">
                        <span className="text-2xl font-black text-slate-900 tracking-tight">
                          {route.fromCode}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          {route.fromCity}
                        </span>
                      </div>

                      <div className="flex-1 mx-3 flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                        <div className="flex-1 border-t-2 border-dashed border-slate-200 relative">
                          <Plane className="h-3.5 w-3.5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-maroon bg-white px-0.5" />
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full border-[1.5px] border-brand-maroon bg-white" />
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-brand-maroon transition-colors">
                          {route.toCode}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          {route.toCity}
                        </span>
                      </div>
                    </div>

                    {/* Flight Specs: Duration, Baggage, Schedule */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl mb-4 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{route.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Luggage className="h-3.5 w-3.5 text-slate-400" />
                        <span>{route.baggage}</span>
                      </div>
                    </div>

                    {/* Price & Book Action */}
                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 mt-auto">
                      {route.formattedPrice ? (
                        <>
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider truncate">
                              One-Way From
                            </span>
                            <span className="text-lg font-black text-slate-900 block leading-tight truncate">
                              {route.formattedPrice}
                            </span>
                          </div>

                          <a
                            href={route.bookingUrl || `https://www.aviasales.com/search/${route.fromCode}${route.toCode}1`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 bg-brand-maroon hover:bg-[#4A0428] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm hover:shadow"
                          >
                            <span>Book Now</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </a>
                        </>
                      ) : (
                        <div className="w-full flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Fare on Request
                          </span>
                          <Link
                            href="/#contact"
                            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 bg-brand-maroon hover:bg-[#4A0428] text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors shadow-sm"
                          >
                            <span>Get Pricing</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function AllRoutesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-brand-maroon" />
          <p className="text-slate-600 font-medium text-sm">Loading QatarAirwaysTravels routes...</p>
        </div>
      }
    >
      <RoutesContent />
    </Suspense>
  );
}

