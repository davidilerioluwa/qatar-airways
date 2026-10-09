import Image from "next/image";
import { Plane, ArrowRight } from "lucide-react";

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
    <section className="bg-[#F8F9FA] relative overflow-hidden pt-16 lg:pt-24 pb-24 lg:pb-32">
      <div className="w-full relative z-10 px-8 lg:px-12 mb-12 lg:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2 className="text-6xl md:text-7xl lg:text-[8rem] font-medium text-slate-900 tracking-tighter leading-none mb-0">
          Destinations
        </h2>
        <button className="flex items-center gap-2 text-brand-maroon font-bold hover:text-brand-maroon-light transition-colors group whitespace-nowrap lg:pb-2">
          View All Routes
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="w-full px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-6 lg:gap-8">
          {routes.map((route, index) => {
            const fromCity = route.from.split(' ')[0];
            const fromCode = route.from.split(' ')[1].replace(/[()]/g, '');
            const toCity = route.to.split(' ')[0];
            const toCode = route.to.split(' ')[1].replace(/[()]/g, '');

            return (
              <div key={index} className="group cursor-pointer flex flex-col gap-4">
                {/* Top: Image Card */}
                <div className="relative h-64 lg:h-80 w-full rounded-[2rem] overflow-hidden">
                  <Image
                    src={route.imageSrc}
                    alt={`Flight to ${toCity}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-in-out z-0"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                  
                  <div className="absolute top-5 right-5 z-20">
                    <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] uppercase tracking-wider font-bold px-4 py-2 rounded-full shadow-sm">
                      {route.type}
                    </span>
                  </div>
                </div>

                {/* Bottom: Details Card */}
                <div className="bg-white p-5 lg:p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-brand-maroon/5 transition-all duration-500 flex flex-col flex-1">
                  
                  {/* Route Visualization */}
                  <div className="flex items-center justify-between w-full mb-6 mt-2">
                    <div className="flex flex-col">
                      <span className="text-3xl font-black text-slate-900 tracking-tighter">{fromCode}</span>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{fromCity}</span>
                    </div>
                    
                    <div className="flex-1 mx-4 flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                      <div className="flex-1 border-t-2 border-dashed border-slate-200 relative">
                        <Plane className="h-4 w-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-maroon bg-white px-0.5" />
                      </div>
                      <div className="w-1.5 h-1.5 rounded-full border-[1.5px] border-brand-maroon bg-white" />
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-3xl font-black text-slate-900 tracking-tighter group-hover:text-brand-maroon transition-colors">{toCode}</span>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{toCity}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                    <div>
                      <span className="text-[10px] font-medium text-slate-400 block mb-0.5 uppercase tracking-wider">From</span>
                      <span className="text-lg lg:text-xl font-black text-slate-900">{route.price}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-900 flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-brand-maroon group-hover:text-white transition-all duration-500 border border-slate-100">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
