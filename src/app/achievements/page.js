"use client";

import { useRef, useState } from "react";
import { Trophy, Award, Star, Users, Calendar, MapPin, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const Counter = ({ value, suffix, title, icon }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const obj = { val: 0 };
    const end = parseInt(value);

    // GSAP ultra-smooth number counting animation
    gsap.to(obj, {
      val: end,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        setCount(Math.round(obj.val));
      },
      scrollTrigger: {
        trigger: ref.current,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="text-center p-8 border border-secondary/50 bg-white">
      <div className="flex justify-center mb-6 text-accent">{icon}</div>
      <h3 className="text-4xl md:text-5xl font-heading text-dark mb-2">
        {count}{suffix}
      </h3>
      <p className="text-gray-500 font-light uppercase tracking-widest text-sm">{title}</p>
    </div>
  );
};

export default function Achievements() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Stagger float header elements
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".achievements-sub",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, delay: 0.3 }
    )
    .fromTo(
      ".achievements-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.4 },
      "-=0.8"
    )
    .fromTo(
      ".achievements-desc",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2 },
      "-=0.9"
    )
    .fromTo(
      ".achievements-btn",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1 },
      "-=0.9"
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
      {/* Elegant Hero Header Section */}
      <section className="relative h-screen w-full bg-secondary overflow-hidden">
        {/* Unsplash Beauty vanity/cosmetics background image */}
        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury Makeup Artistry"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 z-10 bg-black/50" />
        {/* Text centered on screen */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
          <div className="max-w-4xl">
            <p className="achievements-sub text-accent sub-tracking text-xs font-bold mb-4 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-accent inline-block" />
              Celebrating Artistry & Distinction
              <span className="w-8 h-[1px] bg-accent inline-block" />
            </p>
            <h1 className="achievements-title text-5xl md:text-7xl font-heading text-white mb-6 leading-tight tracking-wide drop-shadow-lg">
              Milestones of <span className="text-primary italic font-light">Elegance</span>
            </h1>
            <p className="achievements-desc text-white/80 max-w-2xl mx-auto font-light text-lg md:text-xl leading-relaxed mb-8 drop-shadow-md">
              Explore our decorated history of award-winning bridal masterclasses, editorial covers, and industry accolades that define our standard of excellence.
            </p>
            <a
              href="#featured"
              className="achievements-btn magnetic-btn inline-block border border-accent text-accent hover:bg-accent hover:text-white px-8 py-3 uppercase tracking-wider text-xs font-semibold transition-all duration-300"
            >
              Discover More
            </a>
          </div>
          {/* Scroll Down Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
            <div className="w-[1px] h-12 bg-white/50 mx-auto" />
            <span className="text-[10px] text-white/50 tracking-widest uppercase block mt-2">Scroll</span>
          </div>
        </div>
      </section>

      {/* Featured Achievement Card Section */}
      <section id="featured" className="py-24 bg-secondary/30 relative border-b border-secondary/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-accent sub-tracking text-xs font-bold block mb-2">Featured Spotlight</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark">Moment of Victory</h2>
            <div className="w-24 h-[1px] bg-accent mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Beautifully styled Card with award image */}
            <ScrollReveal variant="fadeLeft" className="lg:col-span-6">
              <div className="relative group overflow-hidden border border-accent/20 p-4 bg-white shadow-2xl rounded-sm">
                <div className="absolute inset-2 border border-accent/15 pointer-events-none rounded-sm" />
                <div className="relative overflow-hidden rounded-sm bg-gray-50 flex items-center justify-center">
                  <img
                    src="/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg"
                    alt="Grand Trophy Celebration"
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-dark/95 backdrop-blur-sm text-accent px-4 py-2 text-xs uppercase tracking-wider font-semibold border border-accent/30 z-10 flex items-center gap-2">
                    <Sparkles size={14} />
                    Second Prize
                  </div>
                </div>
                <div className="mt-4 text-center border-t border-gray-100 pt-4 pb-2">
                  <h4 className="font-heading text-dark text-xl font-semibold tracking-wide">
                    Winning Second Prize
                  </h4>
                  <p className="text-accent font-body text-xs mt-1 tracking-widest uppercase font-semibold">
                    MakeupbyUzmakhanacademy
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Detailed Content */}
            <ScrollReveal variant="fadeRight" className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500">
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 border border-gray-150 shadow-sm rounded-full">
                  <Calendar size={14} className="text-accent" />
                  October 2025
                </span>
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 border border-gray-150 shadow-sm rounded-full">
                  <MapPin size={14} className="text-accent" />
                  National Artistry Expo
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-heading text-dark leading-tight">
                Second Prize at Makeup by Uzma Khan Academy
              </h3>
              
              <p className="text-gray-650 font-light text-base leading-relaxed">
                Mubashira is proud to have been awarded the prestigious Second Prize at the annual Makeup by Uzma Khan Academy championship. Competing alongside exceptionally talented artists, her signature look and meticulous craftsmanship gained high praise from the judges.
              </p>
              
              <p className="text-gray-650 font-light text-base leading-relaxed">
                This certificate and trophy represent our relentless commitment to excellence, modern color theories, and creating flawless, customized beauty styles.
              </p>

              {/* Quote Block */}
              <div className="border-l-4 border-accent pl-4 italic text-gray-650 font-light text-sm bg-accent/5 p-4 rounded-r-sm">
                "Mubashira brings passion and dedication to every makeup stroke, ensuring a gorgeous translation from learning to real-world luxury looks." — Uzma Khan Academy Jury
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-250">
                <div>
                  <h4 className="font-heading text-dark text-sm uppercase tracking-wider mb-1">Presented By</h4>
                  <p className="text-gray-500 text-sm font-light">Makeup by Uzma Khan Academy</p>
                </div>
                <div>
                  <h4 className="font-heading text-dark text-sm uppercase tracking-wider mb-1">Key Focus</h4>
                  <p className="text-gray-500 text-sm font-light">Luxury Bridal & Advanced Artistry</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <Counter value="5000" suffix="+" title="Happy Clients" icon={<Users size={40} />} />
            <Counter value="1500" suffix="+" title="Bridal Makeovers" icon={<Star size={40} />} />
            <Counter value="10" suffix="+" title="Years Experience" icon={<Award size={40} />} />
            <Counter value="98" suffix="%" title="Customer Satisfaction" icon={<Trophy size={40} />} />
          </div>
        </div>
      </section>

      {/* Awards & Certifications */}
      <section className="py-24 bg-dark text-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading mb-4">Awards & Certifications</h2>
            <p className="text-gray-400 font-light max-w-xl mx-auto">
              Recognized globally for excellence in makeup artistry and luxury beauty services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "1st Place Champion",
                org: "Mumbra Shah Events",
                year: "2021",
                desc: "Awarded top honors and 1st place in the prestigious regional beauty and bridal styling championship."
              },
              {
                title: "Master Bridal Artist",
                org: "International Makeup Association",
                year: "2022",
                desc: "Certified at the master level for advanced bridal makeup techniques."
              },
              {
                title: "Top 10 Beauty Innovators",
                org: "Vogue Beauty",
                year: "2021",
                desc: "Recognized for introducing cutting-edge airbrush and HD techniques."
              },
              {
                title: "Certified Airbrush Specialist",
                org: "Temptu Pro",
                year: "2019",
                desc: "Advanced certification in flawless airbrush makeup application."
              },
              {
                title: "Excellence in Customer Service",
                org: "Bridal Digest",
                year: "2020",
                desc: "Voted by brides as the most reliable and gifted artist — Mubashira."
              },
              {
                title: "Master of Business Administration (MBA)",
                org: "Academic Degree",
                year: "2016",
                desc: "Providing the strategic business management and operations framework for a luxury beauty brand."
              }
            ].map((award, idx) => (
              <ScrollReveal
                key={idx}
                variant="fadeUp"
                delay={idx * 0.08}
                className="p-8 border border-gray-700 hover:border-accent transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg relative group bg-dark/20"
              >
                <div className="absolute top-8 right-8 text-gray-700 group-hover:text-accent transition-colors">
                  <Award size={32} />
                </div>
                <span className="text-accent font-bold tracking-widest text-sm block mb-2">{award.year}</span>
                <h3 className="text-2xl font-heading mb-1 pr-10">{award.title}</h3>
                <p className="text-gray-400 uppercase tracking-widest text-xs font-medium mb-4">{award.org}</p>
                <p className="text-gray-400 font-light text-sm">{award.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
