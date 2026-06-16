"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ArrowLeft, Check, Smile, Award, Heart, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const QUIZ_STEPS = [
  {
    id: "skinType",
    question: "Select your skin type:",
    sub: "This helps us recommend the best preparation formulas and cosmetic bases.",
    options: [
      { value: "Dry", label: "Dry Skin", desc: "Feels tight, needs intense hydration and dewy finishes." },
      { value: "Oily", label: "Oily Skin", desc: "Prone to shine, needs long-lasting velvet matte control." },
      { value: "Combination", label: "Combination Skin", desc: "Shine in T-zone but dry elsewhere, needs balanced HD formulas." },
      { value: "Sensitive", label: "Sensitive Skin", desc: "Prone to redness, needs gentle, hypo-allergenic luxury care." }
    ]
  },
  {
    id: "eventType",
    question: "What type of occasion are you attending?",
    sub: "We tailor the level of detail and duration to match your spotlight.",
    options: [
      { value: "Bridal", label: "Wedding Ceremony", desc: "Full luxury signature bridal packages including lashes, lenses, and draping." },
      { value: "Engagement", label: "Haldi or Engagement", desc: "Elegant, glowing, and camera-ready bridal-sider fusion." },
      { value: "Guest", label: "Sider / Party Guest", desc: "Professional guest glamour, custom hairstyle, and premium lash applications." },
      { value: "Masterclass", label: "Self-Learning Tutorial", desc: "Private masterclass tutorial to learn custom daily-to-glam skin mapping." }
    ]
  },
  {
    id: "attireVibe",
    question: "Describe your attire color and style vibe:",
    sub: "Ensures the shadows, lips, and contours harmonize with your final outfit.",
    options: [
      { value: "Traditional", label: "Traditional & Rich", desc: "Red, maroon, heavy gold embroidery or royal jewelry." },
      { value: "Pastel", label: "Soft Pastel & Modern", desc: "Muted pinks, peach, lavender, ivory, or silver embroidery." },
      { value: "Minimalist", label: "Contemporary & Chic", desc: "Sleek outlines, deep contrasts, or subtle elegance." }
    ]
  },
  {
    id: "finishVibe",
    question: "What is your dream makeup finish?",
    sub: "How you want the skin texture to appear in photos and real life.",
    options: [
      { value: "Dewy", label: "Dewy & Glass-like", desc: "Luminous, highly-moisturized skin with a natural sun-kissed reflection." },
      { value: "Matte", label: "Velvety Matte", desc: "Completely shine-free, ultra-flawless photo finish that holds all day." },
      { value: "HD", label: "High-Definition (HD)", desc: "Balanced base optimized to appear completely poreless under high-res photography." }
    ]
  }
];

