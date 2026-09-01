"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const categories = ["All", "Bridal", "Party", "Fashion", "Events"];

const galleryImages = [
  {
    id: 1,
    category: "Bridal",
    src: "/images/image.png",
    title: "Traditional Elegance",
    subtitle: "Exquisite bridal jewelry and glowing makeup"
  },
  {
    id: 2,
    category: "Party",
    src: "/images/image_copy.png",
    title: "Contemporary Glamour",
    subtitle: "Soft-focus contours & sophisticated look"
  },
  {
    id: 3,
    category: "Events",
    src: "/images/image_copy_2.png",
    title: "Sophisticated Charm",
    subtitle: "Warm dewy skin & classic luxury appeal"
  },
  {
    id: 4,
    category: "Fashion",
    src: "/images/image_copy_3.png",
    title: "Modern Editorial",
    subtitle: "Sharp contours & runway perfection"
  },
  {
    id: 5,
    category: "Bridal",
    src: "/videos/royal_bridal.mp4",
    type: "video",
    title: "Royal Bridal Couture",
    subtitle: "Classic gold & maroon elegance"
  },
  {
    id: 6,
    category: "Fashion",
    src: "/images/whatsapp_image_2026_06_02_2_57_52_pm.jpeg",
    title: "Academy Celebration",
    subtitle: "Uzma Khan Academy second prize winner"
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".gallery-header-item",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
    )
    .fromTo(
      ".filter-btn",
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "power2.out" },
      "-=0.6"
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

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div ref={containerRef} className="min-h-screen bg-background pt-20">
      {/* Refined Luxury Gallery Hero Section */}
      <section className="bg-[#FFF8F5]/80 border-b border-[#E8B4B8]/30 py-16 md:py-24 relative overflow-hidden">
        {/* Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#FFF8F5_0%,_transparent_75%)] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column — Editorial Heading & Copy (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="gallery-header-item text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                THE LUMIÈRE PORTFOLIO
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              </span>

              <h1 className="gallery-header-item text-4xl sm:text-5xl lg:text-6xl editorial-text text-dark font-heading leading-tight">
                Beauty, <br />
                Captured in <br />
                <span className="text-accent italic font-light">Every Detail.</span>
              </h1>

              <p className="gallery-header-item text-base sm:text-lg font-light text-gray-600 leading-relaxed max-w-xl">
                Explore a curated collection of real bridal artistry, signature transformations, celebration looks, and unforgettable beauty moments created by Mubashira.
              </p>

              <div className="gallery-header-item pt-2 border-t border-[#E8B4B8]/30 inline-block">
                <p className="text-xs font-mono font-bold text-[#A66D71] uppercase tracking-[0.2em]">
                  REAL CLIENTS • REAL ARTISTRY • REAL MOMENTS
                </p>
              </div>
            </div>

            {/* Right Column — Featured Authentic Project Image (5 cols) */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative group p-3 bg-white border border-[#E8B4B8]/40 shadow-xl rounded-[2px] overflow-hidden"
              >
                <div className="relative aspect-[4/5] rounded-[2px] overflow-hidden bg-secondary">
                  <img
                    src="/images/image.png"
                    alt="Lumière Selected Bridal Artistry Portrait"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent opacity-60" />

                  {/* Floating Editorial Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#E8B4B8]/30 shadow-md text-center">
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-dark uppercase">
                      LUMIÈRE • SELECTED WORK • 2026
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* PART 1 — Redesigned Editorial Category Navigation */}
      <section className="py-8 md:py-12 border-b border-[#E8B4B8]/30 sticky top-16 bg-white/90 backdrop-blur-md z-40 shadow-xs">
        <div className="container mx-auto px-6 max-w-6xl text-center space-y-4">
          
          <span className="text-[11px] font-mono font-bold text-accent uppercase tracking-[0.25em] flex items-center justify-center gap-2">
            <Sparkles size={12} className="text-accent" />
            EXPLORE BY OCCASION
            <Sparkles size={12} className="text-accent" />
          </span>

          <div className="flex items-center justify-center gap-8 md:gap-12 overflow-x-auto no-scrollbar py-2 px-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors duration-300 relative py-1.5 shrink-0 cursor-pointer ${
                    isActive ? "text-dark" : "text-gray-400 hover:text-dark"
                  }`}
                >
                  {cat}
                  {isActive && (
                    <motion.div
                      layoutId="activeGalleryCategory"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-dark rounded-full"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* PART 2 — Redesigned Editorial Portfolio Grid */}
      <section className="py-16 md:py-24 bg-white min-h-[60vh]">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          {filteredImages.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 font-light text-base">
                Portfolio updates in progress... Adding fresh masterpieces shortly.
              </p>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((img) => (
                  <motion.div
                    key={img.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="relative group cursor-pointer bg-[#FFF8F5] border border-[#E8B4B8]/30 rounded-[2px] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500"
                    onClick={() => setSelectedItem(img)}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      {/* Video Badge */}
                      {img.type === "video" && (
                        <div className="absolute top-4 left-4 z-20 bg-dark/90 backdrop-blur-md text-white font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-white/20 shadow-md flex items-center gap-1.5">
                          <Play size={10} fill="white" className="text-white animate-pulse" />
                          <span>VIDEO</span>
                        </div>
                      )}

                      {/* Image / Video Media */}
                      {img.type === "video" ? (
                        <video
                          src={img.src}
                          muted
                          autoPlay
                          loop
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <img
                          src={img.src}
                          alt={img.title || "Lumière Makeup Artistry Look"}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      )}
                      
                      {/* Premium Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                        <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest block mb-1">
                          LUMIÈRE • {img.category}
                        </span>
                        <h3 className="text-xl font-heading text-white mb-1">
                          {img.title}
                        </h3>
                        <p className="text-xs font-light text-gray-300 mb-4 line-clamp-2">
                          {img.subtitle}
                        </p>
                        
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-accent uppercase tracking-widest">
                          <span>VIEW LOOK</span>
                          <ZoomIn size={13} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Refined Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-dark/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            {/* Close Button */}
            <button
              aria-label="Close Lightbox Modal"
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-50 p-2.5 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer"
              onClick={() => setSelectedItem(null)}
            >
              <X size={24} />
            </button>

            {/* Modal Dialog Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-[2px] bg-black/40 border border-white/15">
                {selectedItem.type === "video" ? (
                  <video
                    src={selectedItem.src}
                    controls
                    autoPlay
                    className="max-w-full max-h-[75vh] object-contain shadow-2xl"
                  />
                ) : (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title || "Lumière Portfolio High-Resolution View"}
                    className="max-w-full max-h-[75vh] object-contain shadow-2xl"
                  />
                )}
              </div>

              {/* Modal Caption Info */}
              <div className="w-full text-center pt-4 space-y-1">
                <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest block">
                  {selectedItem.category} ARTISTRY
                </span>
                <h3 className="text-xl sm:text-2xl font-heading text-white">
                  {selectedItem.title}
                </h3>
                <p className="text-xs sm:text-sm font-light text-gray-300 max-w-lg mx-auto">
                  {selectedItem.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
