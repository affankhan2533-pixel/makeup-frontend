"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Clock, CheckCircle, Sparkles, Plus, Minus, Check, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SignatureQuiz from "@/components/SignatureQuiz";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const services = [
  {
    id: "pakistani-bridal",
    category: "BRIDAL ARTISTRY",
    title: "Pakistani Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    bestFor: "Pakistani Ceremonies & Traditional Brides",
    image: "/images/whatsapp_image_2026_06_02_2_44_58_pm.jpeg",
    desc: "A signature heavy contour, dramatic cut-crease, and traditional elegance. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Traditional Pakistani finish", "Bridal Hairstyle & Draping", "Lens & Lashes included", "Premium skin prep & glow"]
  },
  {
    id: "royal-bridal",
    category: "BRIDAL ARTISTRY",
    title: "Royal Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    bestFor: "High-Glamour Regal Receptions",
    image: "/images/drag.image,jpeg2.jpeg",
    desc: "A timeless, regal bridal look focusing on majestic features and high-glamour aesthetics. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Regal finish & high-glam bases", "Bridal Hairstyle & Draping", "Lens & Lashes included", "Premium skin prep & glow"]
  },
  {
    id: "hd-bridal",
    category: "BRIDAL ARTISTRY",
    title: "HD Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    bestFor: "4K Photography & Studio Lighting",
    image: "/images/drag.image.jpeg",
    desc: "Camera-ready, high-definition makeup designed to look flawless under studio lighting and 4K photography. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Flawless 4K camera finish", "Bridal Hairstyle & Draping", "Lens & Lashes included", "Premium skin prep & glow"]
  },
  {
    id: "haldi-engagement",
    category: "EVENTS & PARTY",
    title: "Haldi / Engagement Bride",
    price: "₹3,000",
    duration: "120 mins",
    bestFor: "Pre-Wedding Ceremonies & Engagements",
    image: "/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg",
    desc: "Immaculate bridal makeover designed specifically for your Haldi or Engagement ceremony. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Haldi or Engagement look", "Hairstyling & Draping included", "Lens & Lashes included", "Camera-ready radiant finish"]
  },
  {
    id: "siders-makeup-hair",
    category: "SISTERS & BRIDAL PARTY",
    title: "Siders Makeup & Hairstyle",
    price: "₹1,600",
    duration: "90 mins",
    bestFor: "Bridesmaids, Sisters & VIP Guests",
    image: "/images/makeup.png",
    desc: "Siders makeover package including makeup and hairstyle with lashes and lens only. (No hair extensions included).",
    features: ["Siders Makeup Glam", "Elegant Hairstyle", "Lashes & Lens included", "Perfect for bridesmaid & guests"]
  },
  {
    id: "siders-only-makeup",
    category: "SIGNATURE MAKEUP",
    title: "Siders Only Makeup",
    price: "₹1,300",
    duration: "60 mins",
    bestFor: "Party Guests & Special Occasions",
    image: "/images/hero.png",
    desc: "Standalone makeup service for siders and guests. Includes lashes and lens only. (No hair extensions included).",
    features: ["Custom makeup application", "Lashes & Lens included", "Flawless long-lasting base", "No hairstyling included"]
  },
  {
    id: "siders-hairstyle",
    category: "HAIR & STYLING",
    title: "Siders Hairstyle",
    price: "₹500 - ₹600 starting",
    duration: "45 mins",
    bestFor: "Custom Event Hairstyling & Updos",
    image: "/images/whatsapp_image_2026_06_03_7_51_16_pm.jpeg",
    desc: "Professional hairstyle for siders and guests. Tailored to your outfit and preference. (No hair extensions included).",
    features: ["Starts at ₹500 - ₹600", "Custom curls, buns, or braids", "Long-lasting hold", "No makeup included"]
  },
  {
    id: "masterclass",
    category: "SIGNATURE MAKEUP",
    title: "Self-Grooming Masterclass",
    price: "₹15,000",
    duration: "180 mins",
    bestFor: "Self-Grooming & Personal Artistry Training",
    image: "/images/image.png",
    desc: "A bespoke one-on-one tutorial with Mubashira. Learn face shape mapping, custom product matching, skin prep, and professional everyday-to-glam application.",
    features: ["Hands-on step-by-step guidance", "Custom product recommendations", "Advanced skin preparation theory", "Lifetime beauty advice notes"]
  }
];

