"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Target, Award, Users, Sparkles } from "lucide-react";
import ScrollReveal, { StaggerReveal } from "@/components/ScrollReveal";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function About() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Header load stagger
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".about-header-item",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
    );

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
      {/* Page Header */}
      <section className="bg-secondary py-24 text-center relative overflow-hidden">
        {/* Floating decorative sparkles */}
        <div className="absolute top-8 left-12 text-primary/30 text-4xl animate-float">✦</div>
        <div className="absolute top-16 right-16 text-accent/30 text-2xl animate-float-slow">✦</div>
        <div className="absolute bottom-8 left-1/3 text-primary/20 text-3xl animate-float" style={{ animationDelay: "1s" }}>✦</div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="about-header-item inline-flex items-center gap-2 text-accent sub-tracking text-xs font-bold mb-4">
            <Sparkles size={14} /> The Artist Behind Lumière <Sparkles size={14} />
          </div>
          <h1 className="about-header-item text-4xl md:text-6xl font-heading text-dark mb-4">About Mubashira</h1>
          <p className="about-header-item text-gray-500 max-w-2xl mx-auto font-light">
            Discover the passion, expertise, and vision behind Lumière Beauty — brought to life by one artist.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal variant="fadeLeft" threshold={0.1}>
            <div className="w-full h-[550px] relative overflow-hidden rounded-sm shadow-2xl border border-secondary/20 bg-secondary flex items-center justify-center">
              {/* Elegant Instagram Post Embed Frame */}
              <iframe
                src="https://www.instagram.com/p/DOlFmy7iIKA/embed/"
                className="w-full h-full border-0 rounded-sm"
                allowFullScreen
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeRight" delay={0.1} threshold={0.1}>
            <h2 className="text-3xl md:text-4xl font-heading text-dark mb-6">A Message from Mubashira</h2>
            <p className="text-gray-600 font-light mb-6 leading-relaxed">
              "Beauty is not about masking who you are; it's about amplifying your natural grace. When I started Lumière, my vision was to create a sanctuary where every client feels like royalty. From the meticulous selection of premium products to the continuous pursuit of artistic excellence, every stroke of the brush is driven by passion."
            </p>
            <p className="text-gray-600 font-light mb-8 leading-relaxed">
              I believe in the transformative power of makeup and am dedicated to providing a luxurious, relaxing, and confidence-boosting experience for your most treasured moments.
            </p>
            <div className="magnetic-btn inline-block">
              <p className="font-heading text-xl italic mb-1">Mubashira</p>
              <p className="text-accent uppercase tracking-widest text-xs font-bold">Founder & Lead Artist</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision & Values */}
      <section className="py-24 bg-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #E8B4B8 0%, transparent 50%), radial-gradient(circle at 80% 50%, #D4A373 0%, transparent 50%)" }} />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <ScrollReveal variant="blurIn" className="text-center mb-16">
            <span className="text-accent sub-tracking text-xs font-bold block mb-3">What Drives Us</span>
            <h2 className="text-4xl md:text-5xl font-heading">Mission & Vision</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Target size={32} className="text-accent" />,
                title: "Our Mission",
                desc: "To empower individuals through personalized beauty experiences, delivering flawless artistry that instills deep confidence and joy."
              },
              {
                icon: <Heart size={32} className="text-accent" />,
                title: "Brand Values",
                desc: "Excellence, Integrity, Inclusivity, and Innovation. We are committed to using sustainable, high-quality products that care for your skin."
              },
              {
                icon: <Award size={32} className="text-accent" />,
                title: "Our Vision",
                desc: "To be the globally recognized premier destination for luxury beauty services, setting the standard for makeup artistry."
              }
            ].map((item, idx) => (
              <ScrollReveal
                key={item.title}
                variant="scaleUp"
                delay={idx * 0.15}
                threshold={0.1}
              >
                <motion.div
                  whileHover={{ y: -8, borderColor: "#D4A373" }}
                  transition={{ duration: 0.3 }}
                  className="text-center p-8 border border-gray-800 transition-colors duration-300 h-full"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex justify-center items-center mb-6"
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="text-2xl font-heading mb-4">{item.title}</h3>
                  <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / Journey */}
      <section className="py-24 relative overflow-hidden">
        {/* Decorative float elements */}
        <div className="absolute right-8 top-20 text-primary/20 text-5xl animate-float-slow">✦</div>
        <div className="absolute left-4 bottom-20 text-accent/20 text-3xl animate-float" style={{ animationDelay: "2s" }}>✦</div>
        <div className="container mx-auto px-6 md:px-12">
          <ScrollReveal variant="fadeUp" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-dark mb-4">Her Journey</h2>
            <p className="text-gray-500 font-light max-w-xl mx-auto">
              From a small independent studio to a recognized luxury brand.
            </p>
            <div className="w-24 h-[1px] bg-accent mx-auto mt-6" />
          </ScrollReveal>

          <div className="max-w-4xl mx-auto relative border-l-2 border-primary/30 pl-8 space-y-12">
            {[
              { year: "2016", title: "Academic Foundation", desc: "Graduated with a Master of Business Administration (MBA) degree, blending professional management skills with a passion for creative entrepreneurship." },
              { year: "2018", title: "Professional Training", desc: "Followed her degree by enrolling in elite beauty academies, mastering advanced cosmetic techniques, skin science, and high-fashion styling." },
              { year: "2021", title: "Competitive Triumph", desc: "Participated in prestigious styling competitions, securing 1st Place at the celebrated Mumbra Shah Events." },
              { year: "2024", title: "Lumière Launch", desc: "Established Lumière Beauty Studio, merging strategic business acumen with award-winning artistry to deliver premium, side-effect-free luxury makeovers." },
            ].map((point, idx) => (
              <ScrollReveal
                key={point.year}
                variant={idx % 2 === 0 ? "fadeLeft" : "fadeRight"}
                delay={0.05}
                threshold={0.15}
              >
                <div className="relative group">
                  <motion.div
                    className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-accent border-4 border-white"
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  />
                  <motion.span
                    className="text-accent font-bold tracking-widest"
                    whileHover={{ letterSpacing: "0.3em" }}
                    transition={{ duration: 0.3 }}
                  >{point.year}</motion.span>
                  <h3 className="text-2xl font-heading text-dark mt-2 mb-2">{point.title}</h3>
                  <p className="text-gray-600 font-light">{point.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
