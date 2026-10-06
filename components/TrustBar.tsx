import { CreditCard, Ticket, FileText } from "lucide-react";

export default function TrustBar() {
  const items = [
    {
      icon: <CreditCard className="h-6 w-6 text-brand-maroon" />,
      title: "Pay in NGN or USD",
      description: "Local debit cards, bank transfer, or FX cards accepted securely.",
    },
    {
      icon: <Ticket className="h-6 w-6 text-brand-maroon" />,
      title: "Instant E-Ticketing",
      description: "Tickets delivered directly to your email and WhatsApp.",
    },
    {
      icon: <FileText className="h-6 w-6 text-brand-maroon" />,
      title: "Doha Visa & Hayya Support",
      description: "Tourist & Transit visa processing assistance made simple.",
    },
  ];

  return (
    <div className="bg-white border-4 border-brand-maroon py-10 rounded-3xl max-w-7xl mx-auto w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {items.map((item, index) => (
            <div key={index} className={`flex items-start gap-4 ${index !== 0 ? 'pt-6 md:pt-0 md:pl-8' : ''}`}>
              <div className="bg-brand-maroon/10 p-3 rounded-2xl">
                {item.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