const RECOMMENDATION_MAP = {
  Masterclass: {
    service: "Self-Grooming Masterclass",
    price: "₹15,000",
    desc: "A bespoke one-on-one tutorial with Mubashira. Perfect for your sensitive/combination skin. Learn skin prep, layout mapping, and flawless application.",
    badge: "Educational Glamour",
    tips: ["Bring your personal cosmetics box to check product compatibility.", "Ensure your skin is clean and makeup-free upon arrival."]
  },
  Engagement: {
    service: "Haldi / Engagement Bride",
    price: "₹3,000",
    desc: "A stunning, custom glowing makeover designed to lock in a fresh and vibrant look for your haldi/engagement celebration.",
    badge: "Vibrant & Fresh",
    tips: ["A hydrating facial sheet mask the night before is highly recommended.", "Wear a button-down shirt for easy outfit transitions."]
  },
  Guest_Dewy: {
    service: "Siders Makeup & Hairstyle",
    price: "₹1,600",
    desc: "Professional sider package including flawless dewy makeup, eyelashes, lenses, and a premium custom hairstyle to match.",
    badge: "Complete Sider Glamour",
    tips: ["Avoid washing hair on the exact morning of the booking (wash the night before for better hold).", "Includes lashes and lens application."]
  },
  Guest_Matte: {
    service: "Siders Only Makeup",
    price: "₹1,300",
    desc: "Focused makeup-only package featuring lashes, lens fitting, and a long-lasting velvet matte finish that resists heat and oil.",
    badge: "Focus Glamour",
    tips: ["Ensure face is clean. Hydrating creams will be applied on-site.", "No hair styling is included in this package."]
  },
  Guest_Fallback: {
    service: "Siders Hairstyle",
    price: "₹500 - ₹600 starting",
    desc: "A premium hairstyle (braids, curls, or buns) customized to match your attire silhouette.",
    badge: "Hairstyling Only",
    tips: ["Wash and fully blow-dry hair before your slot.", "Bring any hair jewelry or extensions you wish to place."]
  },
  Bridal_Traditional: {
    service: "Pakistani Bridal Makeover",
    price: "₹5,000",
    desc: "Our royal signature bridal package featuring heavy draping, lenses, premium lashes, and traditional rich contouring to harmonize with heavy bridal jewelry.",
    badge: "Royal Traditional Bride",
    tips: ["Draping, lenses, and lashes are included. Hair extensions not included.", "Skin prep checklist should be strictly followed for 30 days."]
  },
  Bridal_Royal: {
    service: "Royal Bridal Makeover",
    price: "₹5,000",
    desc: "A premium bridal styling crafted for the ultimate royal glow, including custom hairstyle, heavy outfit draping, lashes, and lens setup.",
    badge: "Royal Luxury Bride",
    tips: ["Requires a 2.5-hour session. Please schedule your time slot accordingly.", "Includes full outfit styling and draping."]
  },
  Bridal_HD: {
    service: "HD Bridal Makeover",
    price: "₹5,000",
    desc: "A flawless, poreless high-definition bridal package designed specifically for modern pastel outfits and high-resolution camera lenses.",
    badge: "Modern HD Bride",
    tips: ["Optimized for photography flash. Zero camera flashback guarantee.", "Avoid untested cosmetic products for 14 days before the wedding."]
  }
};

