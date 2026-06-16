"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// GSAP equivalents for animation variants
const gsapVariants = {
  fadeUp: {
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0 },
  },
  fadeDown: {
    from: { opacity: 0, y: -30 },
    to: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    from: { opacity: 0, x: -40 },
    to: { opacity: 1, x: 0 },
  },
  fadeRight: {
    from: { opacity: 0, x: 40 },
    to: { opacity: 1, x: 0 },
  },
  scaleUp: {
    from: { opacity: 0, scale: 0.88 },
    to: { opacity: 1, scale: 1 },
  },
  scaleIn: {
    from: { opacity: 0, scale: 1.08 },
    to: { opacity: 1, scale: 1 },
  },
  rotateIn: {
    from: { opacity: 0, rotate: -4, scale: 0.96 },
    to: { opacity: 1, rotate: 0, scale: 1 },
  },
  blurIn: {
    from: { opacity: 0, filter: "blur(10px)", y: 15 },
    to: { opacity: 1, filter: "blur(0px)", y: 0 },
  },
  flipUp: {
    from: { opacity: 0, rotateX: 25, y: 30 },
    to: { opacity: 1, rotateX: 0, y: 0 },
  },
};

export default function ScrollReveal({
  children,
  variant = "fadeUp",
  delay = 0,
  duration = 0.8,
  className = "",
  threshold = 0.1,
  once = true,
}) {
  const elementRef = useRef(null);

  useGSAP(() => {
    // Register ScrollTrigger client-side
    gsap.registerPlugin(ScrollTrigger);

    const animationConfig = gsapVariants[variant] || gsapVariants.fadeUp;

    // Safeguard: support both millisecond inputs (e.g. 150) and second inputs (e.g. 0.15)
    const activeDelay = delay > 5 ? delay / 1000 : delay;

    // Set initial layout state
    gsap.set(elementRef.current, animationConfig.from);

    // Apply the ScrollTrigger tween
    const anim = gsap.to(elementRef.current, {
      ...animationConfig.to,
      duration,
      delay: activeDelay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: elementRef.current,
        start: `top bottom-=${threshold * 100}%`,
        toggleActions: once ? "play none none none" : "play none none reverse",
      },
    });

    return () => {
      anim.scrollTrigger?.kill(true);
      anim.kill();
    };
  }, { scope: elementRef });

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}

export function StaggerReveal({
  children,
  staggerDelay = 0.12,
  variant = "fadeUp",
  className = "",
  once = true,
}) {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Register ScrollTrigger client-side
    gsap.registerPlugin(ScrollTrigger);

    const animationConfig = gsapVariants[variant] || gsapVariants.fadeUp;
    const childrenElements = containerRef.current.children;

    if (childrenElements.length > 0) {
      // Safeguard: support both millisecond inputs and second inputs
      const activeStagger = staggerDelay > 5 ? staggerDelay / 1000 : staggerDelay;

      // Set initial styles for all direct children
      Array.from(childrenElements).forEach((child) => {
        gsap.set(child, animationConfig.from);
      });

      // Animate with GSAP stagger
      const anim = gsap.to(childrenElements, {
        ...animationConfig.to,
        duration: 0.8,
        stagger: activeStagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      });

      return () => {
        anim.scrollTrigger?.kill(true);
        anim.kill();
      };
    }
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
