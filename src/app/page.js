"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import BeforeAfter from "@/components/BeforeAfter";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Inline Sparkle SVG for floating luxury particles
const SparkleSVG = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`absolute text-accent/25 w-5 h-5 pointer-events-none floating-sparkle ${className}`}
  >
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

export default function Home() {
  const containerRef = useRef(null);
  const heroRef = useRef(null);

  useGSAP(() => {
    // Register ScrollTrigger inside the browser
    gsap.registerPlugin(ScrollTrigger);

    console.log("GSAP Advanced Animations initialized");

    // 1. Hero image subtle zoom and entrance scale
    gsap.fromTo(
      ".hero-image",
      { scale: 1.15, opacity: 0 },
      { scale: 1.05, opacity: 0.9, duration: 2.5, ease: "power3.out" }
    );

    // 2. Hero bg parallax scrolling
    gsap.fromTo(
      ".hero-bg-container",
      { y: 0, opacity: 1 },
      {
        y: 150,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // 3. Hero content stagger on mount
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".hero-sub",
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1.2, delay: 0.4 }
    )
    .fromTo(
      ".hero-title-line",
      { y: "110%", opacity: 0 },
      { y: "0%", opacity: 1, duration: 1.5, stagger: 0.2 },
      "-=0.8"
    )
    .fromTo(
      ".hero-btn",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 },
      "-=1.0"
    );

    // 4. Floating Luxury Sparkle Particles
    gsap.utils.toArray(".floating-sparkle").forEach((sparkle) => {
      gsap.to(sparkle, {
        y: "random(-25, 25)",
        x: "random(-15, 15)",
        rotation: "random(-45, 45)",
        scale: "random(0.8, 1.3)",
        duration: "random(3, 5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    // 5. Philosophy Section ScrollTrigger
    gsap.fromTo(
      ".philosophy-title",
      { y: 75, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".philosophy-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".philosophy-text-reveal > *",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".philosophy-section",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );



    // 8. Studio Section Scroll Trigger
    const studioTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".studio-section",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    studioTl
      .fromTo(".studio-title-reveal", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out" })
      .fromTo(".studio-left-item", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power2.out" }, "-=0.6")
      .fromTo(".studio-map-card", { opacity: 0, scale: 0.96, y: 60 }, { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: "power3.out" }, "-=0.9");

    // 9. CTA Section Scroll Trigger
    const ctaTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cta-section",
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });

    ctaTl
      .fromTo(".cta-bg", { scale: 1.15, opacity: 0 }, { scale: 1, opacity: 0.2, duration: 1.8, ease: "power2.out" })
      .fromTo(".cta-content > *", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power3.out" }, "-=1.4");

    // 10. Magnetic Button Hover Effect
    const magneticBtns = gsap.utils.toArray(".magnetic-btn");
    magneticBtns.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.38,
          y: y * 0.38,
          duration: 0.35,
          ease: "power2.out",
        });
      });

      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.65,
          ease: "elastic.out(1.1, 0.4)",
        });
      });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="overflow-hidden bg-background relative">
      
      {/* Absolute Decorative Floating Sparkles */}
      <SparkleSVG className="left-[8%] top-[15%] w-8 h-8" />
      <SparkleSVG className="right-[12%] top-[25%] w-6 h-6" />
      <SparkleSVG className="left-[5%] top-[70%] w-5 h-5" />
      
      {/* Editorial Hero Section */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] flex items-center justify-center pt-[80px] bg-secondary overflow-hidden hero-section">
        <div className="absolute inset-0 z-0 w-full h-full hero-bg-container">
          <Image
            src="/images/hero.png"
            alt="Editorial Makeup Artistry"
            fill
            className="object-cover object-center opacity-90 transition-all duration-1000 hero-image scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/50 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 w-full h-full flex flex-col justify-center">
          <div className="max-w-4xl">
            <p className="text-accent sub-tracking text-xs md:text-sm font-semibold mb-6 flex items-center gap-4 hero-sub">
              <span className="w-12 h-[1px] bg-accent"></span>
              The Art of Refinement
            </p>

            <h1 className="text-6xl md:text-8xl lg:text-[130px] editorial-text text-dark leading-[0.9] mb-8">
              <span className="block overflow-hidden">
                <span className="hero-title-line block">Unveil Your</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-title-line block text-primary italic pr-4">Aura.</span>
              </span>
            </h1>

            <div className="flex flex-col sm:flex-row gap-6 mt-12 hero-btn-container">
              <Link
                href="/book"
                className="group relative inline-flex items-center justify-center px-10 py-5 bg-dark text-white sub-tracking text-xs font-bold overflow-hidden hero-btn magnetic-btn"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Reserve a Session</span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center px-10 py-5 border border-dark text-dark sub-tracking text-xs hover:bg-dark hover:text-white transition-colors duration-300 hero-btn magnetic-btn"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section (Whitespace heavy) */}
      <section className="py-32 md:py-48 bg-background relative philosophy-section">
        <SparkleSVG className="right-[8%] top-[20%] w-7 h-7" />
        <SparkleSVG className="left-[4%] bottom-[15%] w-5 h-5" />

        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 philosophy-title">
            <h2 className="text-5xl md:text-7xl editorial-text text-dark mb-8 leading-tight">
              Beyond <br />
              <span className="text-primary italic">Cosmetics</span>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-16 border-l border-gray-200 philosophy-text-reveal">
            <p className="text-lg md:text-2xl font-light text-gray-500 leading-relaxed mb-10">
              We approach makeup as high-art. Our philosophy is rooted in architectural bone structure, meticulous skin preparation, and an innate understanding of modern glamour.
            </p>
            <Link href="/about" className="inline-flex items-center gap-4 text-dark font-medium hover:text-primary transition-colors uppercase tracking-widest text-sm magnetic-btn">
              Discover Our Story <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Signature Services Section */}
      <section className="py-24 md:py-32 bg-secondary/60 relative overflow-hidden">
        {/* Subtle Luxury Gradient Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest block mb-3">
              CURATED EXPERIENCES
            </span>
            <h2 className="text-5xl md:text-7xl editorial-text text-dark font-heading">
              Signature Services
            </h2>
            <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed mt-4">
              Bespoke beauty experiences, thoughtfully tailored to every occasion, every feature, and every version of you.
            </p>
          </motion.div>

          {/* Cards Grid: 3 Editorial Cards in 1 Horizontal Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
            {[
              {
                id: "01",
                title: "Bridal Artistry",
                desc: "A timeless, personalized bridal look designed to make you feel confident, radiant, and completely yourself.",
                cta: "Explore Bridal",
                href: "/services",
                image: "/images/whatsapp_image_2026_06_02_2_44_58_pm.jpeg",
                aspect: "aspect-[3/4]",
                imgPosition: "object-top"
              },
              {
                id: "02",
                title: "Signature Glam",
                desc: "From soft elegance to statement glamour, expertly crafted looks for your most memorable moments.",
                cta: "Explore Glam",
                href: "/services",
                image: "/images/makeup.png",
                aspect: "aspect-[4/5]",
                imgPosition: "object-center"
              },
              {
                id: "03",
                title: "Hair Styling",
                desc: "Polished, effortless, and beautifully balanced styling created to complement your complete look.",
                cta: "Explore Styling",
                href: "/services",
                image: "/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg",
                aspect: "aspect-[4/5]",
                imgPosition: "object-top"
              }
            ].map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative bg-white/90 border border-primary/20 hover:border-accent/40 rounded-2xl overflow-hidden p-6 md:p-7 flex flex-col justify-between transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-1"
              >
                <div>
                  {/* Service Image Container (~70% of card height area) */}
                  <div className={`relative w-full ${service.aspect} rounded-xl overflow-hidden mb-6 bg-gray-100`}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className={`object-cover ${service.imgPosition} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-dark/10 to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                    
                    {/* Floating Service Number Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-primary/30 text-[11px] font-mono font-bold tracking-widest text-accent shadow-sm">
                      {service.id}
                    </div>
                  </div>

                  {/* Card Content */}
                  <h3 className="text-2xl lg:text-3xl font-heading text-dark mb-3 group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm font-light text-gray-600 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Minimal CTA with Arrow */}
                <div className="pt-4 border-t border-gray-100">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-dark group-hover:text-accent transition-colors duration-300"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300 text-accent" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Showcase Section */}
      <BeforeAfter />

      {/* Professional Makeup Kit & Brands Showcase */}
      <section className="py-24 md:py-32 bg-secondary/50 border-t border-b border-[#E8B4B8]/20 relative overflow-hidden">
        {/* Soft Decorative Ambient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Editorial Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Sparkles size={12} className="text-accent" />
                INSIDE THE BEAUTY KIT
              </span>

              <h2 className="text-4xl md:text-6xl editorial-text text-dark font-heading leading-tight">
                The Art Begins <br />
                <span className="text-primary italic">With The Finest.</span>
              </h2>

              <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed">
                Every look is created using a carefully curated selection of professional beauty products, chosen for their performance, finish, and ability to enhance every unique feature.
              </p>

              {/* Refined Statement Badge & Decorative Accent */}
              <div className="pt-6 border-t border-[#E8B4B8]/30 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-accent shrink-0" />
                <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase">
                  CURATED FOR PERFORMANCE. CHOSEN FOR BEAUTY.
                </span>
              </div>
            </motion.div>

            {/* Right Side: Editorial Brands & Kit Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
                {[
                  { name: "M·A·C", type: "Pro Complexion & Prep", id: "01" },
                  { name: "Fenty Beauty", type: "Radiant Skin Finish", id: "02" },
                  { name: "Estée Lauder", type: "Long-Wear Perfection", id: "03" },
                  { name: "Charlotte Tilbury", type: "Luxury Glow & Eyes", id: "04" },
                  { name: "NARS", type: "Architectural Pigments", id: "05" },
                  { name: "Tom Ford", type: "Couture Lips & Contour", id: "06" }
                ].map((brand, idx) => (
                  <motion.div
                    key={brand.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="group bg-white/90 border border-[#E8B4B8]/30 hover:border-accent/50 rounded-xl p-5 md:p-6 flex flex-col justify-between transition-all duration-500 shadow-sm hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono text-[#A66D71] font-bold tracking-widest uppercase">
                        PRO KIT {brand.id}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/40 group-hover:bg-accent transition-colors" />
                    </div>

                    <div>
                      <h3 className="text-xl md:text-2xl font-heading text-dark group-hover:text-accent transition-colors duration-300 mb-1">
                        {brand.name}
                      </h3>
                      <p className="text-[11px] font-light text-gray-500 tracking-wide">
                        {brand.type}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visit Our Studio / Map Section */}
      <section className="py-24 bg-white border-t border-secondary studio-section relative">
        <SparkleSVG className="right-[5%] top-[10%] w-6 h-6" />
        
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Contact Info & Address */}
            <div className="lg:col-span-5 space-y-6">
              <span className="studio-title-reveal text-accent sub-tracking text-xs font-bold block">Location</span>
              <h2 className="studio-title-reveal text-4xl md:text-5xl font-heading text-dark">Visit Our Studio</h2>
              <p className="studio-title-reveal text-gray-500 font-light text-base leading-relaxed">
                Step into our sanctuary of beauty and refinement. We are conveniently located in Sion, Dharavi, Mumbai, ready to welcome you for personalized sessions and consultations.
              </p>

              <div className="space-y-4 pt-4 border-t border-gray-100">
                <div className="studio-left-item flex items-start gap-4">
                  <div className="text-accent mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <h4 className="font-heading text-dark text-sm uppercase tracking-wider mb-0.5">Address</h4>
                    <a
                      href="https://maps.google.com/?q=2nd+floor+B/2+Indira+Darshan+PMGP+Colony+Sion+Dharavi+Mumbai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 font-light text-sm hover:text-accent transition-colors block"
                    >
                      2nd floor B/2 Indira darshan, PMGP Colony, Sion, Dharavi, Mumbai - 400017
                    </a>
                  </div>
                </div>

                <div className="studio-left-item flex items-start gap-4">
                  <div className="text-accent mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <h4 className="font-heading text-dark text-sm uppercase tracking-wider mb-0.5">Phone & WhatsApp</h4>
                    <p className="text-gray-500 font-light text-sm">+91 91374 42271</p>
                  </div>
                </div>

                <div className="studio-left-item flex items-start gap-4">
                  <div className="text-accent mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <h4 className="font-heading text-dark text-sm uppercase tracking-wider mb-0.5">Email</h4>
                    <p className="text-gray-500 font-light text-sm">mubbu0813@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Map Iframe */}
            <div className="lg:col-span-7 bg-white p-4 shadow-2xl border border-gray-100 rounded-sm studio-map-card">
              <div className="w-full h-[380px] overflow-hidden rounded-sm relative">
                <iframe
                  title="Studio Location Map"
                  src="https://maps.google.com/maps?q=Indira%20Darshan,%20PMGP%20Colony,%20Sion,%20Dharavi,%20Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-secondary text-center px-6 relative overflow-hidden cta-section">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=1920&q=80')] bg-cover bg-center cta-bg" />
        <SparkleSVG className="left-[15%] top-[25%] w-7 h-7" />
        <SparkleSVG className="right-[15%] bottom-[20%] w-6 h-6" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center cta-content">
          <h2 className="text-5xl md:text-8xl editorial-text text-dark mb-8 leading-tight">
            Elevate Your <br /><span className="text-primary italic">Presence.</span>
          </h2>
          <p className="text-gray-600 font-light mb-16 text-xl max-w-2xl">
            Book a private consultation with our master artists and discover the pinnacle of luxury beauty.
          </p>
          <Link
            href="/book"
            className="group relative inline-flex items-center justify-center px-12 py-6 bg-dark text-white sub-tracking text-xs font-bold overflow-hidden magnetic-btn"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Secure Your Appointment</span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
          </Link>
        </div>
      </section>
    </div>
  );
}
