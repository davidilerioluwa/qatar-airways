import Link from "next/link";
import { Plane, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-maroon relative overflow-hidden text-white/80 border-t border-white/20 pt-12 lg:pt-24">
      <div className="w-full relative z-10 px-8 lg:px-12 mb-12 lg:mb-16">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium text-white tracking-tighter leading-none">
          QatarAirwaysTravels
        </h2>
      </div>

      <div className="w-full bg-white/20 flex flex-col gap-[1px] border-y border-white/20">
        {/* Top Grid: Info, Contact, Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] w-full">
          {/* Column 1: Info */}
          <div className="relative bg-brand-maroon p-8 lg:p-12 flex flex-col justify-between order-last lg:order-1">
            <div>
              <h4 className="text-white font-bold mb-6 text-2xl tracking-tight">About Us</h4>
              <p className="text-lg font-light text-white/70 leading-relaxed max-w-sm">
                Nigeria's premium booking platform for travel to Doha and the global network. Delivering seamless ticketing and visa solutions.
              </p>
            </div>
            <div className="mt-12 text-sm font-medium text-white/50">
              <span className="text-white/70">QatarAirwaysTravels</span>.com.ng
            </div>
          </div>

          {/* Column 2: Contact */}
          <div className="relative bg-brand-maroon p-8 lg:p-12 flex flex-col justify-between order-2 lg:order-2">
            <div>
              <h4 className="text-white font-bold mb-8 text-2xl tracking-tight">Contact Us</h4>
              <ul className="space-y-6 text-lg font-light text-white/70">
                <li className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-white/60 shrink-0 mt-1" />
                  <a href="mailto:ticketing@qatarairwaystravels.com.ng" className="hover:text-white transition-colors">
                    ticketing@qatarairwaystravels.com.ng
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-[#25D366] shrink-0 mt-1" />
                  <div>
                    <div className="flex flex-col space-y-1">
                      <a href="tel:+2349134280508" className="hover:text-white transition-colors">
                        +234 913 428 0508
                      </a>
                      <a href="tel:+2349138975362" className="hover:text-white transition-colors">
                        +234 913 897 5362
                      </a>
                      <a href="tel:+2348090937569" className="hover:text-white transition-colors">
                        +234 809 093 7569
                      </a>
                    </div>
                    <a
                      href="https://wa.me/2349134280508?text=Hello%20QatarAirwaysTravels,%20I%20would%20like%20to%20make%20an%20inquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/50 hover:text-white transition-colors block mt-1"
                    >
                      Available on WhatsApp &amp; Calls
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-white/60 shrink-0 mt-1" />
                  <span>
                    60/64 Allen Avenue,<br />
                    by Adeboye Solanke Avenue,<br />
                    First Bank Bus Stop, Ikeja, Lagos.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Form */}
          <div className="relative bg-brand-maroon p-8 lg:p-12 flex flex-col justify-between order-first lg:order-3">
            <h4 className="text-white font-bold mb-8 text-2xl tracking-tight">Send a Message</h4>
            <form className="space-y-6 w-full">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors"
              />
              <textarea
                placeholder="How can we help you?"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors resize-none"
              />
              <button
                type="button"
                className="w-full bg-white text-brand-maroon font-bold py-4 rounded-xl text-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Middle Row: Legal Disclaimer */}
        <div className="relative bg-brand-maroon p-8 lg:p-12">
          <h5 className="text-white font-bold mb-4 text-xl tracking-tight">
            Important Legal Disclaimer
          </h5>
          <p className="text-base font-light text-white/60 leading-relaxed max-w-6xl">
            QatarAirwaysTravels.com.ng is an independent Nigerian travel agency and ticketing consultancy. We are not Qatar Airways, nor are we directly affiliated with, sponsored by, or endorsed by Qatar Airways Group Q.C.S.C. All airline trademarks, logos, and brand names are the property of their respective owners. We operate as an independent travel management company providing booking, visa, and protocol services to our clients.
          </p>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="relative bg-brand-maroon p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-medium text-white/50">
          <p>&copy; {new Date().getFullYear()} QatarAirwaysTravels Nigeria. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
