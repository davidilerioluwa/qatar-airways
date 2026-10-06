import Link from "next/link";
import { Plane, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-maroon pt-20 pb-10 relative overflow-hidden text-white/80">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-10" 
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon via-transparent to-brand-maroon/20" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="bg-white/10 p-2 rounded-lg text-white border border-white/20">
                <Plane className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                QatarTravels
                <span className="text-sm font-medium text-white/70 ml-1">
                  .com.ng
                </span>
              </span>
            </Link>
            <p className="text-sm font-medium text-white/70 leading-relaxed">
              Nigeria's premium booking platform for travel to Doha and the global network. Delivering seamless ticketing and visa solutions.
            </p>
          </div>



          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-tight">Contact Us</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-white/60 shrink-0 mt-0.5" />
                <span>support@qatartravels.com.ng</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5" />
                <span>+234 (0) 800 000 0000<br/><span className="text-xs text-white/50">Available on WhatsApp</span></span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-white/60 shrink-0 mt-0.5" />
                <span>12 Business District,<br/>Victoria Island, Lagos,<br/>Nigeria.</span>
              </li>
            </ul>
          </div>

          <div className="bg-brand-maroon border border-white/20 rounded-2xl p-6 shadow-2xl shadow-black/20">
            <h4 className="text-white font-bold mb-4 text-lg tracking-tight">Send a Message</h4>
            <form className="space-y-4">
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div>
                <textarea 
                  placeholder="How can we help you?" 
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
                />
              </div>
              <button 
                type="button" 
                className="w-full bg-white text-brand-maroon font-bold py-2.5 rounded-lg text-sm hover:bg-slate-100 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="bg-brand-maroon border border-white/20 rounded-2xl p-6 md:p-8 mb-8 shadow-2xl shadow-black/20 text-center sm:text-left">
          <h5 className="text-white font-bold mb-2 flex items-center justify-center sm:justify-start gap-2">
            Important Legal Disclaimer
          </h5>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-5xl">
            QatarTravels.com.ng is an independent Nigerian travel agency and ticketing consultancy. We are not Qatar Airways, nor are we directly affiliated with, sponsored by, or endorsed by Qatar Airways Group Q.C.S.C. All airline trademarks, logos, and brand names are the property of their respective owners. We operate as an independent travel management company providing booking, visa, and protocol services to our clients.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs font-medium text-white/60 gap-4">
          <p>&copy; {new Date().getFullYear()} QatarTravels Nigeria. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
