"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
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
  const { data: session } = useSession();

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
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-wider uppercase text-dark font-heading"
          >
            Lumière
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link
                href={link.href}
                className="text-sm uppercase tracking-widest hover:text-accent transition-colors duration-300"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* CTA & Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-4"
        >
          {session ? (
            <>
              <span className="text-xs uppercase tracking-widest text-accent font-medium">
                {session.user.name || session.user.email.split("@")[0]}
              </span>
              <button
                onClick={() => signOut()}
                className="text-sm font-medium hover:text-accent transition-colors uppercase tracking-widest"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link href="/login" className="text-sm font-medium hover:text-accent transition-colors uppercase tracking-widest">
              Sign In
            </Link>
          )}
          <Link
            href="/book"
            className="bg-dark text-white px-6 py-2.5 rounded-none hover:bg-accent transition-colors duration-300 text-sm tracking-wide"
          >
            BOOK NOW
          </Link>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-dark focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[60px] left-0 w-full bg-background flex flex-col items-center justify-center gap-8 z-40 overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-heading hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 w-full px-8 mt-4">
              {session ? (
                <>
                  <div className="text-center py-1 text-accent uppercase tracking-widest text-sm font-medium">
                    {session.user.name || session.user.email}
                  </div>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="text-center py-3 border border-dark uppercase tracking-widest text-sm"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="text-center py-3 border border-dark uppercase tracking-widest text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              )}
              <Link
                href="/book"
                className="text-center py-3 bg-dark text-white uppercase tracking-widest text-sm"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
