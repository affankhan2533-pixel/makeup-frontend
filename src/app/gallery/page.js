"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Play } from "lucide-react";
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
      {/* Header */}
      <section className="bg-secondary py-20 text-center">
        <div className="container mx-auto px-6">
          <span className="gallery-header-item text-accent sub-tracking text-xs font-bold uppercase tracking-widest block mb-3">Portfolio</span>
          <h1 className="gallery-header-item text-5xl md:text-7xl editorial-text text-dark mb-6">Our Masterpieces</h1>
          <p className="gallery-header-item text-gray-500 max-w-2xl mx-auto font-light text-lg leading-relaxed">
            Explore a curated collection of high-end bridal couture, runway editorial designs, and stunning client transformations.
          </p>
        </div>
      </section>

      {/* Filter Options */}
      <section className="py-10 border-b border-secondary/40 sticky top-16 bg-background/80 backdrop-blur-md z-40">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn magnetic-btn px-6 py-3 uppercase tracking-widest text-xs font-semibold transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-dark text-white border-dark"
                  : "bg-transparent text-gray-500 hover:text-dark border-gray-200 hover:border-gray-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          {filteredImages.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 font-light text-lg">
                Portfolio updates in progress... Adding fresh masterpieces shortly.
              </p>
            </div>
          ) : (
            <motion.div 
              layout
              className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
            >
            <AnimatePresence>
              {filteredImages.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative group overflow-hidden break-inside-avoid cursor-pointer bg-secondary rounded-sm shadow-md hover:shadow-xl transition-all duration-500 border border-secondary/20"
                  onClick={() => setSelectedItem(img)}
                >
                  <div className="relative overflow-hidden w-full h-full">
                    {img.type === "video" && (
                      <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-dark/70 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-1.5 text-white text-[10px] uppercase tracking-widest font-semibold">
                        <Play size={10} fill="white" className="text-white animate-pulse" />
                        <span>Video</span>
                      </div>
                    )}
                    {img.type === "video" ? (
                      <video
                        src={img.src}
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={img.src}
                        alt={img.title}
                        className="w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                    
                    {/* Premium Editorial Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <span className="inline-block px-3 py-1 bg-accent/90 text-white text-[10px] uppercase tracking-widest font-semibold mb-3 rounded-full">
                          {img.category}
                        </span>
                        <h3 className="text-xl font-heading text-white font-medium mb-1">
                          {img.title}
                        </h3>
                        <p className="text-gray-300 font-light text-xs tracking-wider">
                          {img.subtitle}
                        </p>
                      </div>
                      
                      <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 delay-75">
                        {img.type === "video" ? <Play size={18} fill="white" /> : <ZoomIn size={18} />}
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

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-dark/95 flex items-center justify-center p-4 md:p-12 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-50 p-2 bg-white/5 rounded-full hover:bg-white/10"
              onClick={() => setSelectedItem(null)}
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === "video" ? (
                <video
                  src={selectedItem.src}
                  controls
                  autoPlay
                  className="max-w-full max-h-[85vh] object-contain shadow-2xl rounded-sm border border-white/10"
                />
              ) : (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title || "Selected full screen view"}
                  className="max-w-full max-h-[85vh] object-contain shadow-2xl rounded-sm border border-white/10"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
