import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-secondary text-dark pt-20 pb-10 border-t border-primary/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-heading mb-6 tracking-wider text-primary">Lumière</h3>
            <p className="text-gray-600 mb-6 font-light leading-relaxed">
              Enhancing Beauty, Creating Confidence. Professional makeup services for every special occasion.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/glamby_arkiz.__00/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><FaInstagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg uppercase tracking-widest mb-6 font-medium text-dark">Quick Links</h4>
            <ul className="space-y-4 font-light text-gray-600">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/achievements" className="hover:text-primary transition-colors">Achievements</Link></li>
              <li><Link href="/admin" className="hover:text-primary transition-colors font-medium text-accent">Admin Portal ✦</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg uppercase tracking-widest mb-6 font-medium text-dark">Contact Us</h4>
            <ul className="space-y-4 font-light text-gray-600">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="shrink-0 text-accent" />
                <a 
                  href="https://maps.google.com/?q=2nd+floor+B/2+Indira+Darshan+PMGP+Colony+Sion+Dharavi+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors text-sm"
                >
                  2nd floor B/2 Indira darshan, PMGP Colony, Sion, Dharavi
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-accent" />
                <span>+91 91374 42271</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-accent" />
                <span>mubbu0813@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg uppercase tracking-widest mb-6 font-medium text-dark">Newsletter</h4>
            <p className="text-gray-600 mb-4 font-light">
              Subscribe to receive beauty tips and exclusive offers.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-dark placeholder-gray-400"
              />
              <button 
                type="submit" 
                className="bg-dark text-white font-medium uppercase tracking-widest py-3 hover:bg-primary transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 font-light">
          <p>&copy; {new Date().getFullYear()} Lumière Beauty Services. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
