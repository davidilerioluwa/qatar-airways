import { PlaneTakeoff, FileCheck2, Building2, Users2, ShieldCheck, PackageCheck, ArrowUpRight } from "lucide-react";
import TrustBar from "./TrustBar";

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
    <section
      className="pb-24 lg:pb-32 relative bg-slate-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/qatar1.jpg')" }}
    >
      <div className="absolute inset-0 bg-slate-900/50 z-0" />
      
      {/* Dynamic 50/50 split wrapper for TrustBar */}
      <div className="relative w-full z-20">
        <div className="absolute -top-[2px] left-0 w-full h-[calc(50%+2px)] bg-brand-maroon" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <TrustBar />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 mt-12 lg:mt-16">
        <div className="max-w-3xl mx-auto mb-16 lg:mb-20 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-5">
            Premium Travel Services
          </h2>
          <p className="text-white/80 text-lg font-light leading-relaxed">
            Beyond just ticketing. We provide end-to-end travel solutions meticulously tailored for the Nigerian traveler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-brand-maroon rounded-[2rem] p-8 lg:p-10 border border-brand-maroon/20 shadow-[0_4px_20px_-4px_rgba(92,6,50,0.1)] hover:shadow-[0_12px_40px_-4px_rgba(92,6,50,0.3)] hover:-translate-y-1 transition-all duration-500 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  {service.icon}
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight group-hover:text-white/90 transition-colors duration-500">{service.title}</h3>
              <p className="text-white/70 font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
