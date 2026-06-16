import { useState, useRef } from "react";
import { Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleSliderChange = (e) => {
    setSliderPos(Number(e.target.value));
  };

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle introductory peek to demonstrate interactivity when scrolled into view
    const obj = { pos: 50 };
    gsap.to(obj, {
      pos: 65,
      duration: 1,
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1,
      delay: 0.3,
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
    <div ref={containerRef} className="w-full max-w-[340px] sm:max-w-[360px] mx-auto px-4 py-6 before-after-trigger">
      <div className="text-center mb-8">
        <span className="text-accent sub-tracking text-xs font-bold uppercase mb-2 flex items-center justify-center gap-1.5">
          <Sparkles size={12} /> The Transformation <Sparkles size={12} />
        </span>
        <h3 className="text-3xl md:text-4xl font-heading text-dark">Lumière Artistry Show</h3>
        <p className="text-gray-500 font-light text-xs max-w-md mx-auto mt-2 px-2">
          Drag the slider to see the transition from natural skin prep to custom luxury bridal makeup.
        </p>
      </div>

      <div 
        className="relative w-full rounded-3xl overflow-hidden border border-accent/20 shadow-2xl select-none bg-secondary"
        style={{ aspectRatio: "764/1150" }}
      >
        
        {/* BEFORE IMAGE (Bottom Layer) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/images/drag.image.jpeg"
            alt="Before Makeup - Natural Prep"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute top-4 left-4 bg-dark/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            Natural Prep
          </div>
        </div>

        {/* AFTER IMAGE (Top Layer, Clipped) */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`
          }}
        >
          <img
            src="/images/drag.image,jpeg2.jpeg"
            alt="After Makeup - Lumière Glow"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute top-4 right-4 bg-accent/90 text-dark px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Lumière Glow
          </div>
        </div>

        {/* Slider Divider Line & Gold Handle Button */}
        <div 
          className="absolute top-0 bottom-0 w-[2px] bg-accent z-20 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark border border-accent shadow-xl flex items-center justify-center text-accent z-30">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse absolute">
              <path d="M5 12h14m-7 7 7-7-7-7" />
            </svg>
          </div>
        </div>

        {/* Range Input Control Overlay */}
        <input 
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={handleSliderChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          aria-label="Drag to view before and after makeup look"
        />
      </div>
    </div>
  );
}
