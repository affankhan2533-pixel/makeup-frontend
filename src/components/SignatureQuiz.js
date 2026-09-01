"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ArrowLeft, Check, Clock, RotateCcw } from "lucide-react";
import Link from "next/link";

const CONSULTATION_SERVICES = [
  {
    id: "pakistani-bridal",
    title: "Pakistani Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    category: "BRIDAL ARTISTRY",
    desc: "A signature heavy contour, dramatic cut-crease, and traditional elegance. Includes makeup, hairstyle, and draping with lens and lashes."
  },
  {
    id: "royal-bridal",
    title: "Royal Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    category: "BRIDAL ARTISTRY",
    desc: "A timeless, regal bridal look focusing on majestic features and high-glamour aesthetics. Includes makeup, hairstyle, and draping with lens and lashes."
  },
  {
    id: "hd-bridal",
    title: "HD Bridal Makeover",
    price: "₹5,000",
    duration: "150 mins",
    category: "BRIDAL ARTISTRY",
    desc: "Camera-ready, high-definition makeup designed to look flawless under studio lighting and 4K photography. Includes makeup, hairstyle, and draping with lens and lashes."
  },
  {
    id: "haldi-engagement",
    title: "Haldi / Engagement Bride",
    price: "₹3,000",
    duration: "120 mins",
    category: "EVENTS & PARTY",
    desc: "Immaculate bridal makeover designed specifically for your Haldi or Engagement ceremony. Includes makeup, hairstyle, and draping with lens and lashes."
  },
  {
    id: "siders-makeup-hair",
    title: "Siders Makeup & Hairstyle",
    price: "₹1,600",
    duration: "90 mins",
    category: "SISTERS & BRIDAL PARTY",
    desc: "Siders makeover package including makeup and hairstyle with lashes and lens only."
  },
  {
    id: "masterclass",
    title: "Self-Grooming Masterclass",
    price: "₹15,000",
    duration: "180 mins",
    category: "SIGNATURE MAKEUP",
    desc: "A bespoke one-on-one tutorial with Mubashira. Learn face shape mapping, custom product matching, skin prep, and professional everyday-to-glam application."
  }
];

const OCCASIONS = [
  {
    id: "BRIDAL",
    title: "Bridal",
    sub: "Once-in-a-lifetime wedding ceremony & reception."
  },
  {
    id: "ENGAGEMENT",
    title: "Engagement & Pre-Wedding",
    sub: "Haldi, Sangeet, Engagement, or Roka celebration."
  },
  {
    id: "PARTY",
    title: "Sisters & Bridal Party",
    sub: "Bridesmaids, family members, and special guests."
  },
  {
    id: "MASTERCLASS",
    title: "Self-Grooming Tutorial",
    sub: "Private masterclass to master daily-to-glam makeup."
  }
];

const STYLES = [
  {
    id: "SOFT_NATURAL",
    title: "SOFT & NATURAL",
    sub: "Fresh, luminous, and effortless skin with soft definition."
  },
  {
    id: "GLAMOROUS",
    title: "GLAMOROUS & DEFINED",
    sub: "High-definition contouring, radiant glow, and expressive eyes."
  },
  {
    id: "ELEGANT_TIMELESS",
    title: "ELEGANT & TIMELESS",
    sub: "Classic regal finish with balanced features and majestic aesthetics."
  },
  {
    id: "BOLD_STATEMENT",
    title: "BOLD & STATEMENT",
    sub: "Heavy cut-crease, traditional rich contour, and dramatic elegance."
  }
];

