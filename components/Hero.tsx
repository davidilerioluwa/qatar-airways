import FlightSearchWidget from "./FlightSearchWidget";

export default function Hero() {
  return (
    <div className="relative pt-32 pb-12 lg:pt-40 lg:pb-16 bg-brand-maroon">
      {/* Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-maroon z-0" />
        <div 
          className="absolute inset-0 z-10 opacity-10" 
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
        {/* Soft gradient to blend the grid at the edges */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon via-transparent to-brand-maroon/20 z-10" />
      </div>

      <div className="relative z-40 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14 relative">
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-[1.15]">
            Seamless Flights to Qatar & <br className="hidden md:block"/>
            <span className="inline-block mt-2 md:mt-0 text-brand-maroon bg-white px-4 py-1.5 rounded-lg shadow-lg">
              150+ Destinations
            </span> Worldwide
          </h1>
          
          <p className="text-base md:text-lg text-white/80 font-medium leading-relaxed max-w-2xl mx-auto">
            Book verified routes directly from Lagos (LOS) and Abuja (ABV). Flexible Naira & card payments, fast e-ticketing, and dedicated visa support.
          </p>
        </div>

        <div className="relative z-30">
          <FlightSearchWidget />
        </div>
      </div>
    </div>
  );
}

