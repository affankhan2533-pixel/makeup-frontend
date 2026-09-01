"use client";

import { useState, useRef } from "react";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const TRANSFORMATIONS = [
  {
    id: "01",
    label: "BRIDAL TRANSFORMATION",
    beforeImg: "/images/drag.image.jpeg",
    afterImg: "/images/drag.image,jpeg2.jpeg",
    beforeLabel: "Natural Prep",
    afterLabel: "Lumière Glow",
    description: "Custom bridal skin preparation transformed into radiant, photo-ready luxury couture makeup."
  },
  {
    id: "02",
    label: "SIGNATURE GLAMOUR",
    beforeImg: "/images/whatsapp_image_2026_06_02_2_44_58_pm.jpeg",
    afterImg: "/images/makeup.png",
    beforeLabel: "Traditional Base",
    afterLabel: "Statement Glam",
    description: "High-definition contouring and expressive eyes crafted for high-fashion celebrations."
  },
  {
    id: "03",
    label: "ROYAL RECEPTION LOOK",
    beforeImg: "/images/drag.image.jpeg",
    afterImg: "/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg",
    beforeLabel: "Clean Prep",
    afterLabel: "Royal Elegance",
    description: "Polished hair styling combined with soft, dewy makeup for evening receptions."
  }
];

export default function BeforeAfter() {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const currentItem = TRANSFORMATIONS[activeTab];

  const handleSliderChange = (e) => {
    setSliderPos(Number(e.target.value));
  };

  // Subtle introductory peek to demonstrate dragging interactivity
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const obj = { pos: 50 };
    gsap.to(obj, {
      pos: 62,
      duration: 1.1,
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1,
      delay: 0.4,
      onUpdate: () => {
        setSliderPos(Math.round(obj.pos));
      },
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-white relative overflow-hidden border-t border-[#E8B4B8]/30">
      {/* Background Subtle Luxury Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#FFF8F5_0%,_transparent_75%)] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-3">
            <Sparkles size={12} className="text-accent" />
            THE TRANSFORMATION
            <Sparkles size={12} className="text-accent" />
          </span>

          <h2 className="text-5xl md:text-7xl editorial-text text-dark font-heading leading-tight mb-4">
            Lumière Artistry <br className="hidden sm:inline" />
            <span className="text-primary italic">Show</span>
          </h2>

          <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Witness the artistry in every detail — from natural beauty to a beautifully refined transformation.
          </p>
        </motion.div>

        {/* Main Showcase Slider (Portrait framed to show full vertical transformation photos) */}
        <div className="max-w-[580px] w-full mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="relative w-full aspect-[3/4] sm:aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden border border-[#E8B4B8]/40 shadow-2xl select-none bg-secondary/80 group"
            >
              {/* BEFORE IMAGE (Bottom Layer) */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={currentItem.beforeImg}
                  alt={`${currentItem.beforeLabel} - Before Makeup`}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-dark/80 backdrop-blur-md text-white/90 px-4 py-1.5 md:px-5 md:py-2 rounded-full text-xs font-medium uppercase tracking-widest border border-white/10 shadow-lg z-10">
                  BEFORE • {currentItem.beforeLabel}
                </div>
              </div>

              {/* AFTER IMAGE (Top Layer, Clipped) */}
              <div 
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                style={{
                  clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`
                }}
              >
                <img
                  src={currentItem.afterImg}
                  alt={`${currentItem.afterLabel} - After Makeup`}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#D4A373]/95 backdrop-blur-md text-dark font-bold px-4 py-1.5 md:px-5 md:py-2 rounded-full text-xs uppercase tracking-widest shadow-lg border border-white/20 z-10 pointer-events-auto">
                  AFTER • {currentItem.afterLabel}
                </div>
              </div>

              {/* Divider Line & Circular Drag Handle */}
              <div 
                className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E8B4B8] via-[#D4A373] to-[#E8B4B8] z-20 pointer-events-none shadow-[0_0_10px_rgba(212,163,115,0.8)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div 
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-dark/95 border-2 border-[#D4A373] shadow-2xl flex items-center justify-center text-accent z-30 transition-transform ${
                    isDragging ? "scale-110 border-white" : ""
                  }`}
                >
                  <div className="flex items-center gap-0.5 text-[#E8B4B8]">
                    <ChevronLeft size={16} />
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>

              {/* Invisible Range Input Overlay for Dragging */}
              <input 
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={handleSliderChange}
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                onTouchStart={() => setIsDragging(true)}
                onTouchEnd={() => setIsDragging(false)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Drag slider to view before and after makeup look"
              />
            </motion.div>
          </AnimatePresence>

          {/* Drag Guidance */}
          <div className="mt-5 text-center">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gray-400 select-none">
              <span>←</span> DRAG TO REVEAL TRANSFORMATION <span>→</span>
            </span>
          </div>

          {/* Transformation Selector Tabs */}
          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {TRANSFORMATIONS.map((item, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(idx);
                    setSliderPos(50);
                  }}
                  className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? "bg-dark text-white shadow-md"
                      : "bg-secondary/60 hover:bg-secondary text-gray-600 hover:text-dark border border-gray-200/60"
                  }`}
                >
                  <span className="text-[#E8B4B8] font-mono mr-2">{item.id}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
