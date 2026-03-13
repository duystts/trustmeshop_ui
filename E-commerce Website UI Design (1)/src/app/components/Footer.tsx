import { Link } from "react-router";
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#111827" }} className="text-gray-400">
      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" style={{ fontFamily: "Syne, sans-serif" }} className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-bold" style={{ color: "#0EA5E9" }}>VIBE</span>
              <span className="text-2xl font-bold text-white">.CO</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Fashion that speaks your language. We design for the bold, the expressive, and the ever-evolving you. Stay vibrant, stay ahead.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-sky-500 text-gray-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 uppercase tracking-wider text-xs">Shop</h4>
            <ul className="space-y-3">
              {["New Arrivals", "Men", "Women", "Accessories", "Sale", "Gift Cards"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/products?category=${item}`}
                    className="text-sm hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group"
                  >
                    <span className="group-hover:opacity-100 opacity-0 transition-opacity">
                      <ArrowRight size={12} style={{ color: "#0EA5E9" }} />
                    </span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 uppercase tracking-wider text-xs">About</h4>
            <ul className="space-y-3">
              {["Our Story", "Sustainability", "Careers", "Press", "Investors", "Affiliates"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group"
                  >
                    <span className="group-hover:opacity-100 opacity-0 transition-opacity">
                      <ArrowRight size={12} style={{ color: "#0EA5E9" }} />
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-5 uppercase tracking-wider text-xs">Support</h4>
            <ul className="space-y-3 mb-6">
              {["Help Center", "Returns & Exchanges", "Size Guide", "Track Order", "Contact Us"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group"
                  >
                    <span className="group-hover:opacity-100 opacity-0 transition-opacity">
                      <ArrowRight size={12} style={{ color: "#0EA5E9" }} />
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="space-y-2">
              <a href="mailto:hello@vibe.co" className="flex items-center gap-2 text-sm hover:text-white transition-colors">
                <Mail size={14} style={{ color: "#0EA5E9" }} /> hello@vibe.co
              </a>
              <a href="tel:+18005551234" className="flex items-center gap-2 text-sm hover:text-white transition-colors">
                <Phone size={14} style={{ color: "#0EA5E9" }} /> +1 800 555 1234
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Payment & Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-center md:text-left">
            © 2026 VIBE.CO Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {["VISA", "MC", "AMEX", "PayPal", "Apple Pay"].map((p) => (
              <span
                key={p}
                className="bg-white/10 text-gray-400 text-xs px-2 py-1 rounded font-medium"
              >
                {p}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
