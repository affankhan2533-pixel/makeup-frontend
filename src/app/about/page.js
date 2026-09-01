"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Target, Award, Sparkles, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function About() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Magnetic buttons
    const magneticBtns = gsap.utils.toArray(".magnetic-btn");
    magneticBtns.forEach((btn) => {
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
    <div ref={containerRef} className="overflow-hidden bg-background">
      
      {/* SECTION 1: Editorial Split Hero */}
      <section className="bg-secondary/60 py-20 md:py-28 lg:py-32 relative overflow-hidden border-b border-[#E8B4B8]/20">
        {/* Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left Content (~45-50% width) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-5 md:space-y-6"
            >
              <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Sparkles size={12} className="text-accent shrink-0" />
                THE ARTIST BEHIND LUMIÈRE
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl editorial-text text-dark font-heading leading-[0.98]">
                About <br />
                <span className="text-primary italic">Mubashira.</span>
              </h1>

              <p className="text-base md:text-xl font-light text-gray-600 leading-relaxed max-w-xl">
                A passion for beauty, a love for artistry, and a belief that the most beautiful looks still feel unmistakably like you.
              </p>

              {/* Supporting Line Badge */}
              <div className="pt-5 border-t border-[#E8B4B8]/30 flex flex-wrap items-center gap-3">
                <div className="w-8 h-[1px] bg-accent shrink-0 hidden sm:block" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.18em] text-[#A66D71] uppercase leading-normal">
                  MAKEUP ARTISTRY · BRIDAL BEAUTY · PERSONALIZED EXPERIENCES
                </span>
              </div>
            </motion.div>

            {/* Right Visual (~50-55% width) - Real portrait of Mubashira */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative w-full aspect-[4/5] max-w-[460px] mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-[#E8B4B8]/40 shadow-2xl bg-secondary group">
                <Image
                  src="/images/image.png"
                  alt="Mubashira - Founder & Lead Artist at Lumière"
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-70" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/90 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#E8B4B8]/30 shadow-lg">
                  <span className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-dark uppercase">
                    Mubashira • Lead Makeup Artist
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: A Message from Mubashira */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden border-b border-[#E8B4B8]/20">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Authentic Behind-The-Scenes Visual / Video Container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase mb-4 block">
                A GLIMPSE BEHIND THE ARTISTRY
              </span>

              <div className="w-full aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl border border-[#E8B4B8]/40 bg-dark flex items-center justify-center">
                {/* Embedded authentic Instagram video framed cleanly */}
                <iframe
                  src="https://www.instagram.com/p/DOlFmy7iIKA/embed/"
                  className="w-full h-full border-0 rounded-2xl"
                  allowFullScreen
                  scrolling="no"
                  frameBorder="0"
                  title="A Glimpse Behind the Artistry - Mubashira at Work"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </motion.div>

            {/* Right Side: Personal Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <h2 className="text-4xl md:text-6xl editorial-text text-dark font-heading leading-tight mb-6">
                A Message from <br />
                <span className="text-primary italic">Mubashira.</span>
              </h2>

              <div className="space-y-6 text-gray-600 font-light text-base md:text-lg leading-relaxed max-w-[560px] mb-8">
                <p>
                  "Beauty is not about masking who you are; it's about amplifying your natural grace. When I started Lumière, my vision was to create a sanctuary where every client feels like royalty. From the meticulous selection of premium products to the continuous pursuit of artistic excellence, every stroke of the brush is driven by passion."
                </p>
                <p>
                  I believe in the transformative power of makeup and am dedicated to providing a luxurious, relaxing, and confidence-boosting experience for your most treasured moments.
                </p>
              </div>

              {/* Founder Sign-off */}
              <div className="magnetic-btn inline-block pt-4 border-t border-gray-100">
                <p className="editorial-text text-3xl font-heading text-dark italic mb-1">Mubashira</p>
                <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase">
                  FOUNDER & LEAD ARTIST
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 3: The Lumière Philosophy */}
      <section className="py-28 md:py-32 bg-dark text-white relative overflow-hidden">
        {/* Soft Ambient Background Radial Glow */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #E8B4B8 0%, transparent 60%), radial-gradient(circle at 70% 50%, #D4A373 0%, transparent 60%)" }} 
        />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              THE LUMIÈRE PHILOSOPHY
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl md:text-6xl editorial-text text-white font-heading leading-tight mb-4">
              Beauty, With <br />
              <span className="text-primary italic">Intention.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-400 max-w-xl mx-auto leading-relaxed">
              Every look begins with understanding the person behind the face.
            </p>
          </motion.div>

          {/* Three Philosophy Principles Grid - Editorial Minimal Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {[
              {
                id: "01",
                title: "ARTISTRY",
                desc: "Every face is unique. Every look is thoughtfully crafted around your features, personality, and the moment you want to remember."
              },
              {
                id: "02",
                title: "INDIVIDUALITY",
                desc: "Makeup should enhance who you are, not hide you. The goal is to create a look that still feels unmistakably like you."
              },
              {
                id: "03",
                title: "CONFIDENCE",
                desc: "More than a beautiful finish, every experience is designed to leave you feeling comfortable, confident, and ready for your moment."
              }
            ].map((principle, idx) => (
              <motion.div
                key={principle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between pt-6 pb-8 md:py-4 border-b md:border-b-0 md:border-r border-gray-800/80 last:border-0 md:pr-8 lg:pr-12"
              >
                <div>
                  {/* Principle Number */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-accent font-mono text-sm md:text-base font-bold tracking-widest group-hover:text-white transition-colors duration-300">
                      {principle.id}
                    </span>
                    <div className="w-8 h-[1px] bg-accent/40 group-hover:bg-accent group-hover:w-12 transition-all duration-500" />
                  </div>

                  {/* Principle Title */}
                  <h3 className="text-2xl md:text-3xl font-heading text-white tracking-wider mb-4 group-hover:-translate-y-1 group-hover:text-accent transition-all duration-300">
                    {principle.title}
                  </h3>

                  {/* Principle Description */}
                  <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed">
                    {principle.desc}
                  </p>
                </div>

                {/* Subtle Bottom Line Accent on Hover */}
                <div className="w-0 h-[2px] bg-accent mt-8 group-hover:w-12 transition-all duration-500 ease-out" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: My Approach to Makeup */}
      <section className="py-28 md:py-32 bg-[#FFF8F5] relative overflow-hidden border-b border-[#E8B4B8]/20">
        {/* Soft Decorative Ambient Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              MY APPROACH TO MAKEUP
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl md:text-6xl editorial-text text-dark font-heading leading-tight mb-4">
              Beauty Should <br />
              <span className="text-primary italic">Still Feel Like You.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-600 max-w-2xl mx-auto leading-relaxed mt-4">
              My approach is rooted in enhancing what already makes you unique — creating refined, balanced looks that feel effortless in person and beautiful in every photograph.
            </p>
          </motion.div>

          {/* Three Principles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
            {[
              {
                id: "01",
                title: "SKIN FIRST",
                desc: "Every beautiful look begins with thoughtful preparation, creating a fresh, radiant base that feels as good as it looks."
              },
              {
                id: "02",
                title: "BALANCE",
                desc: "From complexion to eyes and lips, every detail is carefully considered to complement your natural features without overpowering them."
              },
              {
                id: "03",
                title: "LONGEVITY",
                desc: "Looks are created with comfort, durability, and every important moment in mind — from the first photograph to the last."
              }
            ].map((principle, idx) => (
              <motion.div
                key={principle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative bg-white/90 border border-[#E8B4B8]/30 hover:border-accent/50 rounded-2xl p-7 md:p-8 flex flex-col justify-between transition-all duration-500 shadow-sm hover:shadow-lg hover:-translate-y-1"
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-mono text-[#A66D71] font-bold tracking-widest uppercase">
                      PRINCIPLE {principle.id}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-accent/40 group-hover:bg-accent transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl lg:text-3xl font-heading text-dark mb-4 group-hover:text-accent transition-colors duration-300">
                    {principle.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base font-light text-gray-600 leading-relaxed">
                    {principle.desc}
                  </p>
                </div>

                {/* Subtle Decorative Accent Line */}
                <div className="pt-6 mt-8 border-t border-gray-100/80 flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                    LUMIÈRE TECHNIQUE
                  </span>
                  <div className="w-6 h-[1px] bg-accent/40 group-hover:w-10 group-hover:bg-accent transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Her Journey Timeline */}
      <section className="py-28 md:py-32 bg-secondary/40 relative overflow-hidden border-t border-[#E8B4B8]/20">
        {/* Soft Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              THE JOURNEY
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl md:text-6xl editorial-text text-dark font-heading leading-tight mb-4">
              Every Chapter <br />
              <span className="text-primary italic">Led Here.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-600 max-w-2xl mx-auto leading-relaxed mt-4">
              From a passion for creativity to a career shaped by artistry, learning, and the pursuit of making every person feel their most confident.
            </p>
          </motion.div>

          {/* Timeline Container */}
          <div className="max-w-4xl mx-auto relative">
            
            {/* Central Vertical Connector Line (Desktop) / Left Line (Mobile) */}
            <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-[#E8B4B8]/40 via-accent/50 to-[#E8B4B8]/40 md:-translate-x-1/2 pointer-events-none" />

            <div className="space-y-12 md:space-y-16">
              {[
                {
                  year: "2016",
                  title: "Academic Foundation",
                  desc: "Graduated with a Master of Business Administration (MBA) degree, blending professional management skills with a passion for creative entrepreneurship.",
                  align: "left"
                },
                {
                  year: "2018",
                  title: "Professional Training",
                  desc: "Followed her degree by enrolling in elite beauty academies, mastering advanced cosmetic techniques, skin science, and high-fashion styling.",
                  align: "right"
                },
                {
                  year: "2021",
                  title: "Competitive Triumph",
                  desc: "Participated in prestigious styling competitions, securing 1st Place at the celebrated Mumbra Shah Events.",
                  align: "left",
                  image: "/images/image.png",
                  imageCaption: "1st Place Award Winner • Mumbra Shah Events"
                },
                {
                  year: "2024",
                  title: "Lumière Launch",
                  desc: "Established Lumière Beauty Studio, merging strategic business acumen with award-winning artistry to deliver premium, side-effect-free luxury makeovers.",
                  align: "right"
                }
              ].map((milestone, idx) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative pl-12 md:pl-0 group"
                >
                  {/* Timeline Marker Dot */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-accent shadow-md z-10 flex items-center justify-center group-hover:scale-125 group-hover:bg-accent transition-all duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:bg-white transition-colors" />
                  </div>

                  {/* Layout Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                    
                    {/* Left Column */}
                    <div className={`md:text-right ${milestone.align === 'right' ? 'md:order-1' : 'md:order-1'}`}>
                      {milestone.align === 'left' ? (
                        <div className="bg-white/90 border border-[#E8B4B8]/30 hover:border-accent/50 p-6 md:p-8 rounded-2xl transition-all duration-500 shadow-sm hover:shadow-md">
                          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase mb-2 block">
                            CHAPTER • {milestone.year}
                          </span>
                          <h3 className="text-2xl md:text-3xl font-heading text-dark mb-3 group-hover:text-accent transition-colors duration-300">
                            {milestone.title}
                          </h3>
                          <p className="text-sm md:text-base font-light text-gray-600 leading-relaxed">
                            {milestone.desc}
                          </p>

                          {/* Authentic Image Insert for Award Moment */}
                          {milestone.image && (
                            <div className="mt-5 pt-5 border-t border-gray-100 relative rounded-xl overflow-hidden shadow-sm aspect-[16/10]">
                              <Image
                                src={milestone.image}
                                alt={milestone.imageCaption}
                                fill
                                className="object-cover object-top"
                                sizes="(max-width: 768px) 100vw, 400px"
                              />
                              <div className="absolute bottom-2 left-2 bg-dark/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-mono tracking-wider">
                                {milestone.imageCaption}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="hidden md:block md:text-right">
                          <span className="text-5xl font-heading text-accent/20 tracking-wider">
                            {milestone.year}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Right Column */}
                    <div className={`md:text-left ${milestone.align === 'right' ? 'md:order-2' : 'md:order-2'}`}>
                      {milestone.align === 'right' ? (
                        <div className="bg-white/90 border border-[#E8B4B8]/30 hover:border-accent/50 p-6 md:p-8 rounded-2xl transition-all duration-500 shadow-sm hover:shadow-md">
                          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase mb-2 block">
                            CHAPTER • {milestone.year}
                          </span>
                          <h3 className="text-2xl md:text-3xl font-heading text-dark mb-3 group-hover:text-accent transition-colors duration-300">
                            {milestone.title}
                          </h3>
                          <p className="text-sm md:text-base font-light text-gray-600 leading-relaxed">
                            {milestone.desc}
                          </p>
                        </div>
                      ) : (
                        <div className="hidden md:block md:text-left">
                          <span className="text-5xl font-heading text-accent/20 tracking-wider">
                            {milestone.year}
                          </span>
                        </div>
                      )}
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION: Final Conversion CTA */}
      <section className="py-28 md:py-36 bg-secondary/70 relative overflow-hidden border-t border-[#E8B4B8]/30 text-center">
        {/* Authentic Makeup Visual Overlay */}
        <div className="absolute inset-0 opacity-15 bg-[url('/images/makeup.png')] bg-cover bg-center pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/95 to-secondary/80 pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto flex flex-col items-center"
          >
            {/* Eyebrow */}
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-4">
              <Sparkles size={12} className="text-accent" />
              YOUR MOMENT, BEAUTIFULLY YOURS
              <Sparkles size={12} className="text-accent" />
            </span>

            {/* Heading */}
            <h2 className="text-4xl md:text-6xl lg:text-7xl editorial-text text-dark font-heading leading-tight mb-6">
              Ready To Feel <br />
              <span className="text-primary italic">Like Your Best Self?</span>
            </h2>

            {/* Supporting Copy */}
            <p className="text-base md:text-xl font-light text-gray-600 leading-relaxed max-w-2xl mb-10 md:mb-12">
              Whether it is your wedding day, a special celebration, or a moment you simply want to feel your most confident, let’s create a look that feels beautifully and unmistakably you.
            </p>

            {/* CTA Buttons Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
              <Link
                href="/book"
                className="group relative inline-flex items-center justify-center px-10 py-5 bg-dark text-white sub-tracking text-xs font-bold uppercase tracking-widest overflow-hidden magnetic-btn w-full sm:w-auto shadow-lg"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  BOOK YOUR EXPERIENCE
                </span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              </Link>

              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-5 border border-dark/40 text-dark sub-tracking text-xs font-semibold uppercase tracking-widest hover:bg-dark hover:text-white transition-all duration-300 magnetic-btn w-full sm:w-auto"
              >
                <span>VIEW MY WORK</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
