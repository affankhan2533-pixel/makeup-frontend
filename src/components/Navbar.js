"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, User, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Achievements", href: "/achievements" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  const isAdmin = session?.user?.email && [
    "affankhan2533@gmail.com",
    "mubbu0813@gmail.com",
    "admin@lumiere.com"
  ].includes(session.user.email.toLowerCase());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3.5 border-b border-[#E8B4B8]/20"
          : "bg-transparent py-5 md:py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-[0.2em] uppercase text-dark font-heading flex items-center gap-1.5"
          >
            <span>Lumière</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
          </motion.div>
        </Link>

        {/* Central Public Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-mono tracking-[0.18em] uppercase transition-colors duration-300 relative py-1 ${
                  isActive ? "text-accent font-bold" : "text-gray-700 hover:text-dark font-medium"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Secondary Admin Controls (Desktop) */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Admin / Session Cluster */}
          {session ? (
            <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="bg-accent/15 border border-accent/40 text-[#A66D71] font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider hover:bg-accent hover:text-white transition-all flex items-center gap-1"
                >
                  <Sparkles size={11} /> ADMIN
                </Link>
              )}
              <span className="text-xs text-gray-500 font-mono flex items-center gap-1">
                <User size={12} className="text-accent" />
                {session.user.name || session.user.email.split("@")[0]}
              </span>
              <button
                onClick={() => signOut()}
                className="text-xs font-mono text-gray-400 hover:text-dark transition-colors uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                title="Sign Out"
              >
                <LogOut size={12} />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-xs font-mono text-gray-500 hover:text-dark transition-colors uppercase tracking-widest pr-2"
            >
              SIGN IN
            </Link>
          )}

          {/* Primary Header CTA */}
          <Link
            href="/book"
            className="group relative inline-flex items-center justify-center px-6 py-2.5 bg-dark text-white text-xs font-bold uppercase tracking-[0.2em] overflow-hidden magnetic-btn shadow-md"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              BOOK NOW
            </span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="lg:hidden text-dark focus:outline-none p-1 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-[#E8B4B8]/30 shadow-xl overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              
              {/* Navigation Links */}
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg font-heading tracking-wide transition-colors ${
                        isActive ? "text-accent font-bold" : "text-dark hover:text-accent"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile Admin & Account Controls */}
              <div className="pt-4 border-t border-gray-100 flex flex-col gap-4">
                {session ? (
                  <div className="space-y-3 bg-[#FFF8F5] p-4 rounded-2xl border border-[#E8B4B8]/30">
                    <div className="flex items-center justify-between text-xs font-mono text-dark font-medium">
                      <span>{session.user.name || session.user.email}</span>
                      {isAdmin && (
                        <span className="text-accent font-bold bg-accent/15 px-2.5 py-0.5 rounded-full text-[10px] uppercase">
                          ADMIN
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200/50">
                      {isAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-xs font-bold text-accent uppercase tracking-wider"
                        >
                          ADMIN LEDGER →
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          signOut();
                          setMobileMenuOpen(false);
                        }}
                        className="text-xs font-mono text-gray-500 hover:text-dark uppercase tracking-wider flex items-center gap-1"
                      >
                        <LogOut size={12} /> SIGN OUT
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-mono text-gray-600 hover:text-dark uppercase tracking-widest text-center py-2"
                  >
                    SIGN IN TO ACCOUNT
                  </Link>
                )}

                {/* Primary Mobile CTA */}
                <Link
                  href="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3.5 bg-dark text-white text-xs font-bold uppercase tracking-[0.2em] shadow-md"
                >
                  BOOK APPOINTMENT
                </Link>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
