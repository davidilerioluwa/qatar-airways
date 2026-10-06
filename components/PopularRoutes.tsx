import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";

export default function PopularRoutes() {
  const routes = [
    {
      from: "Lagos (LOS)",
      to: "Doha (DOH)",
      type: "Direct Flight",
      price: "₦1,420,000",
      imageSrc: "/routes/doha1.jpg",
    },
    {
      from: "Abuja (ABV)",
      to: "Doha (DOH)",
      type: "Direct Flight",
      price: "₦1,380,000",
      imageSrc: "/routes/doha2.jpg",
    },
    {
      from: "Lagos (LOS)",
      to: "London (LHR)",
      type: "Via Doha",
      price: "₦1,850,000",
      imageSrc: "/routes/london.jpg",
    },
    {
      from: "Lagos (LOS)",
      to: "Guangzhou (CAN)",
      type: "Via Doha",
      price: "₦2,100,000",
      imageSrc: "/routes/guangzhou.jpg",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
              Trending Destinations
            </h2>
            <p className="text-slate-500 font-medium text-lg">
              Explore our most popular routes with guaranteed competitive fares and excellent connections.
            </p>
          </div>
          <button className="flex items-center gap-2 text-brand-maroon font-bold hover:text-brand-maroon-light transition-colors group whitespace-nowrap">
            View All Routes
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.map((route, index) => (
            <div key={index} className="group rounded-3xl overflow-hidden border border-slate-200 hover:shadow-2xl hover:shadow-brand-maroon/10 transition-all cursor-pointer">
              <div className="h-48 w-full relative overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                <Image 
                  src={route.imageSrc} 
                  alt={`Flight to ${route.to.split(' ')[0]}`} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500 z-10" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end z-20">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                    {route.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 mb-3">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-semibold">{route.from}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  To {route.to.split(' ')[0]}
                </h3>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <span className="text-xs font-medium text-slate-500 block mb-0.5">From</span>
                    <span className="text-lg font-black text-brand-maroon">{route.price}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-brand-maroon group-hover:text-white transition-colors">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
