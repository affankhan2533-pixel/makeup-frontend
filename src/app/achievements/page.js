"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Star, Users, Calendar, MapPin, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function Achievements() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Fast non-blocking header fade-up
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.fromTo(
      ".achievements-sub",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5 }
    )
    .fromTo(
      ".achievements-title",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5 },
      "-=0.3"
    )
    .fromTo(
      ".achievements-desc",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5 },
      "-=0.3"
    )
    .fromTo(
      ".achievements-btn",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4 },
      "-=0.2"
    );

    // Magnetic Button logic
    const magneticButtons = gsap.utils.toArray(".magnetic-btn");
    magneticButtons.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1.1, 0.4)",
        });
      });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="overflow-hidden bg-background min-h-screen">
      {/* Refined Achievements Hero Section */}
      <section className="relative min-h-[90vh] md:min-h-screen w-full bg-dark overflow-hidden flex items-center justify-center pt-20">
        {/* Authentic Achievement Background Asset (Mubashira Award Trophy Photo) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/image.png"
            alt="Mubashira Award Recognition & Distinction"
            className="w-full h-full object-cover object-top filter brightness-[0.45] contrast-[1.15]"
          />
          {/* Deep Luxury Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/40" />
        </div>

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none" style={{ background: "#E8B4B8" }} />

        {/* Hero Content */}
        <div className="container mx-auto px-6 md:px-12 relative z-20 text-center py-20">
          <div className="max-w-4xl mx-auto space-y-6">
            
            <p className="achievements-sub text-accent sub-tracking text-xs font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-3">
              <Sparkles size={14} className="text-accent" />
              CELEBRATING ARTISTRY & DISTINCTION
              <Sparkles size={14} className="text-accent" />
            </p>

            <h1 className="achievements-title text-5xl sm:text-6xl md:text-7xl font-heading text-white leading-tight tracking-wide drop-shadow-md">
              Milestones of <br className="hidden sm:inline" />
              <span className="text-accent italic font-light">Elegance.</span>
            </h1>

            <p className="achievements-desc text-gray-250 max-w-2xl mx-auto font-light text-base sm:text-lg md:text-xl leading-relaxed drop-shadow-sm">
              Explore our documented history of award-winning bridal masterclasses, milestone moments, and luxury accolades that define our standard of excellence.
            </p>

            <div className="pt-4">
              <a
                href="#featured"
                className="achievements-btn group relative inline-flex items-center justify-center px-9 py-4 bg-dark border border-accent/40 text-accent sub-tracking text-xs font-bold uppercase tracking-[0.2em] overflow-hidden magnetic-btn shadow-lg hover:border-accent transition-all duration-300"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  DISCOVER MORE →
                </span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              </a>
            </div>

          </div>

          {/* Refined Scroll Down Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2">
            <div className="w-[1px] h-8 bg-gradient-to-b from-accent to-transparent" />
            <span className="text-[10px] font-mono text-gray-400 tracking-[0.25em] uppercase">SCROLL</span>
          </div>
        </div>
      </section>

      {/* Moment of Victory / Featured Spotlight Section */}
      <section id="featured" className="py-24 md:py-32 bg-[#FFF8F5]/60 relative border-b border-[#E8B4B8]/30 overflow-hidden">
        {/* Soft Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#FFF8F5_0%,_transparent_75%)] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Visual Column (6 cols) */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="relative group border border-[#E8B4B8]/40 p-3.5 bg-white shadow-2xl rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-secondary">
                  <img
                    src="/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg"
                    alt="Mubashira Second Prize Award Ceremony Makeup Look"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-60" />
                  
                  {/* Verified Award Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-dark px-4 py-2 text-xs uppercase font-mono font-bold tracking-widest border border-[#E8B4B8]/30 rounded-full shadow-md flex items-center gap-2">
                    <Sparkles size={13} className="text-accent" />
                    SECOND PRIZE WINNER
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#E8B4B8]/30 shadow-md text-center">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-dark uppercase">
                      Winning Second Prize • Makeup by Uzma Khan Academy
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Story Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Section Header */}
                <div>
                  <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                    <Sparkles size={12} className="text-accent" />
                    FEATURED SPOTLIGHT
                  </span>

                  <h2 className="text-4xl sm:text-5xl editorial-text text-dark font-heading leading-tight mb-2">
                    Moment of <span className="text-primary italic">Victory.</span>
                  </h2>

                  <p className="text-xs font-mono font-bold text-[#A66D71] uppercase tracking-[0.18em] pt-1">
                    October 2025 • National Artistry Expo
                  </p>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading text-dark leading-snug">
                  Second Prize at Makeup by Uzma Khan Academy
                </h3>

                {/* Verified Story Paragraphs */}
                <div className="space-y-4 text-sm sm:text-base font-light text-gray-600 leading-relaxed">
                  <p>
                    Mubashira is proud to have been awarded the prestigious Second Prize at the annual Makeup by Uzma Khan Academy championship. Competing alongside exceptionally talented artists, her signature look and meticulous craftsmanship gained high praise from the judges.
                  </p>
                  <p>
                    This certificate and trophy represent our relentless commitment to excellence, modern color theories, and creating flawless, customized beauty styles.
                  </p>
                </div>

                {/* Verified Quote Block */}
                <div className="border-l-2 border-accent pl-5 py-2 my-4 bg-white/80 rounded-r-xl border-y border-r border-[#E8B4B8]/20 shadow-sm">
                  <p className="italic text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
                    "Mubashira brings passion and dedication to every makeup stroke, ensuring a gorgeous translation from learning to real-world luxury looks."
                  </p>
                  <span className="text-[11px] font-mono font-bold text-accent uppercase tracking-wider block mt-2">
                    — Uzma Khan Academy Jury
                  </span>
                </div>

                {/* Verified Bottom Detail Specs */}
                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E8B4B8]/30">
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                      PRESENTED BY
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-dark">
                      Makeup by Uzma Khan Academy
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                      KEY FOCUS
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-dark">
                      Luxury Bridal & Advanced Artistry
                    </p>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics / Impact Numbers Section (Redesigned Editorial Milestones) */}
      <section className="py-24 md:py-32 bg-white border-b border-[#E8B4B8]/30 relative overflow-hidden">
        {/* Soft Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#FFF8F5_0%,_transparent_75%)] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10 space-y-12 md:space-y-16">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto space-y-3"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              THE IMPACT OF ARTISTRY
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl editorial-text text-dark font-heading leading-tight mb-4">
              Measured in Moments, <br />
              <span className="text-primary italic">Remembered Forever.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed max-w-2xl mx-auto">
              A reflection of the trust, beauty, and unforgettable transformations co-created with every client.
            </p>
          </motion.div>

          {/* Fine Horizontal Divider Line */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8B4B8]/40 to-transparent" />

          {/* Editorial Milestone Statistics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#E8B4B8]/30 text-center">
            
            {/* Stat 01 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4 }}
              className="p-4 sm:p-6 space-y-2"
            >
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                01.
              </span>
              <p className="text-4xl sm:text-5xl lg:text-6xl editorial-text font-heading text-dark leading-none">
                5,000+
              </p>
              <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase pt-2">
                HAPPY CLIENTS
              </p>
            </motion.div>

            {/* Stat 02 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-4 sm:p-6 space-y-2"
            >
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                02.
              </span>
              <p className="text-4xl sm:text-5xl lg:text-6xl editorial-text font-heading text-dark leading-none">
                1,500+
              </p>
              <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase pt-2">
                BRIDAL MAKEOVERS
              </p>
            </motion.div>

            {/* Stat 03 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="p-4 sm:p-6 space-y-2"
            >
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                03.
              </span>
              <p className="text-4xl sm:text-5xl lg:text-6xl editorial-text font-heading text-dark leading-none">
                10+
              </p>
              <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase pt-2">
                YEARS EXPERIENCE
              </p>
            </motion.div>

            {/* Stat 04 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="p-4 sm:p-6 space-y-2"
            >
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                04.
              </span>
              <p className="text-4xl sm:text-5xl lg:text-6xl editorial-text font-heading text-dark leading-none">
                98%
              </p>
              <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase pt-2">
                CUSTOMER SATISFACTION
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* Awards & Certifications Section (Redesigned Editorial Archive) */}
      <section className="py-24 md:py-32 bg-dark text-white relative overflow-hidden border-t border-white/10">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#E8B4B8" }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#D4A373" }} />

        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10 space-y-16 lg:space-y-20">
          
          {/* Main Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto space-y-3"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              RECOGNIZED FOR EXCELLENCE
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl editorial-text text-white font-heading leading-tight mb-4">
              Awards & <span className="text-accent italic">Certifications.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Recognized globally for excellence in makeup artistry and luxury beauty services.
            </p>
          </motion.div>

          {/* PART A: SELECTED RECOGNITION */}
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-2">
                <Trophy size={14} className="text-accent" />
                PART A — SELECTED RECOGNITION
              </span>
              <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest hidden sm:inline">
                AWARDS & HONORS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  title: "1st Place Champion",
                  org: "Mumbra Shah Events",
                  year: "2021",
                  desc: "Awarded top honors and 1st place in the prestigious regional beauty and bridal styling championship."
                },
                {
                  title: "Top 10 Beauty Innovators",
                  org: "Vogue Beauty",
                  year: "2021",
                  desc: "Recognized for introducing cutting-edge airbrush and HD techniques."
                },
                {
                  title: "Excellence in Customer Service",
                  org: "Bridal Digest",
                  year: "2020",
                  desc: "Voted by brides as the most reliable and gifted artist — Mubashira."
                }
              ].map((award, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white/5 border border-white/15 hover:border-accent/60 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-lg relative group backdrop-blur-sm flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest bg-accent/15 px-3 py-1 rounded-full">
                        {award.year}
                      </span>
                      <Award size={20} className="text-gray-500 group-hover:text-accent transition-colors" />
                    </div>

                    <h3 className="text-xl font-heading text-white pt-2 leading-snug">
                      {award.title}
                    </h3>

                    <p className="text-xs font-mono font-bold text-[#E8B4B8] uppercase tracking-wider">
                      {award.org}
                    </p>

                    <p className="text-sm font-light text-gray-300 leading-relaxed pt-1">
                      {award.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PART B: PROFESSIONAL CREDENTIALS */}
          <div className="space-y-8 pt-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-2">
                <Award size={14} className="text-accent" />
                PART B — PROFESSIONAL CREDENTIALS
              </span>
              <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest hidden sm:inline">
                CERTIFICATIONS & ACADEMICS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  title: "Master Bridal Artist",
                  org: "International Makeup Association",
                  year: "2022",
                  desc: "Certified at the master level for advanced bridal makeup techniques."
                },
                {
                  title: "Certified Airbrush Specialist",
                  org: "Temptu Pro",
                  year: "2019",
                  desc: "Advanced certification in flawless airbrush makeup application."
                },
                {
                  title: "Master of Business Administration (MBA)",
                  org: "Academic Degree",
                  year: "2016",
                  desc: "Providing the strategic business management and operations framework for a luxury beauty brand."
                }
              ].map((cred, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white/5 border border-white/15 hover:border-accent/60 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-lg relative group backdrop-blur-sm flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest bg-accent/15 px-3 py-1 rounded-full">
                        {cred.year}
                      </span>
                      <Sparkles size={16} className="text-gray-500 group-hover:text-accent transition-colors" />
                    </div>

                    <h3 className="text-xl font-heading text-white pt-2 leading-snug">
                      {cred.title}
                    </h3>

                    <p className="text-xs font-mono font-bold text-[#E8B4B8] uppercase tracking-wider">
                      {cred.org}
                    </p>

                    <p className="text-sm font-light text-gray-300 leading-relaxed pt-1">
                      {cred.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
