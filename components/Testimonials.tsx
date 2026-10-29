import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Oluwaseun Adeyemi",
      role: "Business Traveler",
      text: "The payment process was completely seamless. Being able to pay for my Doha business class ticket directly in Naira without any FX limits or black market stress was a game changer. Ticket was issued in 5 minutes.",
      initials: "OA",
      color: "bg-blue-100 text-blue-700"
    },
    {
      name: "Chika Nwosu",
      role: "Vacationer",
      text: "I was worried about the transit visa for my 18-hour layover in Doha en route to London. The team at QatarAirwaysTravels sorted everything on WhatsApp. Got my hotel voucher and Hayya entry permit sorted smoothly.",
      initials: "CN",
      color: "bg-emerald-100 text-emerald-700"
    },
    {
      name: "Alhaji Musa Ibrahim",
      role: "Corporate Director",
      text: "We use them for all our corporate trips to Guangzhou. Their group booking rate is excellent and having a dedicated account manager means changes and cancellations are handled professionally every time.",
      initials: "MI",
      color: "bg-amber-100 text-amber-700"
    },
  ];

  return (
    <section className="py-24 bg-brand-maroon relative overflow-hidden">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="absolute left-0 top-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grid)" />
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Trusted by Nigerian Travelers
          </h2>
          <p className="text-brand-maroon-light bg-white/10 inline-block px-4 py-1.5 rounded-full font-medium text-white/90">
            Real experiences from our valued clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-xl relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-slate-100" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-600 font-medium leading-relaxed mb-8 relative z-10">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${testimonial.color}`}>
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm font-medium text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
