"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import ScrollReveal from "@/components/ScrollReveal";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    service: "",
    timeSlot: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState("");
  const containerRef = useRef(null);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setMinDate(`${year}-${month}-${day}`);
  }, []);

  useGSAP(() => {
    // Header load stagger
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".contact-header-item",
      { y: 30, opacity: 0 },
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          eventDate: "",
          service: "",
          timeSlot: "",
          message: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong while sending your inquiry.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      setErrorMessage("Unable to connect to the server. Please check your connection and try again.");
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-dark overflow-x-hidden">
      {/* Editorial Luxury Header */}
      <section className="bg-dark text-white py-32 text-center pt-[140px] relative overflow-hidden">
        {/* Rose & Gold Ambient Light Glows */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[70%] rounded-full bg-primary blur-[120px]" />
          <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[60%] rounded-full bg-accent blur-[120px]" />
        </div>
        
        {/* Sparkles background pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <span className="contact-header-item inline-block text-accent text-xs font-bold uppercase mb-4 tracking-[0.25em]">
            Bespoke Beauty Experiences
          </span>
          
          <h1 className="contact-header-item text-4xl md:text-7xl font-heading mb-6 tracking-wide">
            Connect with Mubashira
          </h1>

          <p className="contact-header-item text-white/70 max-w-2xl mx-auto font-light text-base md:text-lg leading-relaxed mb-4">
            Whether scheduling a signature bridal makeover, checking travel rates for destinations, or planning a self-grooming masterclass, we co-create perfection.
          </p>
        </div>
      </section>

      {/* Contact Cards Grid Section */}
      <section className="py-20 -mt-12 relative z-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Studio Card */}
            <ScrollReveal variant="fadeUp" threshold={0.05} delay={0.1}>
              <div className="bg-white/80 border border-accent/10 backdrop-blur-md p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center group h-full justify-between">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-secondary/70 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-inner">
                    <MapPin size={24} />
                  </div>
                  <h3 className="font-heading text-xl text-dark mb-3 tracking-wide">The Studio</h3>
                  <p className="text-gray-600 font-light text-sm leading-relaxed max-w-[240px]">
                    2nd floor B/2 Indira darshan, PMGP Colony, Sion, Dharavi, Mumbai
                  </p>
                </div>
                
                <a 
                  href="https://maps.google.com/?q=2nd+floor+B/2+Indira+Darshan+PMGP+Colony+Sion+Dharavi+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent font-semibold hover:text-dark hover:gap-3 transition-all"
                >
                  Locate on Map <ArrowRight size={12} />
                </a>
              </div>
            </ScrollReveal>

            {/* Talk & Chat Card */}
            <ScrollReveal variant="fadeUp" threshold={0.05} delay={0.2}>
              <div className="bg-white/80 border border-accent/10 backdrop-blur-md p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center group h-full justify-between">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-secondary/70 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-inner">
                    <Phone size={22} />
                  </div>
                  <h3 className="font-heading text-xl text-dark mb-3 tracking-wide">Talk & Chat</h3>
                  <p className="text-gray-600 font-light text-sm mb-1">
                    Call or text directly for queries:
                  </p>
                  <a href="tel:+919137442271" className="text-dark font-medium hover:text-accent transition-colors text-sm">
                    +91 91374 42271
                  </a>
                </div>
                
                <a 
                  href="https://wa.me/919137442271" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#20ba5a] transition-all hover:shadow-md"
                >
                  <FaWhatsapp size={14} /> WhatsApp Me
                </a>
              </div>
            </ScrollReveal>

            {/* Email & Hours Card */}
            <ScrollReveal variant="fadeUp" threshold={0.05} delay={0.3}>
              <div className="bg-white/80 border border-accent/10 backdrop-blur-md p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center group h-full justify-between">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-secondary/70 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-inner">
                    <Mail size={22} />
                  </div>
                  <h3 className="font-heading text-xl text-dark mb-3 tracking-wide">Write to Me</h3>
                  <a href="mailto:mubbu0813@gmail.com" className="text-gray-600 font-light text-sm hover:text-accent transition-colors block mb-3">
                    mubbu0813@gmail.com
                  </a>
                  <div className="flex items-center gap-1 text-gray-500 font-light text-xs">
                    <Clock size={12} className="text-accent" />
                    <span>Mon - Sun: 9:00 AM - 8:00 PM</span>
                  </div>
                </div>
                
                <a 
                  href="https://www.instagram.com/glamby_arkiz.__00/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent font-semibold hover:text-dark hover:gap-3 transition-all"
                >
                  <FaInstagram size={13} className="inline" /> Follow Instagram <ArrowRight size={12} />
                </a>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Premium Form Section */}
      <section className="py-12 relative">
        {/* Soft Background Sparkle Icons */}
        <div className="absolute top-[20%] left-[8%] opacity-15 pointer-events-none text-accent">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2L14.3,9.7L22,12L14.3,14.3L12,22L9.7,14.3L2,12L9.7,9.7L12,2Z" />
          </svg>
        </div>
        <div className="absolute bottom-[20%] right-[8%] opacity-15 pointer-events-none text-accent">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2L14.3,9.7L22,12L14.3,14.3L12,22L9.7,14.3L2,12L9.7,9.7L12,2Z" />
          </svg>
        </div>

        <div className="container mx-auto px-6 max-w-4xl">
          <ScrollReveal variant="fadeUp" threshold={0.05}>
            <div className="bg-white rounded-3xl border border-accent/15 shadow-2xl p-8 md:p-16 relative overflow-hidden">
              
              {/* Card top border pattern */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />
              
              <AnimatePresence mode="wait">
                {status !== "success" ? (
                  <motion.div
                    key="form-container"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-heading text-dark mb-3">Send an Inquiry</h2>
                      <p className="text-gray-500 font-light max-w-xl mx-auto text-sm md:text-base">
                        Please complete the details below, and Mubashira will review and contact you personally within 24 hours.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      {status === "error" && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 text-sm"
                        >
                          <AlertCircle className="shrink-0 text-red-500" size={18} />
                          <span>{errorMessage}</span>
                        </motion.div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Full Name *</label>
                          <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark placeholder:text-gray-400 focus:outline-none transition-all"
                            placeholder="Enter your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Email Address *</label>
                          <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark placeholder:text-gray-400 focus:outline-none transition-all"
                            placeholder="name@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Phone Number</label>
                          <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark placeholder:text-gray-400 focus:outline-none transition-all"
                            placeholder="+91 XXXXX XXXXX"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Event Date</label>
                          <input 
                            type="date" 
                            name="eventDate"
                            min={minDate}
                            value={formData.eventDate}
                            onChange={handleChange}
                            className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all text-gray-700"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Service Required</label>
                          <select 
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all text-gray-700 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23D4A373%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1.25rem_center] bg-no-repeat"
                          >
                            <option value="">Select a service...</option>
                            <option value="Bridal">Bridal Makeup</option>
                            <option value="Party">Party Makeup</option>
                            <option value="Fashion">Fashion / Photoshoot</option>
                            <option value="Other">Other Bespoke Needs</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Preferred Time Slot</label>
                          <select 
                            name="timeSlot"
                            value={formData.timeSlot}
                            onChange={handleChange}
                            className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all text-gray-700 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23D4A373%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1.25rem_center] bg-no-repeat"
                          >
                            <option value="">Select a time...</option>
                            <option value="09:00 AM">09:00 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="01:00 PM">01:00 PM</option>
                            <option value="03:00 PM">03:00 PM</option>
                            <option value="05:00 PM">05:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Your Message *</label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows="5"
                          required
                          className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark placeholder:text-gray-400 focus:outline-none transition-all resize-none"
                          placeholder="Please describe your requirements, event location, and timing details..."
                        />
                      </div>

                      <div className="pt-4 flex justify-center">
                        <button 
                          type="submit"
                          disabled={status === "submitting"}
                          className="magnetic-btn bg-dark text-white px-10 py-4.5 rounded-full uppercase tracking-[0.2em] text-xs font-bold hover:bg-accent transition-all duration-300 flex items-center justify-center gap-3 shadow-md hover:shadow-accent/20 hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed group"
                        >
                          {status === "submitting" ? (
                            <>
                              Sending Inquiry
                              <svg className="animate-spin h-4.5 w-4.5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                            </>
                          ) : (
                            <>
                              Submit Inquiry 
                              <Send className="group-hover:translate-x-1.5 transition-transform" size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="text-center py-12 px-4 flex flex-col items-center justify-center"
                  >
                    <div className="w-20 h-20 bg-secondary border border-accent/20 rounded-full flex items-center justify-center text-accent mb-8 shadow-inner relative">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.1 }}
                        transition={{ delay: 0.15, type: "spring" }}
                        className="text-accent"
                      >
                        <CheckCircle2 size={48} strokeWidth={1.5} />
                      </motion.div>
                      {/* Rotating ring effect */}
                      <div className="absolute inset-0 rounded-full border border-accent/40 border-dashed animate-spin [animation-duration:15s]" />
                    </div>

                    <h2 className="text-3xl font-heading text-dark mb-4">Inquiry Received</h2>
                    <p className="text-gray-600 font-light max-w-lg mx-auto text-base leading-relaxed mb-8">
                      Thank you for choosing Lumière Beauty. Your details have been sent successfully. 
                      Mubashira will review your request and get back to you personally within 24 hours.
                    </p>

                    <button
                      onClick={() => setStatus("idle")}
                      className="px-8 py-3 rounded-full border border-accent text-accent hover:bg-accent hover:text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-lg shadow-sm"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Styled Google Maps Section */}
      <section className="py-20 bg-[#FFF8F5]/40 border-t border-accent/10 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading text-dark mb-2">Visit the Studio</h2>
            <p className="text-gray-500 font-light text-sm uppercase tracking-widest">Sion Dharavi, Mumbai</p>
          </div>
          
          <ScrollReveal variant="fadeUp" threshold={0.05}>
            {/* Elegant double-frame map container */}
            <div className="bg-white p-3 rounded-[32px] border border-accent/20 shadow-2xl">
              <div className="w-full h-[450px] overflow-hidden rounded-[22px] relative shadow-inner bg-gray-100">
                <iframe
                  title="Mubashira's Studio Location Map"
                  src="https://maps.google.com/maps?q=Indira%20Darshan,%20PMGP%20Colony,%20Sion,%20Dharavi,%20Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Floating WhatsApp Button with Luxury Pulses */}
      <div className="fixed bottom-8 right-8 z-50 flex items-center justify-center">
        <span className="absolute w-16 h-16 rounded-full bg-[#25D366]/20 animate-ping pointer-events-none" />
        <span className="absolute w-20 h-20 rounded-full bg-[#25D366]/10 animate-pulse pointer-events-none" />
        <a 
          href="https://wa.me/919137442271" 
          target="_blank" 
          rel="noopener noreferrer"
          className="magnetic-btn w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 hover:bg-[#20ba5a] transition-all relative z-10"
          title="Chat with Mubashira"
        >
          <FaWhatsapp size={28} />
        </a>
      </div>
    </div>
  );
}
