"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Clock, CheckCircle, Sparkles, Plus, Minus, Check } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SignatureQuiz from "@/components/SignatureQuiz";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const services = [
  {
    title: "Pakistani Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    desc: "A signature heavy contour, dramatic cut-crease, and traditional elegance. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Traditional Pakistani finish", "Bridal Hairstyle & Draping", "Lens & Lashes included", "Premium skin prep & glow"]
  },
  {
    title: "Royal Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    desc: "A timeless, regal bridal look focusing on majestic features and high-glamour aesthetics. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Regal finish & high-glam bases", "Bridal Hairstyle & Draping", "Lens & Lashes included", "Premium skin prep & glow"]
  },
  {
    title: "HD Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    desc: "Camera-ready, high-definition makeup designed to look flawless under studio lighting and 4K photography. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Flawless 4K camera finish", "Bridal Hairstyle & Draping", "Lens & Lashes included", "Premium skin prep & glow"]
  },
  {
    title: "Haldi / Engagement Bride",
    price: "₹3,000",
    duration: "120 mins",
    desc: "Immaculate bridal makeover designed specifically for your Haldi or Engagement ceremony. Includes makeup, hairstyle, and draping with lens and lashes. (No hair extensions included).",
    features: ["Haldi or Engagement look", "Hairstyling & Draping included", "Lens & Lashes included", "Camera-ready radiant finish"]
  },
  {
    title: "Siders Makeup & Hairstyle",
    price: "₹1,600",
    duration: "90 mins",
    desc: "Siders makeover package including makeup and hairstyle with lashes and lens only. (No hair extensions included).",
    features: ["Siders Makeup Glam", "Elegant Hairstyle", "Lashes & Lens included", "Perfect for bridesmaid & guests"]
  },
  {
    title: "Siders Only Makeup",
    price: "₹1,300",
    duration: "60 mins",
    desc: "Standalone makeup service for siders and guests. Includes lashes and lens only. (No hair extensions included).",
    features: ["Custom makeup application", "Lashes & Lens included", "Flawless long-lasting base", "No hairstyling included"]
  },
  {
    title: "Siders Hairstyle",
    price: "₹500 - ₹600 starting",
    duration: "45 mins",
    desc: "Professional hairstyle for siders and guests. Tailored to your outfit and preference. (No hair extensions included).",
    features: ["Starts at ₹500 - ₹600", "Custom curls, buns, or braids", "Long-lasting hold", "No makeup included"]
  },
  {
    title: "Self-Grooming Masterclass",
    price: "₹15,000",
    duration: "180 mins",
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
    phase: "1 Month Before",
    title: "Hydration & Foundation",
    items: [
      { id: "skin_water", label: "Increase water intake to at least 3 liters daily to hydrate the skin cells." },
      { id: "skin_facials", label: "Avoid starting any new intensive chemical peels or untested laser treatments." },
      { id: "skin_moisture", label: "Establish a consistent morning and night moisturizer routine." }
    ]
  },
  {
    phase: "1 Week Before",
    title: "Facial Prep & Brows",
    items: [
      { id: "skin_waxing", label: "Complete brow threading, waxing, or upper lip hair removal to let skin heal." },
      { id: "skin_sheet_mask", label: "Apply a gentle, hydrating sheet mask (hyaluronic acid) once mid-week." },
      { id: "skin_trials", label: "Finalize jewelry fittings and hair extension matches." }
    ]
  },
  {
    phase: "3 Days Before",
    title: "Exfoliation & Lips",
    items: [
      { id: "skin_exfoliate", label: "Gently exfoliate your face with a mild scrub. Avoid harsh physical scrubbing." },
      { id: "skin_lips", label: "Exfoliate lips with sugar and honey to ensure dry skin is gone for lipstick." },
      { id: "skin_hair", label: "Wash hair thoroughly. Avoid heavy oiling from now on." }
    ]
  },
  {
    phase: "The Night Before",
    title: "Rest & Moisture Lock",
    items: [
      { id: "skin_sleep", label: "Get at least 7-8 hours of sleep to minimize under-eye bags and puffiness." },
      { id: "skin_no_salty", label: "Avoid high-sodium or salty dinners to prevent morning facial swelling." },
      { id: "skin_night_mask", label: "Apply a lightweight overnight sleeping mask or hydrating gel." }
    ]
  },
  {
    phase: "Wedding Day",
    title: "Final Skin Prep",
    items: [
      { id: "skin_cleanse", label: "Cleanse face with a mild wash. Do not apply heavy oils, primers, or sunscreens." },
      { id: "skin_shirt", label: "Wear a button-down shirt or zipper top so it's easy to remove without messing up hair/makeup." },
      { id: "skin_time", label: "Arrive on time to ensure a stress-free and perfect application window." }
    ]
  }
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activePhase, setActivePhase] = useState("1 Month Before");
  const [prepChecked, setPrepChecked] = useState({});
  const containerRef = useRef(null);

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

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Header load stagger
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".services-header-item",
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
    );

    // GSAP Horizontal Slide Scroll Trigger
    const trackEl = containerRef.current.querySelector(".horizontal-track");
    const sectionEl = containerRef.current.querySelector(".horizontal-section");
    let scrollTween;
    if (trackEl && sectionEl) {
      scrollTween = gsap.to(trackEl, {
        x: () => -(trackEl.scrollWidth - window.innerWidth + 120),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          pin: true,
          scrub: 1.2,
          start: "top top",
          end: () => `+=${trackEl.scrollWidth - window.innerWidth + 120}`,
          invalidateOnRefresh: true,
        }
      });
    }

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

    return () => {
      if (scrollTween) {
        scrollTween.scrollTrigger?.kill(true);
        scrollTween.kill();
      }
      ScrollTrigger.getAll().forEach(t => t.kill(true));
    };
  }, { scope: containerRef });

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

      {/* Services Horizontal Scroll Section */}
      <section className="horizontal-section h-screen w-full flex flex-col justify-center bg-white overflow-hidden relative">
        <div className="container mx-auto px-6 md:px-12 mb-10 shrink-0">
          <span className="inline-flex items-center gap-2 text-accent sub-tracking text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Interactive Catalog <Sparkles size={14} />
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-dark">Explore Our Makeover Menu</h2>
          <p className="text-gray-500 font-light text-sm mt-2">
            Scroll down to slide through our luxury services from left to right.
          </p>
        </div>

        <div className="w-full overflow-hidden flex items-center relative py-4">
          {/* Scrollable track */}
          <div className="flex gap-8 pl-6 md:pl-12 pr-32 w-max horizontal-track">
            {services.map((service) => (
              <div
                key={service.title}
                className="w-[300px] md:w-[360px] shrink-0 bg-[#FFF8F5]/50 hover:bg-white p-8 border border-secondary/60 hover:border-accent/30 rounded-3xl transition-all duration-500 group relative overflow-hidden h-[410px] flex flex-col justify-between shadow-sm hover:shadow-xl"
              >
                <div className="absolute top-0 right-0 bg-primary/10 w-24 h-24 rounded-bl-full -z-0 group-hover:scale-150 transition-transform duration-750" />
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                
                <div className="relative z-10 flex-grow flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between items-start mb-4 gap-2">
                      <h3 className="text-xl md:text-2xl font-heading text-dark leading-tight">{service.title}</h3>
                      <span className="text-lg text-accent font-medium whitespace-nowrap">{service.price}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-light mb-4 uppercase tracking-widest">
                      <Clock size={14} />
                      <span>{service.duration}</span>
                    </div>
                    
                    <p className="text-gray-600 font-light mb-6 text-xs md:text-sm leading-relaxed h-[64px] overflow-hidden">
                      {service.desc}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 4).map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-dark text-xs"
                        >
                          <CheckCircle size={14} className="text-accent shrink-0 mt-0.5" />
                          <span className="font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link
                    href={`/book?service=${encodeURIComponent(service.title)}`}
                    className="magnetic-btn inline-block w-full text-center bg-dark text-white py-3.5 uppercase tracking-widest text-xs font-semibold hover:bg-accent transition-colors duration-300 rounded-full"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Look Quiz Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl relative z-10 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest block">Virtual Consultant</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark">Find Your Signature Makeover</h2>
            <p className="text-gray-500 font-light text-sm max-w-md mx-auto">
              Take our interactive 4-step consultation quiz to discover your custom look and prep tips.
            </p>
          </div>
          <SignatureQuiz />
        </div>
      </section>

      {/* Skin Prep Checklist Section */}
      <section className="py-24 bg-white border-t border-b border-secondary/30 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl relative z-10 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest block">Bridal Preparation</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark">Pre-Wedding Skin Prep Timeline</h2>
            <p className="text-gray-550 font-light text-sm max-w-md mx-auto">
              Mubashira's professional skin guidelines. Track your tasks and check them off leading up to the big day.
            </p>
          </div>

          <div className="bg-[#FFF8F5]/30 border border-[#E8B4B8]/30 rounded-3xl p-6 md:p-8 space-y-8">
            {/* Phase Selector Tabs */}
            <div className="flex flex-wrap justify-center gap-2 border-b border-gray-150 pb-6">
              {SKIN_PREP_TIMELINE.map((p) => {
                const isActive = activePhase === p.phase;
                return (
                  <button
                    key={p.phase}
                    onClick={() => setActivePhase(p.phase)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? "bg-dark text-white shadow-md"
                        : "bg-white text-gray-550 border border-gray-200 hover:border-accent/30 hover:text-accent"
                    }`}
                  >
                    {p.phase}
                  </button>
                );
              })}
            </div>

            {/* Active Phase Contents */}
            <AnimatePresence mode="wait">
              {SKIN_PREP_TIMELINE.map((p) => {
                if (p.phase !== activePhase) return null;
                return (
                  <motion.div
                    key={p.phase}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="text-lg font-heading text-[#2D2D2D]">{p.title} Guide</h4>
                      <p className="text-xs text-gray-400 font-light mt-0.5">Steps to ensure flawless makeup base holds on your event day.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {p.items.map((item) => {
                        const isChecked = !!prepChecked[item.id];
                        return (
                          <button
                            key={item.id}
                            onClick={() => togglePrepItem(item.id)}
                            className={`text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                              isChecked
                                ? "bg-green-50/30 border-green-200 text-gray-750"
                                : "bg-white border-gray-150 hover:border-[#E8B4B8]/40 text-gray-700"
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isChecked ? "bg-green-650 border-green-650 text-white" : "border-gray-300"
                            }`}>
                              {isChecked && <Check size={10} strokeWidth={3} />}
                            </div>
                            <span className={`text-xs font-light leading-relaxed ${isChecked ? "line-through text-gray-400 font-normal" : "text-gray-650"}`}>
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="py-24 bg-secondary/30 border-t border-accent/10 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-wider block mb-2">Common Inquiries</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <ScrollReveal key={index} variant="fadeUp" delay={index * 50}>
                  <div className="bg-white rounded-2xl border border-accent/10 shadow-sm overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-5 md:px-8 flex items-center justify-between text-left focus:outline-none"
                    >
                      <span className="font-medium text-dark text-base md:text-lg pr-4">{faq.question}</span>
                      <span className="text-accent shrink-0 w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6 pt-2 md:px-8 text-gray-500 font-light text-sm md:text-base leading-relaxed border-t border-gray-50">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
