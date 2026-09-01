"use client";

import { useState, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { 
  Users, 
  Calendar as CalendarIcon, 
  Mail, 
  Activity, 
  Lock, 
  Sparkles, 
  LogOut, 
  Trash2, 
  FileText, 
  Clock, 
  RefreshCw, 
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Check,
  ExternalLink,
  MessageSquare,
  Phone,
  RotateCcw,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  MapPin,
  User,
  Square,
  Briefcase,
  TrendingUp,
  Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Cosmetics packing checklist items
const CHECKLIST_ITEMS = [
  { id: "primer", name: "Face Primer & Pore Minimizer", category: "Base & Skin" },
  { id: "foundation", name: "Foundations (Various shades)", category: "Base & Skin" },
  { id: "concealer", name: "Concealers & Color Correctors", category: "Base & Skin" },
  { id: "powder", name: "Setting Powder (Translucent)", category: "Base & Skin" },
  { id: "contour", name: "Contour & Bronzer Palette", category: "Base & Skin" },
  { id: "blush", name: "Blush Palette (Cream & Powder)", category: "Base & Skin" },
  { id: "highlighter", name: "Highlighter Palette", category: "Base & Skin" },
  { id: "settingspray", name: "Setting Sprays (Dewy & Matte)", category: "Base & Skin" },
  { id: "eyeshadow", name: "Eyeshadow Palettes (Nude & Color)", category: "Eyes & Brows" },
  { id: "eyeliner_gel", name: "Gel Eyeliner & Liquid Liners", category: "Eyes & Brows" },
  { id: "mascara", name: "Waterproof Mascara", category: "Eyes & Brows" },
  { id: "lashes", name: "False Eyelashes (Various styles)", category: "Eyes & Brows" },
  { id: "lashglue", name: "Lash Glue (Clear & Dark)", category: "Eyes & Brows" },
  { id: "browpomade", name: "Brow Pomade, Pencil & Gel", category: "Eyes & Brows" },
  { id: "lipliner", name: "Lip Liners (Nudes, Pinks, Reds)", category: "Lips" },
  { id: "lipstick", name: "Lipsticks (Matte & Satin)", category: "Lips" },
  { id: "lipgloss", name: "Lip Glosses & Lip Oils", category: "Lips" },
  { id: "brushes", name: "Full Brush Set (Face & Eyes)", category: "Tools & Hygiene" },
  { id: "sponges", name: "Beauty Sponges", category: "Tools & Hygiene" },
  { id: "cleaner", name: "Brush Cleanser & Sanitizing Spray", category: "Tools & Hygiene" },
  { id: "cotton", name: "Cotton Pads & Q-tips", category: "Tools & Hygiene" },
  { id: "curler", name: "Eyelash Curler", category: "Tools & Hygiene" },
  { id: "tweezers", name: "Tweezers & Scissors", category: "Tools & Hygiene" },
  { id: "palette", name: "Mixing Palette & Spatula", category: "Tools & Hygiene" },
];

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, bookings, inquiries, calendar, checklist, logs
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  
  // Secondary Password Verification States
  const [passwordVerified, setPasswordVerified] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [verifyingPassword, setVerifyingPassword] = useState(false);
  const [passVerifySuccess, setPassVerifySuccess] = useState(false);

  // Calendar States
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Checklist State
  const [checklistState, setChecklistState] = useState({});
  const [checklistCategory, setChecklistCategory] = useState("All");

  // Direct Admin Credentials Login State
  const [directEmail, setDirectEmail] = useState("admin@lumiere.com");
  const [directPassword, setDirectPassword] = useState("");
  const [directError, setDirectError] = useState("");
  const [directLoading, setDirectLoading] = useState(false);

  const adminEmails = ["affankhan2533@gmail.com", "mubbu0813@gmail.com", "admin@lumiere.com"];

  // Load Session verification and Checklist State
  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = sessionStorage.getItem("lumiere_admin_authenticated") === "true";
      if (isAuth) {
        setPasswordVerified(true);
      }
      
      const savedChecklist = localStorage.getItem("lumiere_cosmetics_checklist");
      if (savedChecklist) {
        try {
          setChecklistState(JSON.parse(savedChecklist));
        } catch (e) {
          console.error("Failed to parse checklist state from localStorage", e);
        }
      }
    }
  }, []);

  // GSAP Entrance reveals and magnetic buttons hook
  useGSAP(() => {
    if (status === "authenticated" && passwordVerified) {
      // 1. Staggered reveals on widgets, lists, cards
      gsap.fromTo(".gsap-reveal", 
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }
      );

      // 2. Magnetic buttons animation hook
      const magneticBtns = gsap.utils.toArray(".magnetic-btn");
      magneticBtns.forEach(btn => {
        const onMouseMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.3, ease: "power2.out" });
        };
        const onMouseLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        };
        btn.addEventListener("mousemove", onMouseMove);
        btn.addEventListener("mouseleave", onMouseLeave);
        return () => {
          btn.removeEventListener("mousemove", onMouseMove);
          btn.removeEventListener("mouseleave", onMouseLeave);
        };
      });
    } else if (status === "authenticated" && !passwordVerified) {
      // Stagger lock screen details
      gsap.fromTo(".lock-reveal",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );
    }
  }, [status, passwordVerified, activeTab]);

  // Save Checklist State
  const toggleChecklistItem = (id) => {
    const updated = { ...checklistState, [id]: !checklistState[id] };
    setChecklistState(updated);
    localStorage.setItem("lumiere_cosmetics_checklist", JSON.stringify(updated));
  };

  const resetChecklist = () => {
    if (confirm("Are you sure you want to reset the cosmetics packing checklist?")) {
      setChecklistState({});
      localStorage.removeItem("lumiere_cosmetics_checklist");
      setToast({ show: true, message: "Checklist reset successfully.", type: "success" });
    }
  };

  const selectAllChecklist = (filteredItems) => {
    const updated = { ...checklistState };
    filteredItems.forEach(item => {
      updated[item.id] = true;
    });
    setChecklistState(updated);
    localStorage.setItem("lumiere_cosmetics_checklist", JSON.stringify(updated));
    setToast({ show: true, message: "All filtered items marked as packed.", type: "success" });
  };

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/data");
      const result = await res.json();
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error || "Failed to load administration data.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while fetching dashboard statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session && session.user && session.user.email) {
      const isUserAdmin = adminEmails.includes(session.user.email.toLowerCase()) || 
        (process.env.NEXT_PUBLIC_ADMIN_EMAIL && session.user.email.toLowerCase() === process.env.NEXT_PUBLIC_ADMIN_EMAIL.toLowerCase());
      
      if (isUserAdmin) {
        fetchData();
      }
    }
  }, [session]);

  // Toast Auto-Dismiss
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast(prev => ({ ...prev, show: false })), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleVerifyPassword = async (e) => {
    e.preventDefault();
    setVerifyingPassword(true);
    setPasswordError("");
    try {
      const res = await fetch("/api/admin/verify-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });
      const result = await res.json();
      if (result.success) {
        setPassVerifySuccess(true);
        setTimeout(() => {
          setPasswordVerified(true);
          sessionStorage.setItem("lumiere_admin_authenticated", "true");
          setToast({ show: true, message: "Ledger unlocked. Welcome, Mubashira! ✨", type: "success" });
        }, 500);
      } else {
        setPasswordError(result.error || "Incorrect password. Access Denied.");
      }
    } catch (err) {
      console.error(err);
      setPasswordError("Failed to communicate with authorization server.");
    } finally {
      setVerifyingPassword(false);
    }
  };

  const handleDirectAdminLogin = async (e) => {
    e.preventDefault();
    setDirectLoading(true);
    setDirectError("");
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: directEmail,
        password: directPassword,
      });
      if (res?.error) {
        setDirectError(res.error || "Invalid admin email or password.");
      } else {
        sessionStorage.setItem("lumiere_admin_authenticated", "true");
        setPasswordVerified(true);
      }
    } catch (err) {
      console.error(err);
      setDirectError("Failed to authenticate admin session.");
    } finally {
      setDirectLoading(false);
    }
  };

  const handleAction = async (action, id) => {
    if (!confirm(`Are you sure you want to perform this action?`)) return;
    setActionLoading(true);
    try {
      const res = await fetch("/api/admin/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, id })
      });
      const result = await res.json();
      if (result.success) {
        setToast({ show: true, message: "Record successfully removed.", type: "success" });
        fetchData(); // Reload data
      } else {
        setToast({ show: true, message: result.error || "Failed to execute action.", type: "error" });
      }
    } catch (err) {
      console.error(err);
      setToast({ show: true, message: "Error executing request.", type: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId, newStatus) => {
    setActionLoading(true);
    try {
      const res = await fetch("/api/admin/booking-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, status: newStatus }),
      });
      const result = await res.json();
      if (result.success) {
        let msg = `Booking status updated to '${newStatus}'.`;
        if (newStatus === "Confirmed") {
          msg += " Client receipt sent via email! ✉️";
        }
        setToast({ show: true, message: msg, type: "success" });
        fetchData(); // Reload data
      } else {
        setToast({ show: true, message: result.error || "Failed to update booking status.", type: "error" });
      }
    } catch (err) {
      console.error(err);
      setToast({ show: true, message: "Error updating status.", type: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  // WhatsApp template links
  const getWhatsAppLink = (booking) => {
    if (!booking || !booking.phone) return "#";
    const cleanPhone = booking.phone.replace(/\D/g, "");
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const message = `Hello ${booking.name}, this is Mubashira from Lumière Beauty Studio. Regarding your booking for ${booking.service} on ${booking.date} at ${booking.time}, we are writing to confirm that everything is set. Look forward to seeing you! ✨`;
    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  };

  const getEmailLink = (booking) => {
    if (!booking || !booking.email) return "#";
    const subject = `Lumière Beauty Studio Appointment - ${booking.service}`;
    const body = `Hello ${booking.name},\n\nThis is Mubashira from Lumière Beauty Studio. We are touching base regarding your upcoming appointment for ${booking.service} scheduled on ${booking.date} at ${booking.time}.\n\nLocation: ${booking.location} (${booking.address})\n\nPlease let us know if you have any questions or custom requirements!\n\nBest regards,\nMubashira\nLumière Beauty Studio`;
    return `mailto:${booking.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const getInquiryWhatsAppLink = (inquiry) => {
    if (!inquiry || !inquiry.phone) return "#";
    const cleanPhone = inquiry.phone.replace(/\D/g, "");
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const message = `Hello ${inquiry.name}, this is Mubashira from Lumière Beauty Studio. We received your contact inquiry regarding "${inquiry.service || "General Help"}" and wanted to connect with you. Let me know how I can assist you! ✨`;
    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  };

  const getInquiryEmailLink = (inquiry) => {
    if (!inquiry || !inquiry.email) return "#";
    const subject = `Inquiry response from Lumière Beauty Studio`;
    const body = `Hello ${inquiry.name},\n\nThank you for reaching out to Lumière Beauty Studio! Regarding your inquiry:\n\n"${inquiry.message}"\n\nWe would love to discuss this further. Please reply to this email or contact us at +91 72089 49865.\n\nWarmly,\nMubashira\nLumière Beauty Studio`;
    return `mailto:${inquiry.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#FFF8F5] flex items-center justify-center flex-col gap-4">
        <div className="w-12 h-12 border-2 border-[#E8B4B8]/25 border-t-[#E8B4B8] rounded-full animate-spin" />
        <span className="text-xs uppercase tracking-widest text-[#E8B4B8] font-semibold animate-pulse">Checking Authorization...</span>
      </div>
    );
  }

  // Case 1: Unauthenticated
  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen bg-[#FFF8F5] text-[#2D2D2D] flex items-center justify-center p-6 relative">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_#E8B4B8_0%,_transparent_70%)] pointer-events-none" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 border border-[#E8B4B8]/35 p-8 md:p-10 rounded-3xl max-w-md w-full text-center relative z-10 shadow-xl backdrop-blur-md"
        >
          <div className="w-16 h-16 bg-[#E8B4B8]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#E8B4B8]/35">
            <Lock size={28} className="text-[#A66D71]" />
          </div>
          <h2 className="text-3xl font-heading mb-2 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#A66D71] to-[#D4A373]">Admin Ledger</h2>
          <p className="text-xs font-light text-gray-600 mb-6 leading-relaxed">
            Enter your admin credentials or sign in with an authorized Google account to access studio records.
          </p>

          <form onSubmit={handleDirectAdminLogin} className="space-y-3.5 text-left mb-6">
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block mb-1">Admin Email</label>
              <input
                type="email"
                placeholder="admin@lumiere.com"
                value={directEmail}
                onChange={(e) => setDirectEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E8B4B8]/35 rounded-xl text-xs text-[#2D2D2D] focus:outline-none focus:border-[#E8B4B8]/70 transition-all shadow-sm"
                required
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block mb-1">Master Password</label>
              <input
                type="password"
                placeholder="Enter master password"
                value={directPassword}
                onChange={(e) => setDirectPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E8B4B8]/35 rounded-xl text-xs text-[#2D2D2D] focus:outline-none focus:border-[#E8B4B8]/70 transition-all shadow-sm"
                required
              />
            </div>

            {directError && (
              <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                <AlertCircle size={10} /> {directError}
              </p>
            )}

            <button
              type="submit"
              disabled={directLoading}
              className="w-full bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] hover:opacity-95 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              {directLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span>Sign In to Admin Portal</span>
              )}
            </button>
          </form>

          <div className="relative flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <button
            onClick={() => signIn("google")}
            className="w-full bg-white hover:bg-gray-50 border border-[#E8B4B8]/40 text-[#2D2D2D] font-bold py-3.5 rounded-xl text-xs transition-all duration-300 shadow-sm uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
          >
            Authenticate with Google
          </button>
        </motion.div>
      </div>
    );
  }

  const isUserAdmin = session && session.user && session.user.email && (
    adminEmails.includes(session.user.email.toLowerCase()) || 
    (process.env.NEXT_PUBLIC_ADMIN_EMAIL && session.user.email.toLowerCase() === process.env.NEXT_PUBLIC_ADMIN_EMAIL.toLowerCase())
  );

  // Case 2: Authenticated but not Authorized
  if (status === "authenticated" && !isUserAdmin) {
    return (
      <div className="min-h-screen bg-[#FFF8F5] text-[#2D2D2D] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/90 border border-red-200 p-10 rounded-3xl max-w-md w-full text-center shadow-xl backdrop-blur-md"
        >
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100">
            <Lock size={28} className="text-red-550" />
          </div>
          <h2 className="text-2xl font-heading mb-3 text-red-650 tracking-wide">Access Denied</h2>
          <p className="text-sm font-light text-gray-600 mb-2">
            Your account <span className="font-semibold text-black">{session.user.email}</span> is not registered as an administrator.
          </p>
          <p className="text-xs font-light text-gray-500 mb-8">
            Please ask the system owner or switch to an authorized email.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => signOut()}
              className="flex-1 border border-gray-300 hover:bg-gray-50 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Sign Out
            </button>
            <button
              onClick={() => signIn("google")}
              className="flex-1 bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] text-white hover:opacity-90 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Switch Account
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Case 3: Authenticated Admin but secondary password verification pending
  if (status === "authenticated" && isUserAdmin && !passwordVerified) {
    return (
      <div className="min-h-screen bg-[#FFF8F5] text-[#2D2D2D] flex items-center justify-center p-6 relative">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_#E8B4B8_0%,_transparent_70%)] pointer-events-none" />
        <motion.div 
          className="bg-white/80 border border-[#E8B4B8]/30 p-10 rounded-3xl max-w-md w-full text-center relative z-10 shadow-xl backdrop-blur-md lock-reveal"
        >
          <div className="w-16 h-16 bg-[#E8B4B8]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#E8B4B8]/35">
            <Lock size={28} className={passVerifySuccess ? "text-green-600 animate-pulse" : "text-[#A66D71]"} />
          </div>
          <h2 className="text-2xl font-heading mb-2 tracking-wide text-[#2D2D2D]">Ledger Protection</h2>
          <p className="text-xs font-light text-gray-500 mb-6">
            Logged in as <span className="font-semibold text-black">{session.user.email}</span>. Please enter the master admin password to unlock the studio records.
          </p>

          <form onSubmit={handleVerifyPassword} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block mb-1.5">Admin Password</label>
              <input
                type="password"
                placeholder="Enter master password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E8B4B8]/35 rounded-xl text-xs text-[#2D2D2D] focus:outline-none focus:border-[#E8B4B8]/60 transition-all shadow-sm"
                disabled={verifyingPassword || passVerifySuccess}
                autoFocus
              />
              {passwordError && (
                <p className="text-[10px] text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                  <AlertCircle size={10} /> {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={verifyingPassword || passVerifySuccess}
              className="w-full bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] hover:opacity-95 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              {verifyingPassword ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : passVerifySuccess ? (
                <>
                  <Check size={14} /> <span>Unlocked</span>
                </>
              ) : (
                <span>Unlock Ledger</span>
              )}
            </button>
          </form>

          <div className="flex gap-4 mt-6 border-t border-gray-100 pt-6">
            <button
              onClick={() => signOut()}
              className="flex-1 border border-gray-300 hover:bg-gray-50 py-2.5 rounded-xl text-[10px] font-semibold tracking-wider uppercase text-gray-500 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
            <button
              onClick={() => signIn("google")}
              className="flex-1 bg-white hover:bg-gray-50 border border-[#E8B4B8]/30 text-gray-700 py-2.5 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer shadow-sm"
            >
              Switch Email
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Case 4: Authenticated Admin & Password Verified, loading data
  if (loading && !data) {
    return (
      <div className="min-h-screen bg-[#FFF8F5] flex items-center justify-center flex-col gap-4 p-6">
        <div className="w-12 h-12 border-2 border-[#E8B4B8]/25 border-t-[#E8B4B8] rounded-full animate-spin" />
        <span className="text-xs uppercase tracking-widest text-[#E8B4B8] font-semibold animate-pulse">Loading Ledger Records...</span>
        {error && (
          <div className="mt-4 text-center max-w-md bg-white p-6 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-xs text-red-600 font-semibold mb-3">{error}</p>
            <button 
              onClick={fetchData} 
              className="px-4 py-2 bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] text-white text-xs font-bold rounded-xl uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer"
            >
              Retry Loading Data
            </button>
          </div>
        )}
      </div>
    );
  }

  // Statistics
  const bookings = data?.bookings || [];
  const inquiries = data?.inquiries || [];
  const logs = data?.logs || [];
  const stats = data?.stats || { totalBookings: 0, totalInquiries: 0, pageViews: 0, totalActiveUsers: 0 };

  const pendingBookings = bookings.filter(b => b.status === "Pending");
  const activeBookings = bookings.filter(b => b.status !== "Canceled");
  
  // Calculate Revenue (actual advance deposits paid)
  const totalRevenue = activeBookings.reduce((sum, b) => sum + (b.depositPaid ?? 1500), 0);
  const totalPendingBalance = activeBookings.reduce((sum, b) => sum + Math.max(0, (b.totalPrice ?? 5000) - (b.depositPaid ?? 1500)), 0);
  const targetRevenueGoal = 50000;
  const revenueGoalPercentage = Math.min(100, Math.round((totalRevenue / targetRevenueGoal) * 100));

  // Popular Services Distribution
  const serviceCounts = {};
  bookings.forEach(b => {
    const serviceName = b.service || "General Makeup";
    serviceCounts[serviceName] = (serviceCounts[serviceName] || 0) + 1;
  });
  const popularServices = Object.entries(serviceCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  // Filters for lists
  const filteredBookings = bookings.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (b.transactionId && b.transactionId.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (b.status && b.status.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredInquiries = inquiries.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (i.service && i.service.toLowerCase().includes(searchQuery.toLowerCase())) ||
    i.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLogs = logs.filter(l => 
    (l.userEmail && l.userEmail.toLowerCase().includes(searchQuery.toLowerCase())) ||
    l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (l.details && l.details.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Month Calendar Grid Builder
  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    
    // Previous month padding
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, isCurrentMonth: false, dateStr: null });
    }
    
    // Current month days
    for (let i = 1; i <= totalDays; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
      days.push({ day: i, isCurrentMonth: true, dateStr });
    }
    
    // Next month padding to fill a full grid (usually 42 elements for 6 rows of 7)
    const totalGridSlots = 42;
    const remainingSlots = totalGridSlots - days.length;
    for (let i = 1; i <= remainingSlots; i++) {
      days.push({ day: i, isCurrentMonth: false, dateStr: null });
    }
    
    return days;
  };

  const calendarDays = getCalendarDays();
  const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getSelectedDateString = () => {
    const y = selectedDate.getFullYear();
    const m = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const d = String(selectedDate.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const selectedDateStr = getSelectedDateString();
  const selectedDayBookings = bookings.filter(b => b.date === selectedDateStr);

  // Format month and year label
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const yearName = currentDate.getFullYear();

  // Sidebar Menu Items
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Activity },
    { 
      id: "bookings", 
      label: "Appointments", 
      icon: Briefcase,
      badge: pendingBookings.length > 0 ? pendingBookings.length : null 
    },
    { 
      id: "inquiries", 
      label: "Messages", 
      icon: Mail,
      badge: inquiries.length > 0 ? inquiries.length : null
    },
    { id: "calendar", label: "Calendar", icon: CalendarIcon },
    { id: "checklist", label: "Checklist", icon: CheckSquare },
    { id: "logs", label: "Activity Logs", icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F5] text-[#2D2D2D] flex flex-col md:flex-row relative font-sans">
      
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E8B4B8]/15 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D4A373]/10 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* MOBILE HEADER BAR */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 bg-[#FAF1ED] border-b border-[#E8B4B8]/20 z-20 sticky top-0 backdrop-blur-lg">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-[#A66D71]" />
          <span className="font-serif tracking-widest text-[#A66D71] text-sm uppercase">Lumière</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 border border-[#E8B4B8]/25 rounded-lg text-[#A66D71] hover:bg-[#E8B4B8]/10"
        >
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* SIDEBAR NAVIGATION */}
      <AnimatePresence>
        {(isSidebarOpen || true) && (
          <motion.aside
            initial={typeof window !== "undefined" && window.innerWidth < 768 ? { x: -280 } : false}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className={`w-72 bg-white/95 border-r border-[#E8B4B8]/25 p-6 flex flex-col justify-between shrink-0 h-screen sticky top-0 z-30 transition-all duration-300 
              ${isSidebarOpen ? "fixed left-0 top-0 shadow-2xl" : "hidden md:flex"}`}
          >
            <div className="space-y-8">
              {/* Brand Logo */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-[#A66D71]" />
                    <span className="text-xl font-serif tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-r from-[#A66D71] to-[#D4A373] uppercase">
                      Lumière
                    </span>
                  </div>
                  <span className="text-[9px] text-gray-500 font-light tracking-[0.3em] uppercase pl-6">Beauty Studio</span>
                </div>
                {isSidebarOpen && (
                  <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="md:hidden p-1.5 border border-[#E8B4B8]/15 rounded-lg text-gray-500 hover:text-black"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Navigation Menu */}
              <nav className="space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setSearchQuery("");
                        setIsSidebarOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs tracking-wider uppercase transition-all duration-200 group relative border magnetic-btn bg-transparent text-gray-600 border-transparent hover:text-black hover:bg-[#FAF1ED]/55"
                      style={isActive ? { backgroundColor: "#FAF1ED", color: "black", borderColor: "rgba(232, 180, 184, 0.4)", fontWeight: "600" } : {}}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-1/3 bottom-1/3 w-1 bg-gradient-to-b from-[#E8B4B8] to-[#D4A373] rounded-r-md" />
                      )}
                      <div className="flex items-center gap-3.5">
                        <Icon size={14} className={isActive ? "text-[#A66D71]" : "text-gray-400 group-hover:text-[#A66D71] transition-colors"} />
                        <span>{item.label}</span>
                      </div>
                      
                      {item.badge && (
                        <span className="bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Admin Profile & Logout */}
            <div className="space-y-4 pt-6 border-t border-[#E8B4B8]/20">
              <div className="bg-[#FAF1ED]/40 border border-[#E8B4B8]/20 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E8B4B8]/20 border border-[#E8B4B8]/40 flex items-center justify-center text-[#A66D71] text-sm font-bold shadow-sm">
                  {session?.user?.name?.[0]?.toUpperCase() || "A"}
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-semibold text-black truncate">{session?.user?.name || "Admin Owner"}</p>
                  <p className="text-[9px] text-gray-500 font-light truncate">{session?.user?.email}</p>
                </div>
              </div>

              <button
                onClick={() => signOut()}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-red-200 hover:bg-red-50 text-red-650 hover:text-red-700 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer magnetic-btn"
              >
                <LogOut size={13} />
                <span>End Session</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="flex-1 min-w-0 p-6 md:p-10 space-y-8 z-10 max-h-screen overflow-y-auto">
        
        {/* Header Panel */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-[#E8B4B8]/20 pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#A66D71] text-[9px] tracking-[0.3em] uppercase mb-1 font-semibold">
              <Sparkles size={12} />
              <span>Studio Ledger & Control</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-heading capitalize font-normal text-[#2D2D2D]">
              {activeTab === "logs" ? "System Audit Feed" : activeTab === "checklist" ? "Packing Checklist" : `${activeTab} Panel`}
            </h1>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Search Input for relevant tabs */}
            {["bookings", "inquiries", "logs"].includes(activeTab) && (
              <div className="relative flex-1 md:w-64">
                <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8B4B8]/30 rounded-xl text-xs text-[#2D2D2D] placeholder-gray-400 focus:outline-none focus:border-[#E8B4B8]/60 focus:bg-white transition-all shadow-sm"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")} 
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-450 hover:text-black"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            )}
            
            <button
              onClick={fetchData}
              disabled={loading}
              className="p-3 bg-white border border-[#E8B4B8]/25 hover:border-[#E8B4B8]/40 hover:bg-gray-50 rounded-xl text-gray-500 hover:text-black transition-all disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer shadow-sm magnetic-btn"
              title="Refresh ledger data"
            >
              <RefreshCw size={13} className={loading ? "animate-spin text-[#A66D71]" : ""} />
            </button>
          </div>
        </div>

        {/* WORKSPACE CONTENT ROUTER */}
        <div className="space-y-8">
          
          {/* 1. DASHBOARD OVERVIEW TAB */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: "Bookings Handled", value: stats.totalBookings, sub: `${pendingBookings.length} pending`, icon: Briefcase, color: "text-[#A66D71]", bg: "bg-[#E8B4B8]/15" },
                  { label: "Messages / Inbox", value: stats.totalInquiries, sub: "General contact", icon: Inbox, color: "text-[#D4A373]", bg: "bg-[#D4A373]/15" },
                  { label: "System Pageviews", value: stats.pageViews, sub: "Guest & client activities", icon: Activity, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Estimated Guests", value: stats.totalActiveUsers, sub: "Active user sessions", icon: Users, color: "text-purple-600", bg: "bg-purple-55" },
                ].map((card, i) => (
                  <div
                    key={card.label}
                    className="bg-white border border-[#E8B4B8]/20 p-5 md:p-6 rounded-2xl flex flex-col justify-between hover:border-[#E8B4B8]/40 transition-all duration-300 relative group overflow-hidden shadow-sm gsap-reveal"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8B4B8]/5 rounded-full translate-x-8 -translate-y-8 group-hover:scale-125 transition-transform duration-500" />
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">{card.label}</span>
                        <p className="text-[9px] text-gray-400 font-light">{card.sub}</p>
                      </div>
                      <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`}>
                        <card.icon size={14} className={card.color} />
                      </div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-heading font-normal text-[#2D2D2D]">{card.value}</h3>
                  </div>
                ))}
              </div>

              {/* Charts and Goals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Goals */}
                <div className="bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-6 shadow-sm gsap-reveal">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-base font-heading font-normal text-[#2D2D2D]">Deposit Revenue Goal</h3>
                      <p className="text-[10px] text-gray-500 font-light">Security deposits collected (₹1,500 advance per active slot)</p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                      <TrendingUp size={14} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase text-gray-500 tracking-wider">Deposits Captured</span>
                        <h4 className="text-3xl font-heading font-normal text-[#2D2D2D]">
                          ₹{totalRevenue.toLocaleString()} 
                          <span className="text-xs text-gray-400 font-sans font-light"> / ₹{targetRevenueGoal.toLocaleString()}</span>
                        </h4>
                      </div>
                      <span className="text-xs font-semibold text-[#A66D71] font-mono bg-[#E8B4B8]/10 border border-[#E8B4B8]/25 px-2.5 py-1 rounded-lg">
                        {revenueGoalPercentage}%
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="space-y-2">
                      <div className="w-full h-3 bg-gray-105 rounded-full overflow-hidden p-0.5 border border-[#E8B4B8]/15">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] shadow-[0_0_8px_rgba(232,180,184,0.2)] transition-all duration-1000 ease-out"
                          style={{ width: `${revenueGoalPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[9px] text-gray-400 font-light">
                        <span>0 Bookings (₹0)</span>
                        <span>34 Bookings Goal (₹50k)</span>
                      </div>
                    </div>

                    <div className="bg-[#FFF8F5]/80 border border-[#E8B4B8]/25 rounded-2xl p-4 text-xs font-light text-gray-600 leading-relaxed flex gap-3">
                      <Sparkles size={16} className="text-[#A66D71] shrink-0 mt-0.5" />
                      <p>
                        Lumière secures appointments via reservation fees. Cancelled bookings are excluded. Active Count: <span className="font-semibold text-black">{activeBookings.length} bookings</span>. Outstanding balance: <span className="font-semibold text-amber-700">₹{totalPendingBalance.toLocaleString("en-IN")}</span>.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Popular Services distribution */}
                <div className="bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-6 shadow-sm gsap-reveal">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-base font-heading font-normal text-[#2D2D2D]">Service Distribution</h3>
                      <p className="text-[10px] text-gray-500 font-light">Most requested service packages and treatments</p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-[#E8B4B8]/10 flex items-center justify-center text-[#A66D71]">
                      <Sparkles size={14} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    {popularServices.length === 0 ? (
                      <div className="py-12 text-center text-xs text-gray-500 italic">No bookings registered yet to compile distributions.</div>
                    ) : (
                      <div className="space-y-4.5 max-h-[220px] overflow-y-auto pr-2">
                        {popularServices.map((service, idx) => {
                          const percentage = stats.totalBookings > 0 ? (service.count / stats.totalBookings) * 100 : 0;
                          return (
                            <div key={service.name} className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="font-light text-gray-600">{service.name}</span>
                                <span className="font-semibold text-[#A66D71] font-mono">
                                  {service.count} {service.count === 1 ? "slot" : "slots"} ({Math.round(percentage)}%)
                                  </span>
                              </div>
                              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] rounded-full transition-all duration-1000 ease-out" 
                                  style={{ width: `${percentage}%`, transitionDelay: `${idx * 100}ms` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Dashboard Quick Status Check list */}
              <div className="bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-4 shadow-sm gsap-reveal">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h3 className="text-base font-heading font-normal text-[#2D2D2D]">Upcoming Verification Required</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#A66D71] bg-[#E8B4B8]/15 px-2.5 py-1 rounded-md">
                    {pendingBookings.length} Pending
                  </span>
                </div>
                
                {pendingBookings.length === 0 ? (
                  <div className="py-6 text-center text-xs text-gray-500 italic">All client deposit transactions verified and confirmed!</div>
                ) : (
                  <div className="divide-y divide-gray-100 max-h-[300px] overflow-y-auto pr-2">
                    {pendingBookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="py-3 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-light">
                        <div>
                          <p className="font-semibold text-black">{booking.name}</p>
                          <p className="text-[10px] text-gray-500">{booking.service} • {booking.date} at {booking.time}</p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSelectedReceipt({ image: booking.receiptImage, id: booking.transactionId })}
                            className="text-[10px] bg-white hover:bg-gray-55 border border-[#E8B4B8]/30 px-3 py-1.5 rounded-lg text-gray-700 font-medium transition-all cursor-pointer magnetic-btn"
                          >
                            Check Receipt
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(booking.id, "Confirmed")}
                            className="text-[10px] bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] text-white font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-90 cursor-pointer shadow-sm magnetic-btn"
                          >
                            Approve
                          </button>
                        </div>
                      </div>
                    ))}
                    {pendingBookings.length > 5 && (
                      <div className="pt-3 text-center">
                        <button 
                          onClick={() => setActiveTab("bookings")}
                          className="text-[10px] uppercase text-[#A66D71] hover:underline"
                        >
                          View all pending ({pendingBookings.length})
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* 2. APPOINTMENTS VIEW TAB */}
          {activeTab === "bookings" && (
            <div className="bg-white border border-[#E8B4B8]/20 rounded-3xl overflow-hidden shadow-md gsap-reveal">
              {filteredBookings.length === 0 ? (
                <div className="p-20 text-center text-gray-500 text-sm font-light">
                  <Inbox className="mx-auto mb-4 text-gray-400" size={32} />
                  <p>No appointments found matching your filters.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E8B4B8]/20 text-[9px] uppercase tracking-wider text-gray-500 bg-[#FAF1ED]/30">
                        <th className="py-4.5 px-6 font-semibold">Client Details</th>
                        <th className="py-4.5 px-6 font-semibold">Service Package</th>
                        <th className="py-4.5 px-6 font-semibold">Date & Slot</th>
                        <th className="py-4.5 px-6 font-semibold">Location</th>
                        <th className="py-4.5 px-6 font-semibold">UTR Receipt Check</th>
                        <th className="py-4.5 px-6 font-semibold">Payment Details</th>
                        <th className="py-4.5 px-6 font-semibold">Status</th>
                        <th className="py-4.5 px-6 font-semibold text-center">Actions</th>
                        <th className="py-4.5 px-6 font-semibold text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8B4B8]/15">
                      {filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-[#FAF1ED]/10 transition-colors text-xs font-light text-gray-700">
                          {/* Client Details */}
                          <td className="py-4.5 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#FAF1ED] border border-[#E8B4B8]/30 flex items-center justify-center font-bold text-[#A66D71]">
                                {b.name?.[0]?.toUpperCase() || "C"}
                              </div>
                              <div>
                                <p className="font-semibold text-[#2D2D2D]">{b.name}</p>
                                <p className="text-gray-550 text-[10px] font-mono">{b.phone}</p>
                                <p className="text-gray-550 text-[10px] truncate max-w-[150px]">{b.email}</p>
                              </div>
                            </div>
                          </td>
                          
                          {/* Service */}
                          <td className="py-4.5 px-6">
                            <span className="font-medium text-[#A66D71] bg-[#E8B4B8]/15 border border-[#E8B4B8]/20 px-2.5 py-0.5 rounded text-[11px]">
                              {b.service}
                            </span>
                            <p className="text-[9px] text-gray-550 mt-1 font-light">Artist: {b.artist}</p>
                          </td>

                          {/* Schedule */}
                          <td className="py-4.5 px-6">
                            <div className="space-y-0.5">
                              <p className="font-semibold text-black flex items-center gap-1">
                                <CalendarIcon size={10} className="text-[#D4A373]" /> {b.date}
                              </p>
                              <p className="text-gray-550 text-[10px] flex items-center gap-1">
                                <Clock size={10} /> {b.time}
                              </p>
                            </div>
                          </td>

                          {/* Location */}
                          <td className="py-4.5 px-6">
                            <p className="text-black font-medium flex items-center gap-1.5">
                              <MapPin size={11} className="text-gray-500" /> {b.location}
                            </p>
                            <p className="text-gray-555 text-[10px] line-clamp-1 max-w-[160px] pl-4">{b.address}</p>
                          </td>

                          {/* Receipt */}
                          <td className="py-4.5 px-6">
                            <div className="space-y-1">
                              <p className="font-mono text-gray-500 text-[10px]">UTR: {b.transactionId || "None"}</p>
                              {b.receiptImage ? (
                                <button
                                  onClick={() => setSelectedReceipt({ image: b.receiptImage, id: b.transactionId })}
                                  className="bg-[#E8B4B8]/15 hover:bg-[#E8B4B8]/25 border border-[#E8B4B8]/30 text-[#A66D71] font-medium px-2 py-1 rounded text-[9px] uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer magnetic-btn"
                                >
                                  <FileText size={9} /> View Slip
                                </button>
                              ) : (
                                <span className="text-gray-400 italic text-[9px]">No attachment</span>
                              )}
                            </div>
                          </td>

                          {/* Payment Details */}
                          <td className="py-4.5 px-6">
                            <div className="space-y-0.5">
                              <p className="text-emerald-700 font-semibold text-[11px]">
                                Paid: ₹{(b.depositPaid ?? 1500).toLocaleString("en-IN")}
                              </p>
                              <p className="text-amber-700 font-semibold text-[11px]">
                                Pending: ₹{Math.max(0, (b.totalPrice ?? 5000) - (b.depositPaid ?? 1500)).toLocaleString("en-IN")}
                              </p>
                              <p className="text-gray-400 text-[10px] font-light">
                                Total: ₹{(b.totalPrice ?? 5000).toLocaleString("en-IN")}
                              </p>
                            </div>
                          </td>

                          {/* Status badge */}
                          <td className="py-4.5 px-6">
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                              b.status === "Pending" ? "bg-yellow-50 border-yellow-200 text-yellow-700" :
                              b.status === "Confirmed" ? "bg-green-50 border-green-200 text-green-700 shadow-[0_2px_8px_rgba(34,197,94,0.05)]" :
                              b.status === "Completed" ? "bg-purple-50 border-purple-200 text-purple-700" :
                              "bg-red-50 border-red-200 text-red-700"
                            }`}>
                              {b.status}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-4.5 px-6 text-center">
                            <div className="flex items-center justify-center gap-2">
                              {/* Conditional update buttons */}
                              {b.status === "Pending" && (
                                <button
                                  onClick={() => handleUpdateStatus(b.id, "Confirmed")}
                                  disabled={actionLoading}
                                  className="px-2.5 py-1.5 bg-green-50 hover:bg-green-100 border border-green-200 text-green-700 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer shadow-sm magnetic-btn"
                                  title="Confirm advance deposit receipt"
                                >
                                  <Check size={10} /> Confirm
                                </button>
                              )}

                              {b.status === "Confirmed" && (
                                <button
                                  onClick={() => handleUpdateStatus(b.id, "Completed")}
                                  disabled={actionLoading}
                                  className="px-2.5 py-1.5 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer shadow-sm magnetic-btn"
                                  title="Mark appointment as completed"
                                >
                                  <CheckCircle2 size={10} /> Complete
                                </button>
                              )}

                              {["Pending", "Confirmed"].includes(b.status) && (
                                <button
                                  onClick={() => handleUpdateStatus(b.id, "Canceled")}
                                  disabled={actionLoading}
                                  className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-lg transition-colors cursor-pointer shadow-sm magnetic-btn"
                                  title="Cancel booking session"
                                >
                                  <X size={10} />
                                </button>
                              )}

                              {["Completed", "Canceled"].includes(b.status) && (
                                <button
                                  onClick={() => handleUpdateStatus(b.id, "Pending")}
                                  disabled={actionLoading}
                                  className="px-2 py-1 bg-white hover:bg-gray-50 border border-gray-250 text-gray-650 rounded text-[9px] uppercase transition-colors cursor-pointer shadow-sm magnetic-btn"
                                  title="Revert booking status to pending"
                                >
                                  Revert
                                </button>
                              )}

                              {/* Contact Shortcuts */}
                              <div className="h-4 w-px bg-[#E8B4B8]/20 mx-1" />
                              
                              <a
                                href={getWhatsAppLink(b)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 bg-[#FAF1ED]/30 hover:bg-green-50 border border-[#E8B4B8]/20 hover:border-green-200 rounded-lg text-gray-550 hover:text-green-600 transition-colors magnetic-btn"
                                title="Prefilled WhatsApp message"
                              >
                                <MessageSquare size={11} />
                              </a>

                              <a
                                href={getEmailLink(b)}
                                className="p-1.5 bg-[#FAF1ED]/30 hover:bg-[#E8B4B8]/15 border border-[#E8B4B8]/20 hover:border-[#E8B4B8]/40 rounded-lg text-gray-550 hover:text-[#A66D71] transition-colors magnetic-btn"
                                title="Send custom email client message"
                              >
                                <Mail size={11} />
                              </a>
                            </div>
                          </td>

                          {/* Delete */}
                          <td className="py-4.5 px-6 text-right">
                            <button
                              onClick={() => handleAction("deleteBooking", b.id)}
                              disabled={actionLoading}
                              className="p-2 text-gray-400 hover:text-red-650 hover:bg-red-50 rounded-xl transition-all cursor-pointer magnetic-btn"
                            >
                              <Trash2 size={12} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 3. INQUIRIES VIEW TAB */}
          {activeTab === "inquiries" && (
            <div className="bg-white border border-[#E8B4B8]/20 rounded-3xl overflow-hidden shadow-md gsap-reveal">
              {filteredInquiries.length === 0 ? (
                <div className="p-20 text-center text-gray-500 text-sm font-light">
                  <Mail className="mx-auto mb-4 text-gray-400" size={32} />
                  <p>No client messages found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E8B4B8]/20 text-[9px] uppercase tracking-wider text-gray-500 bg-[#FAF1ED]/30">
                        <th className="py-4.5 px-6 font-semibold">Inquirer Details</th>
                        <th className="py-4.5 px-6 font-semibold">Service Choice</th>
                        <th className="py-4.5 px-6 font-semibold">Target Schedule</th>
                        <th className="py-4.5 px-6 font-semibold">Message Inquiry</th>
                        <th className="py-4.5 px-6 font-semibold text-center">Reply Shortcuts</th>
                        <th className="py-4.5 px-6 font-semibold text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8B4B8]/15">
                      {filteredInquiries.map((i) => (
                        <tr key={i.id} className="hover:bg-[#FAF1ED]/10 transition-colors text-xs font-light text-gray-700">
                          <td className="py-4.5 px-6">
                            <p className="font-semibold text-black">{i.name}</p>
                            <p className="text-gray-550 text-[10px]">{i.email}</p>
                            <p className="text-gray-550 text-[10px] font-mono">{i.phone}</p>
                          </td>
                          
                          <td className="py-4.5 px-6 font-medium text-[#A66D71]">
                            {i.service || "General Inquiry"}
                          </td>

                          <td className="py-4.5 px-6">
                            {i.eventDate ? (
                              <div className="space-y-0.5">
                                <p className="font-semibold text-black">{i.eventDate}</p>
                                <p className="text-gray-550 text-[10px]">{i.timeSlot || "Preferred timing"}</p>
                              </div>
                            ) : (
                              <span className="text-gray-400 italic text-[10px]">No date targeted</span>
                            )}
                          </td>

                          <td className="py-4.5 px-6">
                            <p className="text-gray-600 leading-relaxed max-w-sm font-light select-all bg-[#FAF1ED]/20 p-3 rounded-xl border border-[#E8B4B8]/20 font-sans animate-fade-in">
                              {i.message}
                            </p>
                            <p className="text-[9px] text-gray-400 font-light mt-1.5">
                              Submitted: {new Date(i.createdAt).toLocaleString()}
                            </p>
                          </td>

                          <td className="py-4.5 px-6 text-center">
                            <div className="flex items-center justify-center gap-3">
                              <a
                                href={getInquiryWhatsAppLink(i)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 bg-green-55 hover:bg-green-100 border border-green-200 text-green-700 rounded-xl transition-all flex items-center gap-1.5 text-[10px] uppercase font-bold shadow-sm magnetic-btn"
                                title="WhatsApp reply message template"
                              >
                                <MessageSquare size={11} /> WhatsApp
                              </a>
                              
                              <a
                                href={getInquiryEmailLink(i)}
                                className="px-3 py-1.5 bg-[#E8B4B8]/10 hover:bg-[#E8B4B8]/20 border border-[#E8B4B8]/25 text-[#A66D71] rounded-xl transition-all flex items-center gap-1.5 text-[10px] uppercase font-bold shadow-sm magnetic-btn"
                                title="Mail reply message template"
                              >
                                <Mail size={11} /> Email
                              </a>
                            </div>
                          </td>

                          <td className="py-4.5 px-6 text-right">
                            <button
                              onClick={() => handleAction("deleteInquiry", i.id)}
                              disabled={actionLoading}
                              className="p-2 text-gray-400 hover:text-red-650 hover:bg-red-50 rounded-xl transition-colors cursor-pointer magnetic-btn"
                            >
                              <Trash2 size={12} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 4. INTERACTIVE CALENDAR TAB */}
          {activeTab === "calendar" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 gsap-reveal">
              {/* Left Panel: Calendar Grid */}
              <div className="lg:col-span-2 bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-6 shadow-sm">
                {/* Calendar Header Controls */}
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-heading text-black">{monthName} {yearName}</h3>
                    <p className="text-[10px] text-gray-500 font-light">Click a day to view bookings details drawer</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={handlePrevMonth}
                      className="p-2 bg-white hover:bg-gray-50 border border-[#E8B4B8]/25 rounded-xl text-gray-555 hover:text-black transition-all cursor-pointer shadow-sm magnetic-btn"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button 
                      onClick={() => {
                        setCurrentDate(new Date());
                        setSelectedDate(new Date());
                      }}
                      className="text-[10px] uppercase font-bold tracking-wider px-3 bg-white hover:bg-gray-55 border border-[#E8B4B8]/25 rounded-xl text-gray-650 hover:text-black transition-all cursor-pointer shadow-sm magnetic-btn"
                    >
                      Today
                    </button>
                    <button 
                      onClick={handleNextMonth}
                      className="p-2 bg-white hover:bg-gray-55 border border-[#E8B4B8]/25 rounded-xl text-gray-550 hover:text-black transition-all cursor-pointer shadow-sm magnetic-btn"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Weekday Names Header */}
                <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  {weekdayNames.map(wd => (
                    <div key={wd} className="py-2">{wd}</div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-2">
                  {calendarDays.map((cell, idx) => {
                    if (!cell.day) {
                      return <div key={`empty-${idx}`} className="aspect-square bg-transparent rounded-2xl border border-transparent opacity-0" />;
                    }

                    const isSelected = cell.dateStr === selectedDateStr;
                    
                    // Highlight today's date
                    const today = new Date();
                    const isToday = cell.isCurrentMonth && 
                      today.getFullYear() === currentDate.getFullYear() && 
                      today.getMonth() === currentDate.getMonth() && 
                      today.getDate() === cell.day;

                    // Check bookings on this cell day
                    const dayBookings = cell.dateStr ? bookings.filter(b => b.date === cell.dateStr) : [];

                    return (
                      <button
                        key={`day-${cell.day}-${idx}`}
                        disabled={!cell.isCurrentMonth}
                        onClick={() => {
                          if (cell.dateStr) {
                            const [y, m, d] = cell.dateStr.split("-").map(Number);
                            setSelectedDate(new Date(y, m - 1, d));
                          }
                        }}
                        className={`aspect-square rounded-2xl flex flex-col justify-between p-2.5 transition-all relative border outline-none cursor-pointer group magnetic-btn
                          ${!cell.isCurrentMonth 
                            ? "opacity-25 border-transparent pointer-events-none" 
                            : isSelected 
                              ? "bg-gradient-to-br from-[#E8B4B8]/20 to-[#D4A373]/5 border-[#E8B4B8] text-black shadow-inner"
                              : isToday 
                                ? "border-[#D4A373] bg-[#D4A373]/5 text-[#a87440] font-bold"
                                : "border-[#E8B4B8]/10 hover:border-[#E8B4B8]/40 hover:bg-[#FAF1ED]/30 text-gray-700"
                          }`}
                      >
                        <span className={`text-xs font-semibold ${isSelected ? "text-[#A66D71] font-bold" : ""}`}>{cell.day}</span>
                        
                        {/* Booking Indicators */}
                        {dayBookings.length > 0 && (
                          <div className="flex gap-1 justify-center w-full mt-auto">
                            {/* Display separate dots for booking types */}
                            {dayBookings.slice(0, 3).map((b, bIdx) => (
                              <span 
                                key={b.id} 
                                className={`w-1.5 h-1.5 rounded-full ${
                                  b.status === "Pending" ? "bg-amber-450 shadow-[0_0_4px_rgba(245,158,11,0.5)]" :
                                  b.status === "Confirmed" ? "bg-green-450 shadow-[0_0_4px_rgba(34,197,94,0.5)]" :
                                  b.status === "Completed" ? "bg-purple-450" :
                                  "bg-red-450"
                                }`} 
                                title={`${b.name} (${b.service})`}
                              />
                            ))}
                            {dayBookings.length > 3 && (
                              <span className="text-[7px] text-[#A66D71] font-bold font-mono">+{dayBookings.length - 3}</span>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Calendar Legend */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100 text-[9px] uppercase tracking-wider text-gray-500 font-bold justify-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_4px_rgba(245,158,11,0.5)]" />
                    <span>Pending Verification</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_4px_rgba(34,197,94,0.5)]" />
                    <span>Confirmed Slot</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>Completed Treatment</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span>Canceled</span>
                  </div>
                </div>
              </div>

              {/* Right Panel: Day Drawer Details */}
              <div className="bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-sm">
                <div className="space-y-5">
                  {/* Header */}
                  <div className="border-b border-gray-100 pb-4">
                    <span className="text-[9px] uppercase text-[#A66D71] tracking-[0.25em] font-semibold">Appointment List</span>
                    <h3 className="text-base font-heading font-normal text-[#2D2D2D]">
                      {selectedDate.toLocaleDateString("default", { weekday: "long", month: "short", day: "numeric", year: "numeric" })}
                    </h3>
                  </div>

                  {/* Bookings display */}
                  {selectedDayBookings.length === 0 ? (
                    <div className="py-20 text-center text-xs text-gray-400 font-light flex flex-col items-center justify-center gap-3">
                      <CalendarIcon size={24} className="text-gray-300" />
                      <p>No appointments scheduled for this date.</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                      {selectedDayBookings.map((b) => (
                        <div 
                          key={b.id} 
                          className="bg-[#FAF1ED]/20 border border-[#E8B4B8]/20 hover:border-[#E8B4B8]/40 rounded-2xl p-4 space-y-3.5 transition-all"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-[#2D2D2D] text-xs">{b.name}</h4>
                              <p className="text-[10px] text-gray-550 font-mono mt-0.5">{b.time}</p>
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border ${
                              b.status === "Pending" ? "bg-yellow-50 border-yellow-250 text-yellow-700" :
                              b.status === "Confirmed" ? "bg-green-50 border-green-250 text-green-700" :
                              b.status === "Completed" ? "bg-purple-50 border-purple-250 text-purple-700" :
                              "bg-red-50 border-red-250 text-red-700"
                            }`}>
                              {b.status}
                            </span>
                          </div>

                          <div className="space-y-1 text-[10px] text-gray-600 font-light">
                            <p><span className="text-gray-400 font-medium">Service:</span> {b.service}</p>
                            <p>
                              <span className="text-gray-400 font-medium">Payment:</span>{" "}
                              <span className="text-emerald-700 font-semibold">Paid ₹{(b.depositPaid ?? 1500).toLocaleString("en-IN")}</span> |{" "}
                              <span className="text-amber-700 font-semibold">Pending ₹{Math.max(0, (b.totalPrice ?? 5000) - (b.depositPaid ?? 1500)).toLocaleString("en-IN")}</span>
                            </p>
                            <p className="line-clamp-1"><span className="text-gray-400 font-medium">Venue:</span> {b.location} ({b.address})</p>
                            <p><span className="text-gray-400 font-medium">Phone:</span> {b.phone}</p>
                          </div>

                          {/* Drawer Action Links */}
                          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                            <a
                              href={getWhatsAppLink(b)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1.5 bg-green-50 hover:bg-green-100 text-green-750 border border-green-200 text-[9px] uppercase font-bold tracking-wider rounded-lg transition-colors flex items-center gap-1 shadow-sm magnetic-btn"
                            >
                              <MessageSquare size={10} /> Chat
                            </a>
                            <button
                              onClick={() => {
                                setActiveTab("bookings");
                                setSearchQuery(b.name);
                              }}
                              className="px-2.5 py-1.5 bg-white hover:bg-gray-55 text-gray-700 border border-gray-250 text-[9px] uppercase font-bold tracking-wider rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-sm magnetic-btn"
                            >
                              <Search size={10} /> Details
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Footer status summary for selected day */}
                {selectedDayBookings.length > 0 && (
                  <div className="bg-[#FFF8F5] border border-[#E8B4B8]/25 p-3.5 rounded-2xl text-[10px] text-gray-550 font-light flex items-center gap-2">
                    <Sparkles size={12} className="text-[#A66D71] shrink-0" />
                    <p>
                      Total of <span className="font-semibold text-black">{selectedDayBookings.length} sessions</span> booked on this date. Keep track of locations to plan travel schedules!
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 5. COSMETICS CHECKLIST TAB */}
          {activeTab === "checklist" && (
            <div className="space-y-6 gsap-reveal">
              {/* Packing Progress */}
              <div className="bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
                <div className="space-y-1 flex-1">
                  <h3 className="text-base font-heading font-normal text-black">Cosmetics Case Packing Checklist</h3>
                  <p className="text-[10px] text-gray-500 font-light">Cross off products while preparing makeup boxes to ensure no essentials are left behind.</p>
                </div>
                
                {/* Progress Ring / Bar */}
                {(() => {
                  const packedCount = CHECKLIST_ITEMS.filter(item => checklistState[item.id]).length;
                  const totalCount = CHECKLIST_ITEMS.length;
                  const percent = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;
                  return (
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <div className="flex-1 md:w-48 space-y-1">
                        <div className="flex justify-between text-xs font-mono font-medium">
                          <span className="text-gray-500">Packed Progress</span>
                          <span className="text-[#A66D71]">{packedCount} / {totalCount} ({percent}%)</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-[#E8B4B8]/15">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] transition-all duration-350"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                      
                      <button
                        onClick={resetChecklist}
                        className="p-2.5 bg-white hover:bg-red-50 border border-red-200 text-gray-500 hover:text-red-650 rounded-xl transition-all cursor-pointer shadow-sm magnetic-btn"
                        title="Reset checklist"
                      >
                        <RotateCcw size={14} />
                      </button>
                    </div>
                  );
                })()}
              </div>

              {/* Filter and Content Checklist grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Sidebar Category filters */}
                <div className="bg-white border border-[#E8B4B8]/20 p-4 rounded-2xl h-fit space-y-1 shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block mb-2 px-3">Filter Category</span>
                  {["All", "Base & Skin", "Eyes & Brows", "Lips", "Tools & Hygiene"].map(cat => {
                    const count = cat === "All" 
                      ? CHECKLIST_ITEMS.length 
                      : CHECKLIST_ITEMS.filter(i => i.category === cat).length;
                    const isSelected = checklistCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setChecklistCategory(cat)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[11px] tracking-wider uppercase transition-all duration-150 cursor-pointer border magnetic-btn bg-transparent text-gray-500 border-transparent hover:text-black hover:bg-[#FAF1ED]/30"
                        style={isSelected ? { backgroundColor: "#FAF1ED", color: "black", borderColor: "rgba(232,180,184,0.3)", fontWeight: "500", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" } : {}}
                      >
                        <span>{cat}</span>
                        <span className="font-mono text-[9px] bg-[#FAF1ED] px-1.5 py-0.5 rounded text-gray-500 border border-[#E8B4B8]/15">{count}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Checklist grid list */}
                <div className="md:col-span-3 bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-6 shadow-sm">
                  {(() => {
                    const filtered = CHECKLIST_ITEMS.filter(item => 
                      checklistCategory === "All" || item.category === checklistCategory
                    );
                    
                    return (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                          <span className="text-xs text-gray-550 font-semibold uppercase">{checklistCategory} Items</span>
                          <button
                            onClick={() => selectAllChecklist(filtered)}
                            className="text-[10px] uppercase font-bold tracking-wider text-[#A66D71] hover:underline cursor-pointer"
                          >
                            Mark all as Packed
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {filtered.map(item => {
                            const isChecked = !!checklistState[item.id];
                            return (
                              <button
                                key={item.id}
                                onClick={() => toggleChecklistItem(item.id)}
                                className={`w-full flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all duration-200 outline-none cursor-pointer group shadow-sm magnetic-btn
                                  ${isChecked 
                                    ? "bg-[#E8B4B8]/10 border-[#E8B4B8]/40 text-black" 
                                    : "bg-[#FAF1ED]/10 border-[#E8B4B8]/15 text-gray-600 hover:border-[#E8B4B8]/30 hover:bg-[#FAF1ED]/35"}`}
                              >
                                {/* Custom luxury checkbox */}
                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-200 shrink-0
                                  ${isChecked 
                                    ? "bg-gradient-to-r from-[#E8B4B8] to-[#D4A373] border-transparent" 
                                    : "border-gray-300 group-hover:border-[#E8B4B8]"}`}>
                                  {isChecked && <Check size={11} className="text-white font-bold" />}
                                </div>
                                
                                <div className="space-y-0.5">
                                  <span className={`text-xs ${isChecked ? "line-through text-gray-400 font-light" : "font-medium"}`}>
                                    {item.name}
                                  </span>
                                  {checklistCategory === "All" && (
                                    <p className="text-[8px] text-gray-450 uppercase tracking-widest">{item.category}</p>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* 6. SYSTEM LOGS TAB */}
          {activeTab === "logs" && (
            <div className="bg-white border border-[#E8B4B8]/20 p-6 rounded-3xl space-y-6 shadow-sm gsap-reveal">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <div className="space-y-0.5">
                  <h3 className="text-base font-heading font-normal text-black font-serif">Audit Logs Stream</h3>
                  <p className="text-[10px] text-gray-550 font-light">Audit trail of security and operations actions on the Lumière portal</p>
                </div>
                
                <button
                  onClick={() => handleAction("clearLogs")}
                  disabled={actionLoading || filteredLogs.length === 0}
                  className="text-[10px] uppercase font-bold tracking-wider text-red-500 hover:bg-red-550/10 px-3.5 py-2 rounded-xl border border-red-200 transition-all disabled:opacity-40 cursor-pointer shadow-sm magnetic-btn"
                >
                  Wipe History
                </button>
              </div>
              
              {filteredLogs.length === 0 ? (
                <div className="py-16 text-center text-gray-450 text-sm font-light italic">No activity logs recorded.</div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 divide-y divide-gray-100">
                  {filteredLogs.map((log) => (
                    <div key={log.id} className="pt-4 text-xs flex flex-col sm:flex-row justify-between items-start gap-4 font-light text-gray-650">
                      <div className="space-y-1.5">
                        <div className="flex items-center flex-wrap gap-2.5">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase border ${
                            log.action === "BOOKING_CREATED" ? "bg-[#E8B4B8]/10 border-[#E8B4B8]/20 text-[#A66D71]" :
                            log.action === "LOGIN" ? "bg-purple-50 border-purple-200 text-purple-700" :
                            log.action === "STATUS_UPDATED" ? "bg-green-50 border-green-200 text-green-700" :
                            log.action === "EMAIL_SENT" ? "bg-blue-50 border-blue-200 text-blue-700" :
                            "bg-gray-100 border-gray-200 text-gray-600"
                          }`}>
                            {log.action}
                          </span>
                          <span className="font-semibold text-black">{log.userEmail || "Anonymous Visitor"}</span>
                        </div>
                        <p className="text-gray-650 font-light pl-0.5">{log.details}</p>
                      </div>
                      
                      <span className="text-[10px] text-gray-500 font-light flex items-center gap-1.5 shrink-0 pt-0.5">
                        <Clock size={11} className="text-gray-450" /> 
                        {new Date(log.createdAt).toLocaleTimeString()} • {new Date(log.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          
        </div>
      </main>

      {/* Lightbox Receipt View Modal */}
      <AnimatePresence>
        {selectedReceipt && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedReceipt(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E8B4B8]/30 p-6 rounded-3xl max-w-lg w-full flex flex-col items-center shadow-2xl relative text-black"
            >
              <h3 className="text-base font-heading mb-1 text-center text-[#2D2D2D]">Security Deposit Receipt</h3>
              <p className="text-[10px] font-mono text-[#A66D71] mb-6 font-semibold select-all bg-[#E8B4B8]/10 border border-[#E8B4B8]/25 px-3 py-1.5 rounded-lg">
                UTR: {selectedReceipt.id || "Not Provided"}
              </p>
              
              <div className="w-full max-h-[55vh] overflow-hidden rounded-2xl border border-gray-100 bg-black flex items-center justify-center">
                {selectedReceipt.image ? (
                  <img
                    src={selectedReceipt.image}
                    alt="UPI payment slip attachment screenshot"
                    className="max-w-full max-h-[55vh] object-contain"
                  />
                ) : (
                  <div className="py-20 text-center text-xs text-gray-455 italic">No receipt slip attached.</div>
                )}
              </div>
              
              <button
                onClick={() => setSelectedReceipt(null)}
                className="mt-6 border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors cursor-pointer magnetic-btn"
              >
                Close View
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success/Error Toast notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-md shadow-lg ${
              toast.type === "success" 
                ? "bg-white/95 border-green-200 text-green-700 shadow-[0_4px_12px_rgba(34,197,94,0.08)]" 
                : "bg-white/95 border-red-200 text-red-700 shadow-[0_4px_12px_rgba(239,68,68,0.08)]"
            }`}
          >
            {toast.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="text-xs font-semibold uppercase tracking-wider">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