export default function SignatureQuiz({ onSelectExperience }) {
  const [step, setStep] = useState(1);
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");

  const handleOccasionSelect = (id) => {
    setSelectedOccasion(id);
  };

  const handleStyleSelect = (id) => {
    setSelectedStyle(id);
  };

  const calculateMatch = () => {
    if (selectedOccasion === "MASTERCLASS") {
      return CONSULTATION_SERVICES.find((s) => s.id === "masterclass");
    }
    if (selectedOccasion === "ENGAGEMENT") {
      return CONSULTATION_SERVICES.find((s) => s.id === "haldi-engagement");
    }
    if (selectedOccasion === "PARTY") {
      return CONSULTATION_SERVICES.find((s) => s.id === "siders-makeup-hair");
    }
    // Bridal matches based on style preference
    if (selectedStyle === "BOLD_STATEMENT") {
      return CONSULTATION_SERVICES.find((s) => s.id === "pakistani-bridal");
    }
    if (selectedStyle === "ELEGANT_TIMELESS") {
      return CONSULTATION_SERVICES.find((s) => s.id === "royal-bridal");
    }
    return CONSULTATION_SERVICES.find((s) => s.id === "hd-bridal");
  };

  const matchedService = calculateMatch();
  
  // Secondary alternative recommendation
  const secondaryService = CONSULTATION_SERVICES.find(
    (s) => s.id !== matchedService.id && s.category === matchedService.category
  ) || CONSULTATION_SERVICES.find((s) => s.id !== matchedService.id);

  const resetConsultation = () => {
    setStep(1);
    setSelectedOccasion("");
    setSelectedStyle("");
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#FFF8F5]/90 border border-[#E8B4B8]/40 rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl relative overflow-hidden">
      
      {/* Progress Indicators */}
      <div className="border-b border-[#E8B4B8]/30 pb-6 mb-8">
        <div className="grid grid-cols-3 gap-2 text-center max-w-2xl mx-auto">
          {[
            { num: "01", label: "YOUR OCCASION", stepNum: 1 },
            { num: "02", label: "YOUR STYLE", stepNum: 2 },
            { num: "03", label: "YOUR RESULT", stepNum: 3 }
          ].map((item) => {
            const isActive = step === item.stepNum;
            const isPassed = step > item.stepNum;
            return (
              <div key={item.num} className="space-y-1.5">
                <span className={`text-[10px] sm:text-xs font-mono font-bold tracking-widest block transition-colors ${
                  isActive ? "text-accent" : isPassed ? "text-dark" : "text-gray-400"
                }`}>
                  {item.num} — {item.label}
                </span>
                <div className={`h-[2px] w-full rounded-full transition-all duration-500 ${
                  isActive ? "bg-accent" : isPassed ? "bg-dark/40" : "bg-gray-200"
                }`} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Consultation Content */}
      <div className="min-h-[340px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-center">
                <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase block mb-1">
                  STEP 01 OF 03
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading text-dark">
                  What are you getting ready for?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {OCCASIONS.map((occ) => {
                  const isSelected = selectedOccasion === occ.id;
                  return (
                    <div
                      key={occ.id}
                      onClick={() => handleOccasionSelect(occ.id)}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 text-left ${
                        isSelected
                          ? "bg-white border-2 border-accent shadow-md ring-2 ring-accent/15"
                          : "bg-white/90 border-[#E8B4B8]/30 hover:border-accent/50 hover:bg-white"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected ? "bg-accent border-accent text-white" : "border-gray-300"
                      }`}>
                        {isSelected && <Check size={11} strokeWidth={3} />}
                      </div>

                      <div>
                        <h4 className={`text-base font-semibold transition-colors ${isSelected ? "text-accent" : "text-dark"}`}>
                          {occ.title}
                        </h4>
                        <p className="text-xs text-gray-500 font-light leading-relaxed mt-1">
                          {occ.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-center">
                <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#A66D71] uppercase block mb-1">
                  STEP 02 OF 03
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading text-dark">
                  How would you like your makeup to feel?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STYLES.map((st) => {
                  const isSelected = selectedStyle === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => handleStyleSelect(st.id)}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 text-left ${
                        isSelected
                          ? "bg-white border-2 border-accent shadow-md ring-2 ring-accent/15"
                          : "bg-white/90 border-[#E8B4B8]/30 hover:border-accent/50 hover:bg-white"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected ? "bg-accent border-accent text-white" : "border-gray-300"
                      }`}>
                        {isSelected && <Check size={11} strokeWidth={3} />}
                      </div>

                      <div>
                        <h4 className={`text-xs font-mono font-bold tracking-wider uppercase transition-colors ${isSelected ? "text-accent" : "text-dark"}`}>
                          {st.title}
                        </h4>
                        <p className="text-xs text-gray-500 font-light leading-relaxed mt-1">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 3 && matchedService && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 text-center"
            >
              <div>
                <span className="text-accent sub-tracking text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
                  <Sparkles size={12} className="text-accent" />
                  YOUR LUMIÈRE MATCH
                  <Sparkles size={12} className="text-accent" />
                </span>

                <h3 className="text-3xl sm:text-4xl md:text-5xl editorial-text text-dark font-heading leading-tight mb-2">
                  {matchedService.title}
                </h3>

                <p className="text-sm md:text-base font-light text-gray-600 max-w-xl mx-auto leading-relaxed mt-2">
                  Based on your selections for <span className="font-normal text-dark">{OCCASIONS.find(o=>o.id===selectedOccasion)?.title}</span> with a <span className="font-normal text-dark">{STYLES.find(s=>s.id===selectedStyle)?.title}</span> aesthetic, this experience delivers the perfect balance for your spotlight.
                </p>
              </div>

              {/* Verified Recommendation Card */}
              <div className="bg-white border border-[#E8B4B8]/40 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-left shadow-lg space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100">
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block">
                      RECOMMENDED SERVICE
                    </span>
                    <span className="text-xl font-mono font-medium text-accent">
                      {matchedService.price}
                    </span>
                  </div>

                  <span className="text-xs font-mono text-gray-600 flex items-center gap-1.5 uppercase bg-secondary px-3 py-1.5 rounded-full border border-[#E8B4B8]/30">
                    <Clock size={13} className="text-accent" />
                    {matchedService.duration}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-light text-gray-600 leading-relaxed">
                  {matchedService.desc}
                </p>

                {/* CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                  {onSelectExperience ? (
                    <button
                      onClick={() => onSelectExperience(matchedService.id)}
                      className="group relative inline-flex items-center justify-center px-8 py-4 bg-dark text-white sub-tracking text-xs font-bold uppercase tracking-widest overflow-hidden magnetic-btn w-full sm:w-auto shadow-md cursor-pointer"
                    >
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                        VIEW THIS EXPERIENCE →
                      </span>
                      <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                    </button>
                  ) : (
                    <Link
                      href={`/book?service=${encodeURIComponent(matchedService.title)}`}
                      className="group relative inline-flex items-center justify-center px-8 py-4 bg-dark text-white sub-tracking text-xs font-bold uppercase tracking-widest overflow-hidden magnetic-btn w-full sm:w-auto shadow-md"
                    >
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                        BOOK THIS EXPERIENCE
                      </span>
                      <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                    </Link>
                  )}

                  <button
                    onClick={resetConsultation}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-dark/30 text-dark text-xs font-semibold uppercase tracking-widest hover:bg-dark hover:text-white transition-all duration-300 w-full sm:w-auto cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    START AGAIN
                  </button>
                </div>
              </div>

              {/* Optional Secondary Match */}
              {secondaryService && (
                <div className="pt-4 max-w-xl mx-auto">
                  <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest block mb-2">
                    YOU MAY ALSO LIKE
                  </span>
                  <div
                    onClick={() => onSelectExperience ? onSelectExperience(secondaryService.id) : null}
                    className="inline-flex items-center justify-between gap-4 bg-white/80 border border-[#E8B4B8]/30 px-5 py-3 rounded-full text-xs cursor-pointer hover:border-accent transition-colors"
                  >
                    <span className="font-medium text-dark">{secondaryService.title}</span>
                    <span className="font-mono text-accent">{secondaryService.price}</span>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step Navigation Controls */}
        {step < 3 && (
          <div className="flex items-center justify-between pt-8 mt-6 border-t border-[#E8B4B8]/30">
            <button
              onClick={() => setStep((prev) => Math.max(1, prev - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-dark/20 text-dark text-xs font-bold uppercase tracking-wider rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:bg-dark hover:text-white transition-all cursor-pointer"
            >
              <ArrowLeft size={13} /> BACK
            </button>

            <button
              onClick={() => setStep((prev) => Math.min(3, prev + 1))}
              disabled={(step === 1 && !selectedOccasion) || (step === 2 && !selectedStyle)}
              className="inline-flex items-center gap-2 px-7 py-3 bg-dark text-white text-xs font-bold uppercase tracking-widest rounded-full disabled:opacity-40 disabled:cursor-not-allowed hover:bg-accent transition-all cursor-pointer shadow-md"
            >
              CONTINUE <ArrowRight size={13} />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
