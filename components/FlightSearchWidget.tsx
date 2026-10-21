"use client";

import { useState } from "react";
import { PlaneTakeoff, PlaneLanding, Calendar, Users, Briefcase, Search, ArrowRight, Loader2 } from "lucide-react";
import CustomDatePicker from "./CustomDatePicker";

type TripType = "round-trip" | "one-way";

export default function FlightSearchWidget() {
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    origin: "LOS",
    destination: "DOH",
    departureDate: null as Date | null,
    returnDate: null as Date | null,
    adults: "1",
    cabinClass: "economy",
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const payload = {
        ...formData,
        departureDate: formData.departureDate ? formData.departureDate.toISOString().split("T")[0] : "",
        returnDate: (tripType === "round-trip" && formData.returnDate) ? formData.returnDate.toISOString().split("T")[0] : undefined,
      };

      const res = await fetch("/api/flights/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch flights");
      }

      setResults(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatMoneyNgn = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatMoney = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const parseDuration = (val: any) => {
    if (!val) return "Direct";
    if (typeof val === "number") {
      const h = Math.floor(val / 60);
      const m = val % 60;
      return `${h}h ${m}m`;
    }
    const str = String(val);
    if (/^\d+$/.test(str)) {
      const num = parseInt(str, 10);
      const h = Math.floor(num / 60);
      const m = num % 60;
      return `${h}h ${m}m`;
    }
    if (str.includes("h")) return str;
    const match = str.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
    if (!match) return str;
    const h = match[1] || "0";
    const m = match[2] || "0";
    return `${h}h ${m}m`;
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-slate-900/20 border border-white/40 ring-1 ring-white/50">
      <div className="p-2 sm:p-3 border-b border-slate-200/50 flex gap-2 overflow-x-auto rounded-t-[2rem]">
        <button
          onClick={() => setTripType("round-trip")}
          className={`px-8 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 whitespace-nowrap ${tripType === "round-trip"
              ? "bg-white text-brand-maroon shadow-md ring-1 ring-slate-200/50 transform scale-[1.02]"
              : "text-slate-700 hover:text-slate-800 hover:bg-slate-200/50"
            }`}
        >
          Round Trip
        </button>
        <button
          onClick={() => setTripType("one-way")}
          className={`px-8 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 whitespace-nowrap ${tripType === "one-way"
              ? "bg-white text-brand-maroon shadow-md ring-1 ring-slate-200/50 transform scale-[1.02]"
              : "text-slate-700 hover:text-slate-800 hover:bg-slate-200/50"
            }`}
        >
          One Way
        </button>
      </div>

      <div className="p-6 sm:p-8">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="lg:col-span-1 space-y-1">
            <label htmlFor="origin" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">From</label>
            <div className="relative">
              <PlaneTakeoff className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <select
                id="origin"
                required
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-brand-maroon/20 focus:border-brand-maroon hover:border-slate-300 appearance-none text-slate-700 font-semibold transition-all shadow-sm"
                value={formData.origin}
                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              >
                <option value="LOS">Lagos (LOS)</option>
                <option value="ABV">Abuja (ABV)</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-1">
            <label htmlFor="destination" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">To</label>
            <div className="relative">
              <PlaneLanding className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <select
                id="destination"
                required
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-brand-maroon/20 focus:border-brand-maroon hover:border-slate-300 appearance-none text-slate-700 font-semibold transition-all shadow-sm"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              >
                <option value="DOH">Doha (DOH)</option>
                <option value="LHR">London (LHR)</option>
                <option value="DXB">Dubai (DXB)</option>
                <option value="CAN">Guangzhou (CAN)</option>
                <option value="YYZ">Toronto (YYZ)</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-1">
            <label htmlFor="departureDate" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Departure</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <CustomDatePicker
                id="departureDate"
                selected={formData.departureDate}
                onChange={(date) => setFormData({ ...formData, departureDate: date })}
                minDate={new Date()}
                placeholderText="Select Date"
              />
            </div>
          </div>

          <div className={`lg:col-span-1 space-y-1 ${tripType === "one-way" ? "opacity-50 pointer-events-none" : ""}`}>
            <label htmlFor="returnDate" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Return</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <CustomDatePicker
                id="returnDate"
                selected={formData.returnDate}
                onChange={(date) => setFormData({ ...formData, returnDate: date })}
                minDate={formData.departureDate || new Date()}
                placeholderText="Select Date"
                disabled={tripType === "one-way"}
              />
            </div>
          </div>

          <div className="lg:col-span-1 space-y-1">
            <label htmlFor="adults" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Pax</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <select
                id="adults"
                className="w-full pl-10 pr-2 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-brand-maroon/20 focus:border-brand-maroon hover:border-slate-300 appearance-none text-slate-700 font-semibold text-sm transition-all shadow-sm"
                value={formData.adults}
                onChange={(e) => setFormData({ ...formData, adults: e.target.value })}
              >
                {[1, 2, 3, 4, 5, 6].map(num => <option key={num} value={num}>{num}</option>)}
              </select>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-1">
            <label htmlFor="cabinClass" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Class</label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <select
                id="cabinClass"
                className="w-full pl-10 pr-2 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-brand-maroon/20 focus:border-brand-maroon hover:border-slate-300 appearance-none text-slate-700 font-semibold text-sm transition-all shadow-sm"
                value={formData.cabinClass}
                onChange={(e) => setFormData({ ...formData, cabinClass: e.target.value })}
              >
                <option value="economy">Economy</option>
                <option value="business">Business</option>
                <option value="first">First Class</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-6 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden bg-brand-maroon hover:bg-[#4A0428] text-white py-4 sm:py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
            >
              <div className="relative flex items-center gap-3">
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Search className="h-6 w-6" />}
                <span className="tracking-wide">{loading ? "Searching Live Fares..." : "Search Fares & Flights"}</span>
              </div>
            </button>
          </div>
        </form>

        {/* Results Area */}
        <div className="mt-8">
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-medium">
              {error}
            </div>
          )}

          {loading && (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse bg-slate-100 h-32 rounded-2xl border border-slate-200 w-full" />
              ))}
            </div>
          )}

          {results && results.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-700 font-medium">No flights found for this route and date combination.</p>
            </div>
          )}

          {results && results.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Available Flights</h3>
              {results.map((offer) => (
                <div key={offer.id} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 hover:shadow-lg hover:border-brand-maroon/30 transition-all group">
                  <div className="flex flex-col lg:flex-row justify-between gap-6 lg:items-center">
                    <div className="flex-1 space-y-6">
                      {offer.slices.map((slice: any, index: number) => (
                        <div key={index} className="flex flex-col sm:flex-row gap-4 sm:items-center">
                          <div className="w-24 shrink-0">
                            <span className={`inline-block px-2.5 py-1 text-xs font-bold rounded-md ${offer.isQatarAirways ? "bg-[#5C0632]/10 text-[#5C0632]" : "bg-slate-100 text-slate-600"}`}>
                              {offer.airlineIata}
                            </span>
                            <div className="text-xs font-medium text-slate-700 mt-1 truncate">{offer.airlineName}</div>
                          </div>

                          <div className="flex-1 flex items-center justify-between gap-4">
                            <div className="text-center sm:text-left">
                              <div className="text-xl font-bold text-slate-900">
                                {new Date(slice.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </div>
                              <div className="text-sm font-medium text-slate-700">{slice.departureAirport}</div>
                            </div>

                            <div className="flex-1 flex flex-col items-center justify-center px-4">
                              <div className="text-xs font-medium text-slate-400 mb-1">{parseDuration(slice.duration)}</div>
                              <div className="w-full relative flex items-center">
                                <div className="h-px bg-slate-300 w-full"></div>
                                <PlaneTakeoff className="absolute left-1/2 -translate-x-1/2 h-4 w-4 text-slate-400" />
                              </div>
                              <div className="text-xs font-medium text-brand-maroon mt-1">
                                {slice.stops === 0 ? "Direct" : `${slice.stops} Stop${slice.stops > 1 ? 's' : ''}`}
                              </div>
                            </div>

                            <div className="text-center sm:text-right">
                              <div className="text-xl font-bold text-slate-900">
                                {new Date(slice.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </div>
                              <div className="text-sm font-medium text-slate-700">{slice.arrivalAirport}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="lg:w-48 lg:border-l lg:border-slate-100 lg:pl-6 flex flex-col justify-center gap-3">
                      <div>
                        <div className="text-xs font-medium text-slate-700 uppercase tracking-wider mb-1">Total Fare</div>
                        <div className="text-2xl font-black text-brand-maroon">{formatMoneyNgn(offer.amountNgn)}</div>
                        <div className="text-sm font-medium text-slate-400">{formatMoney(offer.totalAmount, offer.currency)}</div>
                      </div>
                      {offer.bookingUrl ? (
                        <a
                          href={offer.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-slate-900 hover:bg-brand-maroon text-white py-2.5 px-4 rounded-xl font-medium text-sm transition-colors flex justify-center items-center gap-1.5 shadow-sm group-hover:bg-brand-maroon"
                        >
                          <span>Book Flight</span>
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 px-4 rounded-xl font-medium text-sm transition-colors flex justify-center items-center gap-1 group-hover:bg-brand-maroon group-hover:shadow-md">
                          <span>Select Flight</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