export default function SignatureQuiz() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    skinType: "",
    eventType: "",
    attireVibe: "",
    finishVibe: ""
  });
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState(null);

  const handleSelect = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (stepIndex < QUIZ_STEPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      calculateResult();
    }
  };

  const prevStep = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const calculateResult = () => {
    const { eventType, attireVibe, finishVibe } = answers;
    let matchKey = "";

    if (eventType === "Masterclass") {
      matchKey = "Masterclass";
    } else if (eventType === "Engagement") {
      matchKey = "Engagement";
    } else if (eventType === "Guest") {
      if (finishVibe === "Dewy") {
        matchKey = "Guest_Dewy";
      } else if (finishVibe === "Matte") {
        matchKey = "Guest_Matte";
      } else {
        matchKey = "Guest_Fallback";
      }
    } else {
      // Bridal
      if (attireVibe === "Traditional") {
        matchKey = Math.random() > 0.5 ? "Bridal_Traditional" : "Bridal_Royal";
      } else {
        matchKey = "Bridal_HD";
      }
    }

    setResult(RECOMMENDATION_MAP[matchKey] || RECOMMENDATION_MAP.Bridal_HD);
    setIsCompleted(true);
  };

  const resetQuiz = () => {
    setStepIndex(0);
    setAnswers({
      skinType: "",
      eventType: "",
      attireVibe: "",
      finishVibe: ""
    });
    setIsCompleted(false);
    setResult(null);
  };

  const currentStep = QUIZ_STEPS[stepIndex];
  const selectedValue = answers[currentStep.id];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white border border-[#E8B4B8]/30 rounded-3xl overflow-hidden shadow-xl gsap-reveal">
      <div className="bg-gradient-to-r from-[#FAF1ED] to-white px-6 py-8 md:p-10 border-b border-[#E8B4B8]/20 flex justify-between items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-accent text-[10px] font-semibold uppercase tracking-widest mb-1.5">
            <Sparkles size={12} /> Style Consultation
          </span>
          <h3 className="text-xl md:text-2xl font-heading text-dark">Find Your Signature Makeover</h3>
        </div>
        {!isCompleted && (
          <div className="text-right font-mono text-xs text-gray-400">
            Step {stepIndex + 1} of {QUIZ_STEPS.length}
          </div>
        )}
      </div>

      <div className="p-6 md:p-10 min-h-[360px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h4 className="text-lg md:text-xl font-heading text-dark mb-1">{currentStep.question}</h4>
                <p className="text-xs text-gray-500 font-light">{currentStep.sub}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentStep.options.map((opt) => {
                  const isSelected = selectedValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleSelect(currentStep.id, opt.value)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-300 group flex items-start gap-4 cursor-pointer relative overflow-hidden ${
                        isSelected
                          ? "bg-[#FFF8F5] border-accent shadow-md text-dark"
                          : "bg-white hover:bg-[#FAF1ED]/10 border-gray-150 hover:border-accent/30 text-gray-700"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected ? "bg-accent border-accent text-white" : "border-gray-300 group-hover:border-accent"
                      }`}>
                        {isSelected && <Check size={10} strokeWidth={3} />}
                      </div>
                      <div className="space-y-1">
                        <p className={`text-sm font-semibold transition-colors ${isSelected ? "text-accent" : "text-dark"}`}>{opt.label}</p>
                        <p className="text-xs text-gray-500 leading-relaxed font-light">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-2 border border-green-200">
                  <Heart size={20} className="fill-green-100" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-[#E8B4B8]/15 px-3 py-1 rounded-full">
                  {result.badge}
                </span>
                <h4 className="text-2xl md:text-3xl font-heading text-dark mt-1">Recommended: {result.service}</h4>
                <p className="text-gray-550 font-light text-sm leading-relaxed">{result.desc}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch max-w-3xl mx-auto">
                {/* Left Card: Price & CTA */}
                <div className="md:col-span-5 bg-[#FFF8F5]/80 p-6 rounded-2xl border border-[#E8B4B8]/30 flex flex-col justify-between text-center space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500">Service Fee</span>
                    <p className="text-4xl font-heading text-dark">{result.price}</p>
                    <p className="text-[10px] text-gray-400 font-light">* Lenses, lashes included where applicable</p>
                  </div>
                  <Link
                    href={`/book?service=${encodeURIComponent(result.service)}`}
                    className="w-full bg-dark hover:bg-accent text-white py-3.5 px-6 rounded-full text-xs font-bold tracking-widest uppercase transition-colors duration-300 shadow-md flex items-center justify-center gap-1.5"
                  >
                    Book This Look <Sparkles size={14} />
                  </Link>
                </div>

                {/* Right Card: Professional Tips */}
                <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-gray-150 flex flex-col justify-center space-y-4">
                  <h5 className="text-xs uppercase tracking-wider font-semibold text-dark flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-accent" /> Mubashira's Prep Tips for You:
                  </h5>
                  <ul className="space-y-3">
                    {result.tips.map((tip, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs text-gray-600 font-light leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation Buttons */}
        <div className="flex justify-between items-center pt-8 mt-6 border-t border-gray-100">
          {!isCompleted ? (
            <>
              <button
                onClick={prevStep}
                disabled={stepIndex === 0}
                className="px-5 py-2.5 border border-gray-200 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed rounded-full text-xs font-bold uppercase tracking-wider text-gray-550 flex items-center gap-1.5 transition-all"
              >
                <ArrowLeft size={12} /> Back
              </button>
              <button
                onClick={nextStep}
                disabled={!selectedValue}
                className="px-6 py-2.5 bg-dark hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all shadow-sm"
              >
                {stepIndex === QUIZ_STEPS.length - 1 ? "Get Match" : "Next"} <ArrowRight size={12} />
              </button>
            </>
          ) : (
            <button
              onClick={resetQuiz}
              className="px-6 py-2.5 border border-[#E8B4B8]/30 hover:border-[#E8B4B8]/60 text-[#A66D71] font-bold text-xs uppercase tracking-wider rounded-full mx-auto hover:bg-[#FAF1ED]/10 transition-all cursor-pointer"
            >
              Take Quiz Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