const faqs = [
  {
    question: "What premium beauty products do you use?",
    answer: "I use exclusively premium, high-quality cosmetic brands with absolutely no side effects—including Huda Beauty, MAC, Charlotte Tilbury, NARS, and Bismillah Beauty Products—to ensure a safe, flawless, long-lasting, and camera-ready finish."
  },
  {
    question: "Do you travel to the client's venue for bookings?",
    answer: "Yes! We are Mumbai-based and offer travel services across Mumbai and outstation venues. Local travel is charged at actual Ola traveling rates. Out of Mumbai (outstation) charges will be different depending on location and accommodation."
  },
  {
    question: "How do I secure my wedding or event slot?",
    answer: "An advance payment / security deposit of ₹1,500 is required to confirm your order and lock in your date."
  },
  {
    question: "Can I schedule a pre-wedding makeup trial?",
    answer: "Absolutely. Pre-wedding makeup trials can be scheduled at the studio. During the trial, we consult on your skin type, wedding attire, and co-create your signature bridal look."
  },
  {
    question: "What is your cancellation and rescheduling policy?",
    answer: "Booking deposits are non-refundable since we block that calendar date exclusively for you. However, you can reschedule your date up to 14 days in advance, subject to calendar availability."
  }
];

const SKIN_PREP_TIMELINE = [
  {
    stepNum: "01",
    phase: "1 Month Before",
    title: "Hydration & Foundation",
    intro: "Focus on creating a consistent, comfortable beauty routine and building deep hydration in advance.",
    items: [
      "Increase daily water intake to keep your skin naturally hydrated and supple.",
      "Avoid starting any intensive new chemical peels or untested facial treatments.",
      "Establish a simple, consistent morning and evening moisturizer routine."
    ],
    image: "/images/whatsapp_image_2026_06_02_2_44_58_pm.jpeg"
  },
  {
    stepNum: "02",
    phase: "1 Week Before",
    title: "Facial Prep & Brow Shaping",
    intro: "Complete all hair removal and brow shaping early so any mild redness calms completely.",
    items: [
      "Complete brow threading, waxing, or upper lip hair removal at least 5-7 days prior.",
      "Apply a gentle, hydrating sheet mask (such as Hyaluronic Acid) mid-week.",
      "Finalize jewelry fittings, dupatta draping styles, and hair extension matches."
    ],
    image: "/images/drag.image,jpeg2.jpeg"
  },
  {
    stepNum: "03",
    phase: "3 Days Before",
    title: "Gentle Exfoliation & Lip Care",
    intro: "Smooth away dry texture to ensure a completely seamless base for long-lasting makeup application.",
    items: [
      "Gently exfoliate your face with a mild scrub. Avoid harsh physical scrubbing.",
      "Exfoliate lips with sugar and honey to ensure dry skin is gone for flawless lipstick.",
      "Wash hair thoroughly and avoid heavy hair oiling right before your booking."
    ],
    image: "/images/drag.image.jpeg"
  },
  {
    stepNum: "04",
    phase: "The Night Before",
    title: "Rest & Moisture Lock",
    intro: "Prioritize deep rest and overnight moisture locking to wake up glowing and refreshed.",
    items: [
      "Get at least 7-8 hours of restful sleep to minimize under-eye bags and facial fatigue.",
      "Avoid high-sodium or overly salty dinners to prevent morning facial swelling.",
      "Apply a lightweight overnight sleeping mask or hydrating facial gel."
    ],
    image: "/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg"
  },
  {
    stepNum: "05",
    phase: "Wedding Day",
    title: "Final Skin Preparation",
    intro: "Keep your skin clean, fresh, and ready for your personalized professional makeup experience.",
    items: [
      "Cleanse face with a mild wash. Do not apply heavy oils, primers, or sunscreens.",
      "Wear a button-down shirt or zipper top so it's easy to remove without messing up hair/makeup.",
      "Arrive on time to ensure a calm, relaxed, and flawless application window."
    ],
    image: "/images/makeup.png"
  }
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activePhase, setActivePhase] = useState("1 Month Before");
  const [prepChecked, setPrepChecked] = useState({});
  const [activeCategory, setActiveCategory] = useState("ALL SERVICES");
  const [selectedServiceId, setSelectedServiceId] = useState("pakistani-bridal");
  const [selectedModalService, setSelectedModalService] = useState(null);
  
  const containerRef = useRef(null);
  const featuredRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("lumiere_skin_prep_checked");
      if (saved) {
        try {
          setPrepChecked(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const togglePrepItem = (id) => {
    const updated = { ...prepChecked, [id]: !prepChecked[id] };
    setPrepChecked(updated);
    localStorage.setItem("lumiere_skin_prep_checked", JSON.stringify(updated));
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSelectService = (id) => {
    setSelectedServiceId(id);
    if (featuredRef.current) {
      featuredRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Header load stagger
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".services-header-item",
      { y: 35, opacity: 0 },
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

  const filteredServices = activeCategory === "ALL SERVICES"
    ? services
    : services.filter((s) => s.category === activeCategory);

  const featuredService = services.find((s) => s.id === selectedServiceId) || services[0];

  return (
    <div ref={containerRef} className="overflow-hidden bg-background min-h-screen">
      {/* Header */}
      <section className="bg-dark text-white py-24 text-center relative overflow-hidden">
        {/* Animated background orbs */}
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full opacity-10 blur-3xl animate-pulse" style={{ background: "#E8B4B8" }} />
        <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full opacity-10 blur-3xl animate-pulse" style={{ background: "#D4A373", animationDelay: "1s" }} />
        <div className="container mx-auto px-6 relative z-10">
          <span className="services-header-item inline-flex items-center gap-2 text-accent sub-tracking text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Premium Offerings <Sparkles size={14} />
          </span>
          <h1 className="services-header-item text-5xl md:text-7xl font-heading mb-6">Our Services</h1>
          <p className="services-header-item text-gray-400 max-w-2xl mx-auto font-light text-lg">
            Explore our range of premium beauty services tailored to make you shine on every occasion.
          </p>
        </div>
      </section>

      {/* SECTION: Explore Our Makeover Menu (Redesigned Editorial Catalog) */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden border-b border-[#E8B4B8]/30">
        {/* Soft Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#FFF8F5_0%,_transparent_75%)] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-14 md:mb-16"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              SIGNATURE SERVICES
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-7xl editorial-text text-dark font-heading leading-tight mb-4">
              Find The Experience <br />
              <span className="text-primary italic">Made For You.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed max-w-2xl mx-auto mt-3">
              From once-in-a-lifetime bridal artistry to refined looks for your most important celebrations, every experience is thoughtfully tailored to you.
            </p>
          </motion.div>

          {/* Featured Flagship Service Presentation (Refined Single Experience) */}
          {featuredService && (
            <div ref={featuredRef} className="scroll-mt-28">
              <motion.div
                key={featuredService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-[#FFF8F5]/90 border border-[#E8B4B8]/40 rounded-3xl p-8 lg:p-12 shadow-xl mb-16 relative overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Left Visual Column */}
                  <div className="lg:col-span-5 relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#E8B4B8]/40 shadow-xl bg-secondary group">
                    <img
                      src={featuredService.image}
                      alt={featuredService.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-70" />
                    
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#E8B4B8]/30 shadow-md">
                      <span className="text-[11px] font-mono font-bold tracking-widest text-dark uppercase flex items-center gap-1.5">
                        <Sparkles size={12} className="text-accent" />
                        Signature Lumière Artistry
                      </span>
                      <span className="text-[10px] font-mono text-accent font-bold uppercase">
                        {featuredService.category}
                      </span>
                    </div>
                  </div>

                  {/* Right Info Column */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Sparkles size={12} className="text-accent" />
                        THE SIGNATURE EXPERIENCE
                      </span>

                      <h3 className="text-3xl sm:text-4xl md:text-5xl editorial-text text-dark font-heading leading-tight mb-3">
                        {featuredService.title}
                      </h3>

                      <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed">
                        {featuredService.desc}
                      </p>
                    </div>

                    {/* Verified Metrics Row */}
                    <div className="grid grid-cols-3 gap-3 p-4 bg-white/80 rounded-2xl border border-[#E8B4B8]/30 text-center">
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                          DURATION
                        </span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-dark flex items-center justify-center gap-1">
                          <Clock size={12} className="text-accent shrink-0" />
                          {featuredService.duration}
                        </span>
                      </div>

                      <div className="border-x border-gray-150">
                        <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                          INVESTMENT
                        </span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-accent">
                          {featuredService.price}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-1">
                          BEST FOR
                        </span>
                        <span className="text-[11px] sm:text-xs font-light text-gray-700 leading-tight block">
                          {featuredService.bestFor}
                        </span>
                      </div>
                    </div>

                    {/* Verified Inclusions List */}
                    <div className="space-y-3 pt-2">
                      <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase block">
                        WHAT YOUR EXPERIENCE INCLUDES
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {featuredService.features.map((feat, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-gray-700 font-light">
                            <span className="text-accent font-bold">—</span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="pt-4 space-y-3">
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Link
                          href={`/book?service=${encodeURIComponent(featuredService.title)}`}
                          className="group relative inline-flex items-center justify-center px-8 py-4 bg-dark text-white sub-tracking text-xs font-bold uppercase tracking-widest overflow-hidden magnetic-btn w-full sm:w-auto shadow-md"
                        >
                          <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                            BOOK THIS EXPERIENCE
                          </span>
                          <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                        </Link>
                      </div>

                      <p className="text-xs text-gray-500 font-light">
                        Have something specific in mind?{" "}
                        <Link href="/contact" className="text-dark font-semibold hover:text-accent transition-colors underline">
                          GET IN TOUCH →
                        </Link>
                      </p>
                    </div>

                  </div>

                </div>
              </motion.div>
            </div>
          )}

          {/* Category Navigation Bar */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap border-b border-[#E8B4B8]/30 pb-6 mb-12">
            {[
              "ALL SERVICES",
              "BRIDAL ARTISTRY",
              "SIGNATURE MAKEUP",
              "EVENTS & PARTY",
              "SISTERS & BRIDAL PARTY",
              "HAIR & STYLING"
            ].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-mono tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer relative ${
                    isActive
                      ? "text-accent font-bold"
                      : "text-gray-500 hover:text-dark font-medium"
                  }`}
                >
                  {cat}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBorder"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Service Cards Grid (Desktop 3 cards/row max, Mobile 1 card/row) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredServices.map((service) => {
              const isSelected = selectedServiceId === service.id;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => handleSelectService(service.id)}
                  className={`group rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer relative shadow-sm hover:shadow-lg hover:-translate-y-1 ${
                    isSelected
                      ? "bg-[#FFF8F5] border-2 border-accent ring-2 ring-accent/20"
                      : "bg-white border border-[#E8B4B8]/30 hover:border-accent/50"
                  }`}
                >
                  <div>
                    {/* Category & Duration Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono font-bold tracking-[0.18em] text-[#A66D71] uppercase">
                        {service.category}
                      </span>
                      <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1">
                        <Clock size={11} className="text-accent" />
                        {service.duration}
                      </span>
                    </div>

                    {/* Title & Price */}
                    <h3 className="text-2xl font-heading text-dark leading-tight mb-2 group-hover:text-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-xl font-mono font-medium text-accent mb-4">
                      {service.price}
                    </p>

                    {/* Concise Description */}
                    <p className="text-xs md:text-sm font-light text-gray-600 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  <div>
                    {/* Clean Inclusions List Preview (Top 2-3) */}
                    <div className="pt-4 border-t border-gray-100 mb-6 space-y-2">
                      {service.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-gray-600 font-light">
                          <CheckCircle size={13} className="text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Card Actions */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-dark group-hover:text-accent transition-colors">
                        <span>SELECT & VIEW DETAILS</span>
                        <ArrowRight size={13} />
                      </span>

                      {isSelected && (
                        <span className="text-[10px] font-mono font-bold text-accent bg-accent/15 px-2.5 py-0.5 rounded-full uppercase">
                          ACTIVE
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#E8B4B8]/40 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedModalService(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-dark text-xl font-bold p-2 cursor-pointer"
              >
                ✕
              </button>

              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase mb-2 block">
                {selectedModalService.category} • {selectedModalService.duration}
              </span>

              <h3 className="text-3xl font-heading text-dark mb-2">
                {selectedModalService.title}
              </h3>

              <p className="text-2xl font-mono text-accent font-medium mb-4">
                {selectedModalService.price}
              </p>

              <p className="text-sm text-gray-600 font-light leading-relaxed mb-6">
                {selectedModalService.desc}
              </p>

              <div className="space-y-3 mb-8 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-mono font-bold tracking-widest text-dark uppercase">
                  INCLUDED IN THIS EXPERIENCE:
                </h4>
                {selectedModalService.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-gray-700 font-light">
                    <CheckCircle size={14} className="text-accent shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/book?service=${encodeURIComponent(selectedModalService.title)}`}
                onClick={() => setSelectedModalService(null)}
                className="w-full inline-flex items-center justify-center px-8 py-4 bg-dark text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
              >
                BOOK THIS EXPERIENCE
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Signature Look Consultation Section (Redesigned Personalized Recommendation) */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden border-t border-[#E8B4B8]/30">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto space-y-3"
          >
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
              <Sparkles size={12} className="text-accent" />
              PERSONALIZED RECOMMENDATION
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl editorial-text text-dark font-heading leading-tight mb-4">
              Find Your <br />
              <span className="text-primary italic">Signature Look.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Answer a few simple questions and discover the Lumière experience that best matches your occasion and beauty preferences.
            </p>
          </motion.div>

          <SignatureQuiz onSelectExperience={handleSelectService} />
        </div>
      </section>

      {/* Bridal Beauty Preparation Guide Section (Redesigned Editorial Journey) */}
      <section className="py-24 md:py-32 bg-white border-t border-b border-[#E8B4B8]/30 relative overflow-hidden">
        {/* Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#FFF8F5_0%,_transparent_75%)] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10 space-y-12">
          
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
              PREPARE FOR YOUR MOMENT
              <Sparkles size={12} className="text-accent" />
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl editorial-text text-dark font-heading leading-tight mb-4">
              Your Bridal Beauty <br />
              <span className="text-primary italic">Preparation Guide.</span>
            </h2>

            <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed max-w-2xl mx-auto">
              A thoughtful timeline to help you feel prepared, comfortable, and confident before your special day.
            </p>
          </motion.div>

          {/* Editorial Horizontal Journey Timeline Track */}
          <div className="border-b border-[#E8B4B8]/30 pb-8">
            <div className="flex items-center justify-between gap-3 overflow-x-auto no-scrollbar pb-2 max-w-4xl mx-auto">
              {SKIN_PREP_TIMELINE.map((item) => {
                const isActive = activePhase === item.phase;
                return (
                  <button
                    key={item.phase}
                    onClick={() => setActivePhase(item.phase)}
                    className={`flex flex-col items-center gap-2 text-center shrink-0 px-3 py-2 transition-all duration-300 cursor-pointer relative group ${
                      isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <span className={`text-[10px] font-mono font-bold tracking-widest transition-colors ${
                      isActive ? "text-accent" : "text-gray-400 group-hover:text-dark"
                    }`}>
                      {item.stepNum}
                    </span>

                    <span className={`text-xs sm:text-sm font-mono tracking-wider uppercase transition-colors whitespace-nowrap ${
                      isActive ? "text-dark font-bold" : "text-gray-500 font-medium"
                    }`}>
                      {item.phase}
                    </span>

                    {/* Active Champagne Indicator Line */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTimelineBorder"
                        className="absolute -bottom-2.5 left-0 right-0 h-[2.5px] bg-accent rounded-full"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Content Presentation Panel */}
          {(() => {
            const currentStage = SKIN_PREP_TIMELINE.find((s) => s.phase === activePhase) || SKIN_PREP_TIMELINE[0];
            return (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.phase}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#FFF8F5]/90 border border-[#E8B4B8]/40 rounded-3xl p-8 lg:p-12 shadow-xl max-w-5xl mx-auto relative overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    
                    {/* Left Details Column */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase block mb-2">
                          STAGE {currentStage.stepNum} • {currentStage.phase}
                        </span>

                        <h3 className="text-3xl sm:text-4xl font-heading text-dark leading-tight mb-3">
                          {currentStage.title}
                        </h3>

                        <p className="text-base font-light text-gray-600 leading-relaxed">
                          {currentStage.intro}
                        </p>
                      </div>

                      {/* Preparation Points List */}
                      <div className="space-y-4 pt-2">
                        <span className="text-[11px] font-mono font-bold tracking-[0.18em] text-dark uppercase block">
                          RECOMMENDED PREPARATION STEPS:
                        </span>

                        <div className="space-y-3">
                          {currentStage.items.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
                              <span className="text-accent font-bold shrink-0 mt-0.5">—</span>
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Visual Image Column */}
                    <div className="lg:col-span-5 relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#E8B4B8]/40 shadow-lg bg-secondary group">
                      <img
                        src={currentStage.image}
                        alt={currentStage.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-70" />
                      
                      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#E8B4B8]/30 shadow-md text-center">
                        <span className="text-[11px] font-mono font-bold tracking-widest text-dark uppercase flex items-center justify-center gap-1.5">
                          <Sparkles size={12} className="text-accent" />
                          Bridal Beauty Preparation
                        </span>
                      </div>
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>
            );
          })()}

        </div>
      </section>

      {/* Editorial FAQ Section */}
      <section className="py-24 md:py-32 bg-[#FFF8F5]/50 border-t border-[#E8B4B8]/30 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Header Column (5 cols) */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
              <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Sparkles size={12} className="text-accent" />
                BEFORE YOUR APPOINTMENT
              </span>

              <h2 className="text-4xl sm:text-5xl editorial-text text-dark font-heading leading-tight">
                Everything You May <br />
                <span className="text-primary italic">Want To Know.</span>
              </h2>

              <p className="text-base font-light text-gray-600 leading-relaxed">
                A few helpful answers before you begin your Lumière experience.
              </p>

              <div className="pt-2">
                <p className="text-xs text-gray-500 font-light mb-1">
                  Still have a question?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-dark hover:text-accent transition-colors"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Right Accordion Column (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border-b border-[#E8B4B8]/30 pb-4 transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full py-4 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                    >
                      <span className="font-heading text-xl md:text-2xl text-dark group-hover:text-accent transition-colors pr-6">
                        {faq.question}
                      </span>
                      <span className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? "bg-accent border-accent text-white" : "border-[#E8B4B8]/40 text-accent group-hover:border-accent"
                      }`}>
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          <p className="pt-2 pb-4 text-xs sm:text-sm font-light text-gray-600 leading-relaxed pr-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Final Booking Conversion CTA Section */}
      <section className="py-24 md:py-32 bg-dark text-white relative overflow-hidden">
        {/* Subtle Background Glow Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#E8B4B8" }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#D4A373" }} />

        <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
          <div className="bg-[#FFF8F5]/10 border border-white/15 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md shadow-2xl text-center space-y-8 relative overflow-hidden">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6 }}
              className="space-y-4 max-w-2xl mx-auto"
            >
              <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <Sparkles size={12} className="text-accent" />
                YOUR MOMENT AWAITS
                <Sparkles size={12} className="text-accent" />
              </span>

              <h2 className="text-4xl sm:text-5xl md:text-6xl editorial-text font-heading text-white leading-tight">
                Let's Create A Look <br />
                <span className="text-accent italic">You'll Remember.</span>
              </h2>

              <p className="text-base md:text-lg font-light text-gray-300 leading-relaxed pt-2">
                Share your occasion, preferred date, and vision, and begin planning your Lumière experience.
              </p>
            </motion.div>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/book"
                className="group relative inline-flex items-center justify-center px-9 py-4 bg-accent text-dark sub-tracking text-xs font-bold uppercase tracking-widest overflow-hidden magnetic-btn w-full sm:w-auto shadow-lg transition-transform duration-300 hover:scale-105"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-dark">
                  BOOK YOUR APPOINTMENT
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              </Link>

              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/30 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white hover:text-dark transition-all duration-300 w-full sm:w-auto"
              >
                <span>VIEW OUR WORK</span>
                <ArrowRight size={13} />
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
