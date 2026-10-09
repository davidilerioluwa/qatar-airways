import { PlaneTakeoff, FileCheck2, Building2, Users2, ShieldCheck, PackageCheck, ArrowUpRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <PlaneTakeoff strokeWidth={1.5} className="h-9 w-9 text-white" />,
      title: "Flight Bookings & Changes",
      description: "Seamless bookings from Lagos or Abuja to Doha and the global network. Expert handling of date changes and upgrades.",
    },
    {
      icon: <FileCheck2 strokeWidth={1.5} className="h-9 w-9 text-white" />,
      title: "Qatar Entry & Transit Visas",
      description: "Fast-track document processing and Hayya entry support for tourists and transit passengers.",
    },
    {
      icon: <Building2 strokeWidth={1.5} className="h-9 w-9 text-white" />,
      title: "Doha Stopover Packages",
      description: "Luxury hotel stays, desert safaris, and city tours curated for your layover in Qatar.",
    },
    {
      icon: <Users2 strokeWidth={1.5} className="h-9 w-9 text-white" />,
      title: "Corporate & Group Travel",
      description: "Custom invoicing, dedicated account managers, and negotiated group fares for business travel.",
    },
    {
      icon: <ShieldCheck strokeWidth={1.5} className="h-9 w-9 text-white" />,
      title: "Airport Concierge & Protocol",
      description: "Premium meet and assist services at LOS, ABV, and Hamad International Airport (DOH).",
    },
    {
      icon: <PackageCheck strokeWidth={1.5} className="h-9 w-9 text-white" />,
      title: "Cargo & Extra Baggage",
      description: "Reliable excess baggage solutions and cargo assistance for business travelers and traders.",
    },
  ];

  return (
    <section className="pb-24 lg:pb-32 relative bg-brand-maroon">


      <div className="w-full relative z-10 pt-12 lg:pt-24 pb-12 lg:pb-20 px-8 lg:px-12">
        <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-medium text-white tracking-tighter leading-none">
          Services
        </h2>
      </div>

      <div className="w-full bg-white/20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] border-y border-white/20">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative bg-brand-maroon flex flex-col justify-between p-8 lg:p-12 group cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 pointer-events-none z-0" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-12 lg:mb-20">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-white">
                    {service.icon}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-white/30 font-mono text-lg lg:text-xl">0{index + 1}</div>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-out group-hover:bg-white group-hover:text-brand-maroon text-white">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight mb-4 transition-colors duration-500">
                  {service.title}
                </h3>
              </div>
              <p className="relative z-10 text-white/60 text-lg font-light leading-relaxed max-w-md">
                {service.description}
              </p>
            </div>
          ))}
        </div>
    </section>
  );
}
