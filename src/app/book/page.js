"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, User, ChevronRight, ChevronLeft, Upload, CheckCircle2, AlertCircle, ShieldCheck, QrCode, Smartphone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const servicePricing = {
  "Pakistani Bridal Makeover": "₹5,000",
  "Royal Bridal Makeover": "₹5,000",
  "HD Bridal Makeover": "₹5,000",
  "Haldi / Engagement Bride": "₹3,000",
  "Siders Makeup & Hairstyle": "₹1,600",
  "Siders Only Makeup": "₹1,300",
  "Siders Hairstyle": "₹500 - ₹600 starting",
  "Self-Grooming Masterclass": "₹15,000",
};

const serviceDeposits = {
  "Pakistani Bridal Makeover": 1500,
  "Royal Bridal Makeover": 1500,
  "HD Bridal Makeover": 1500,
  "Haldi / Engagement Bride": 1000,
  "Siders Makeup & Hairstyle": 500,
  "Siders Only Makeup": 500,
  "Siders Hairstyle": 200,
  "Self-Grooming Masterclass": 3000,
};

// UPI Config
const UPI_ID = "mubbu0813@okaxis";
const DEPOSIT_INR = 1500;

function BookingForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: preselectedService,
    artist: "Mubashira",
    date: "",
    time: "",
    location: "Studio",
    address: "",
    name: "",
    email: "",
    phone: "",
    requirements: "",
  });

  const [transactionId, setTransactionId] = useState("");
  const [receiptImage, setReceiptImage] = useState("");
  const [fileLoading, setFileLoading] = useState(false);
  const [depositPaid, setDepositPaid] = useState(1500);
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState("");
  const [disabledSlots, setDisabledSlots] = useState([]);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setMinDate(`${year}-${month}-${day}`);
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (formData.service) {
      const dep = serviceDeposits[formData.service] || 1500;
      setDepositPaid(dep);
    }
  }, [formData.service]);

  useEffect(() => {
    if (formData.date) {
      const fetchDisabledSlots = async () => {
        try {
          const response = await fetch(`/api/book/disabled-slots?date=${formData.date}`);
          const data = await response.json();
          if (data.success) {
            setDisabledSlots(data.bookedSlots || []);
            // If currently selected time slot is now disabled, clear it
            if (data.bookedSlots && data.bookedSlots.includes(formData.time)) {
              setFormData((prev) => ({ ...prev, time: "" }));
            }
          }
        } catch (error) {
          console.error("Error fetching booked slots:", error);
        }
      };
      fetchDisabledSlots();
    } else {
      setDisabledSlots([]);
    }
  }, [formData.date]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      alert("File is too large. Please upload an image smaller than 4MB.");
      return;
    }

    setFileLoading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setReceiptImage(reader.result);
      setFileLoading(false);
    };
    reader.onerror = (error) => {
      console.error("Error reading file:", error);
      setFileLoading(false);
    };
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      setErrorMessage("Please enter your UPI transaction ID / UTR number to verify payment.");
      return;
    }

    // Validate UTR is exactly 12 digits
    const utrRegex = /^[0-9]{12}$/;
    if (!utrRegex.test(transactionId.trim())) {
      setErrorMessage("Invalid UTR number. The UPI Transaction ID / UTR must be exactly 12 digits.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          transactionId,
          receiptImage,
          depositPaid,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Failed to process your booking request.");
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      setStatus("error");
      setErrorMessage("Unable to connect to the server. Please try again later.");
    }
  };

  // Generate UPI payment URL
  const upiPayUrl = `upi://pay?pa=${UPI_ID}&pn=Mubashira&am=${depositPaid}&tn=Lumiere%20Beauty%20Booking%20Deposit&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiPayUrl)}`;

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl border border-accent/20 shadow-2xl p-8 md:p-16 text-center max-w-2xl mx-auto relative overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />
        
        <div className="w-20 h-20 bg-secondary border border-accent/20 rounded-full flex items-center justify-center text-accent mx-auto mb-8 shadow-inner relative">
          <CheckCircle2 size={48} strokeWidth={1.5} className="text-accent" />
          <div className="absolute inset-0 rounded-full border border-accent/40 border-dashed animate-spin [animation-duration:15s]" />
        </div>

        <h2 className="text-3xl font-heading text-dark mb-4">Request Submitted</h2>
        <p className="text-gray-600 font-light text-base leading-relaxed mb-8">
          Thank you for choosing Lumière Beauty. Your appointment request and deposit transaction details have been received. 
          Mubashira will verify the transaction (<span className="font-mono font-medium text-dark">{transactionId}</span>) in her bank account and email a booking confirmation to <span className="font-medium text-dark">{formData.email}</span> shortly.
        </p>

        <div className="bg-[#FFF8F5] border border-accent/10 rounded-2xl p-6 text-left space-y-3 mb-8">
          <div className="flex justify-between border-b border-gray-100 pb-2 text-sm">
            <span className="text-gray-500 font-light">Service:</span>
            <span className="font-medium text-dark">{formData.service} ({servicePricing[formData.service] || ""})</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2 text-sm">
            <span className="text-gray-500 font-light">Date & Time:</span>
            <span className="font-medium text-dark">{formData.date} at {formData.time}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 font-light">Deposit Received:</span>
            <span className="font-semibold text-accent">₹{depositPaid} INR</span>
          </div>
        </div>

        <button
          onClick={() => {
            setStatus("idle");
            setStep(1);
            setFormData({
              service: "",
              artist: "Mubashira",
              date: "",
              time: "",
              location: "Studio",
              address: "",
              name: "",
              email: "",
              phone: "",
              requirements: "",
            });
            setTransactionId("");
            setReceiptImage("");
          }}
          className="bg-dark text-white px-8 py-3 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-accent transition-colors shadow-sm hover:shadow-lg"
        >
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-accent/10 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
      
      <div className="p-8 md:p-12">
        {/* Progress Tracker */}
        <div className="flex items-center justify-between mb-12 relative max-w-md mx-auto">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-gray-100 -z-10" />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-accent -z-10 transition-all duration-500" 
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />
          
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="flex flex-col items-center">
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center font-medium text-xs transition-all duration-300 relative ${
                  step >= num 
                    ? "bg-dark border border-accent text-white scale-110 shadow-md" 
                    : "bg-gray-100 border border-transparent text-gray-400"
                }`}
              >
                {num}
              </div>
              <span className={`text-[10px] font-semibold uppercase tracking-wider mt-2 transition-colors ${
                step >= num ? "text-dark" : "text-gray-400 font-light"
              }`}>
                {num === 1 && "Service"}
                {num === 2 && "Schedule"}
                {num === 3 && "Details"}
                {num === 4 && "Deposit"}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
          <AnimatePresence mode="wait">
            
            {/* Step 1: Service & Artist */}
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 15 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-heading text-dark mb-2">Select Service & Artist</h3>
                  <p className="text-gray-500 font-light text-sm max-w-md mx-auto">Choose your bespoke service experience. Mubashira operates as our master artist.</p>
                </div>
                
                <div className="space-y-6 max-w-xl mx-auto">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Event Type / Service Required *</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all text-gray-700 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23D4A373%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1.25rem_center] bg-no-repeat"
                    >
                      <option value="">Select a service...</option>
                      <option value="Pakistani Bridal Makeover">Pakistani Bridal Makeover - ₹5,000</option>
                      <option value="Royal Bridal Makeover">Royal Bridal Makeover - ₹5,000</option>
                      <option value="HD Bridal Makeover">HD Bridal Makeover - ₹5,000</option>
                      <option value="Haldi / Engagement Bride">Haldi / Engagement Bride - ₹3,000</option>
                      <option value="Siders Makeup & Hairstyle">Siders Makeup & Hairstyle - ₹1,600</option>
                      <option value="Siders Only Makeup">Siders Only Makeup - ₹1,300</option>
                      <option value="Siders Hairstyle">Siders Hairstyle - Starts at ₹500</option>
                      <option value="Self-Grooming Masterclass">Self-Grooming Masterclass - ₹15,000</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Selected Artist</label>
                    <select 
                      name="artist"
                      value={formData.artist}
                      onChange={handleChange}
                      disabled
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 text-gray-500 focus:outline-none transition-all appearance-none cursor-not-allowed"
                    >
                      <option value="Mubashira">Mubashira (Founder & Master Artist)</option>
                    </select>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <button 
                      type="button" 
                      onClick={nextStep}
                      disabled={!formData.service}
                      className="magnetic-btn bg-dark text-white px-10 py-4.5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      Next Step <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Date, Time & Location */}
            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 15 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl md:text-3xl font-heading text-dark mb-2">Schedule & Location</h3>
                  <p className="text-gray-500 font-light text-sm">Select when and where you require your session.</p>
                </div>
                
                <div className="space-y-6 max-w-2xl mx-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 flex items-center gap-2">
                        <Calendar size={14} className="text-accent"/> Date Required *
                      </label>
                      <input 
                        type="date" 
                        name="date"
                        min={minDate}
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all text-gray-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 flex items-center gap-2">
                        <Clock size={14} className="text-accent"/> Preferred Time Slot *
                      </label>
                      <select 
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all text-gray-700 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23D4A373%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1.25rem_center] bg-no-repeat"
                      >
                        <option value="">Select time...</option>
                        <option value="09:00 AM" disabled={disabledSlots.includes("09:00 AM")}>09:00 AM {disabledSlots.includes("09:00 AM") ? "(Booked)" : ""}</option>
                        <option value="11:00 AM" disabled={disabledSlots.includes("11:00 AM")}>11:00 AM {disabledSlots.includes("11:00 AM") ? "(Booked)" : ""}</option>
                        <option value="01:00 PM" disabled={disabledSlots.includes("01:00 PM")}>01:00 PM {disabledSlots.includes("01:00 PM") ? "(Booked)" : ""}</option>
                        <option value="03:00 PM" disabled={disabledSlots.includes("03:00 PM")}>03:00 PM {disabledSlots.includes("03:00 PM") ? "(Booked)" : ""}</option>
                        <option value="05:00 PM" disabled={disabledSlots.includes("05:00 PM")}>05:00 PM {disabledSlots.includes("05:00 PM") ? "(Booked)" : ""}</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 flex items-center gap-2">
                      <MapPin size={14} className="text-accent"/> Service Location Required *
                    </label>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ 
                            ...prev, 
                            location: "Studio", 
                            address: "2nd floor B/2 Indira darshan, PMGP Colony, Sion, Dharavi" 
                          }));
                        }}
                        className={`flex-1 py-3.5 border rounded-xl text-sm transition-all font-medium flex items-center justify-center gap-2 ${
                          formData.location === "Studio" 
                            ? "border-accent bg-accent/5 text-dark" 
                            : "border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        Studio Studio
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, location: "Venue", address: "" }));
                        }}
                        className={`flex-1 py-3.5 border rounded-xl text-sm transition-all font-medium flex items-center justify-center gap-2 ${
                          formData.location === "Venue" 
                            ? "border-accent bg-accent/5 text-dark" 
                            : "border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        At My Venue
                      </button>
                    </div>
                  </div>

                  {/* Interactive Quick-Fill Locations Map */}
                  <div className="space-y-3 pt-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 block">
                      Select location preset to auto-fill address:
                    </label>
                    
                    {/* Map preview */}
                    <div className="w-full h-[180px] overflow-hidden border border-gray-100 rounded-2xl relative bg-gray-50 shadow-inner">
                      <iframe
                        title="Quick Map Preview"
                        src="https://maps.google.com/maps?q=Indira%20Darshan,%20PMGP%20Colony,%20Sion,%20Dharavi,%20Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        className="absolute inset-0 w-full h-full opacity-90"
                      ></iframe>
                      <div className="absolute bottom-2 right-2 bg-dark/80 text-white px-2 py-1 text-[9px] uppercase tracking-wider rounded">
                        Mubashira Studio Map
                      </div>
                    </div>

                    {/* Quick select buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          label: "Indira Darshan Studio",
                          address: "2nd floor B/2 Indira darshan, PMGP Colony, Sion, Dharavi",
                          type: "Studio",
                        },
                        {
                          label: "Sion Central",
                          address: "Sion, Mumbai, Maharashtra 400022",
                          type: "Venue",
                        },
                        {
                          label: "Dharavi PMGP",
                          address: "PMGP Colony, Dharavi, Mumbai, Maharashtra 400017",
                          type: "Venue",
                        },
                      ].map((loc) => (
                        <button
                          key={loc.label}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ 
                              ...prev, 
                              location: loc.type, 
                              address: loc.address, 
                            }));
                          }}
                          className={`p-3 border text-left rounded-xl transition-all text-xs flex flex-col justify-between ${
                            formData.address === loc.address 
                              ? "border-accent bg-accent/5 text-dark" 
                              : "border-gray-200 hover:border-accent bg-white text-gray-600"
                          }`}
                        >
                          <span className="font-semibold mb-1 flex items-center gap-1">
                            <MapPin size={10} className="text-accent shrink-0" />
                            {loc.label}
                          </span>
                          <span className="text-[10px] text-gray-500 line-clamp-1">{loc.address}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Full Booking Address *</label>
                    <input 
                      type="text" 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all placeholder:text-gray-400"
                      placeholder="Enter full address or select a preset option above..."
                    />
                  </div>

                  <div className="pt-6 flex justify-between">
                    <button 
                      type="button" 
                      onClick={prevStep}
                      className="magnetic-btn border border-gray-200 text-gray-600 px-8 py-3.5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-gray-55 transition-colors flex items-center gap-1.5"
                    >
                      <ChevronLeft size={14} /> Back
                    </button>
                    <button 
                      type="button" 
                      onClick={nextStep}
                      disabled={!formData.date || !formData.time || !formData.address}
                      className="magnetic-btn bg-dark text-white px-10 py-4.5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      Next Step <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Personal Details */}
            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 15 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-heading text-dark mb-2">Personal Details</h3>
                  <p className="text-gray-500 font-light text-sm">Please input your contact information so I can reach out to you.</p>
                </div>
                
                <div className="space-y-6 max-w-xl mx-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 flex items-center gap-2">
                        <User size={14} className="text-accent"/> Full Name *
                      </label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all placeholder:text-gray-400"
                        placeholder="Your name"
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
                        className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all placeholder:text-gray-400"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all placeholder:text-gray-400"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">Special Requirements (Optional)</label>
                    <textarea 
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleChange}
                      rows="4"
                      className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all resize-none placeholder:text-gray-400"
                      placeholder="Specify skin concerns, contour requests, hair ideas or notes..."
                    />
                  </div>

                  <div className="pt-6 flex justify-between">
                    <button 
                      type="button" 
                      onClick={prevStep}
                      className="magnetic-btn border border-gray-200 text-gray-600 px-8 py-3.5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-gray-55 transition-colors flex items-center gap-1.5"
                    >
                      <ChevronLeft size={14} /> Back
                    </button>
                    <button 
                      type="button" 
                      onClick={nextStep}
                      disabled={!formData.name || !formData.email || !formData.phone}
                      className="magnetic-btn bg-dark text-white px-10 py-4.5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      Next Step <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Secure Deposit & Payment */}
            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 15 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-4">
                  <h3 className="text-2xl md:text-3xl font-heading text-dark mb-2">Secure Booking Deposit</h3>
                  <p className="text-gray-550 font-light text-sm max-w-md mx-auto">
                    To prevent cancellations, a security deposit of ₹{depositPaid} is required to lock in the appointment.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-3xl mx-auto">
                  {/* Left Column: QR Code & Payment instructions */}
                  <div className="md:col-span-6 bg-[#FFF8F5]/80 p-6 rounded-2xl border border-accent/15 flex flex-col items-center justify-between text-center relative overflow-hidden">
                    <div className="space-y-4 w-full flex flex-col items-center">
                      <div className="flex items-center gap-1.5 text-xs text-accent font-semibold tracking-wider uppercase">
                        <ShieldCheck size={14} /> 0% Transaction Fees
                      </div>
                      
                      {/* QR Code Container */}
                      <div className="bg-white p-3 rounded-xl border border-gray-150 shadow-md">
                        <img 
                          src="/images/upi_qr.jpeg"
                          alt="UPI Payment QR Code"
                          className="w-44 h-44 md:w-48 md:h-48 object-contain"
                          loading="eager"
                        />
                      </div>

                      <div className="text-xs text-gray-500 font-light space-y-1">
                        <p className="font-semibold text-dark">Scan QR Code using any UPI App</p>
                        <p>(GPay, PhonePe, Paytm, BHIM, etc.)</p>
                      </div>
                    </div>

                    <div className="w-full pt-4 border-t border-accent/10 mt-4">
                      {/* Mobile Deep Link Button */}
                      <a 
                        href={upiPayUrl}
                        className="w-full py-3 bg-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-accent transition-colors flex items-center justify-center gap-2 hover:shadow-md"
                      >
                        <Smartphone size={14} /> Pay via UPI App (Mobile Only)
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Payment Input fields */}
                  <div className="md:col-span-6 space-y-6 flex flex-col justify-center">
                    {status === "error" && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 text-sm">
                        <AlertCircle className="shrink-0 text-red-500" size={18} />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="bg-[#FFF8F5]/40 p-4 rounded-xl border border-gray-100 text-xs space-y-2">
                      <h4 className="font-semibold text-dark uppercase tracking-wider mb-1">Booking Overview</h4>
                      <p><span className="text-gray-500">Service:</span> <span className="font-medium text-dark">{formData.service} ({servicePricing[formData.service]})</span></p>
                      <p><span className="text-gray-500">Schedule:</span> <span className="font-medium text-dark">{formData.date} at {formData.time}</span></p>
                      <p><span className="text-gray-500">Deposit Amount:</span> <span className="font-semibold text-accent">₹{depositPaid} INR</span></p>
                      <p className="text-[10px] text-gray-400 font-light mt-1">* Adjusted in your final invoice</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">
                        Advance Deposit Amount (₹)
                      </label>
                      <input 
                        type="number"
                        value={depositPaid}
                        readOnly
                        required
                        className="w-full bg-gray-100 border border-gray-200 text-gray-500 rounded-xl px-5 py-3.5 focus:outline-none font-mono text-sm cursor-not-allowed"
                        placeholder="Required advance deposit"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 block">
                        UPI Transaction ID / UTR (12-digit) *
                      </label>
                      <input 
                        type="text"
                        name="transactionId"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value.replace(/[^0-9]/g, "").slice(0, 12))}
                        required
                        className="w-full bg-[#FFF8F5]/50 border border-gray-200 hover:border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent rounded-xl px-5 py-3.5 text-dark focus:outline-none transition-all placeholder:text-gray-400 font-mono text-sm"
                        placeholder="Enter the 12-digit UTR ID"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-gray-600 flex items-center justify-between block">
                        <span>Upload Screenshot (Optional)</span>
                        {fileLoading && <span className="text-accent text-[10px] animate-pulse">Converting...</span>}
                      </label>
                      <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-4 hover:border-accent transition-colors bg-[#FFF8F5]/30 flex flex-col items-center justify-center cursor-pointer group">
                        <input 
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <Upload className="text-gray-400 group-hover:text-accent transition-colors mb-2" size={20} />
                        <span className="text-[10px] text-gray-500 text-center font-light leading-snug">
                          {receiptImage ? (
                            <span className="text-accent font-semibold block truncate max-w-[200px]">Screenshot Selected</span>
                          ) : (
                            <>
                              Drag and drop or <span className="font-semibold text-dark">browse</span>
                              <br />JPEG, PNG up to 4MB
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex justify-between max-w-3xl mx-auto">
                  <button 
                    type="button" 
                    onClick={prevStep}
                    disabled={status === "submitting"}
                    className="magnetic-btn border border-gray-200 text-gray-600 px-8 py-3.5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-gray-55 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <ChevronLeft size={14} /> Back
                  </button>
                  <button 
                    type="submit"
                    disabled={status === "submitting" || !transactionId || fileLoading}
                    className="magnetic-btn bg-accent text-dark font-bold px-10 py-4.5 rounded-full uppercase tracking-widest text-xs hover:bg-dark hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {status === "submitting" ? (
                      <>
                        Verifying Deposit
                        <svg className="animate-spin h-4.5 w-4.5 text-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      </>
                    ) : (
                      <>
                        Complete & Confirm Booking
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}

export default function Book() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Header load stagger
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".book-header-item",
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

  return (
    <div ref={containerRef} className="min-h-screen bg-background pt-20">
      {/* Header */}
      <section className="bg-secondary py-16 text-center">
        <div className="container mx-auto px-6">
          <h1 className="book-header-item text-4xl md:text-5xl font-heading text-dark mb-4">Book Your Appointment</h1>
          <p className="book-header-item text-gray-500 max-w-2xl mx-auto font-light">
            Secure your session date with Mubashira. Fill out the booking details below to request your slot.
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <Suspense fallback={<div className="p-12 text-center text-gray-500">Loading booking form...</div>}>
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
