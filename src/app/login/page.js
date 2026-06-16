"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, Sparkles, ArrowRight } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError("");
    try {
      const result = await signIn("google", { callbackUrl: "/" });
      if (result?.error) {
        setError("Google sign-in failed. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: formData.email,
        password: formData.password,
        callbackUrl: "/",
      });

      if (result?.error) {
        // Handle credential provider errors or custom thrown errors
        setError("Invalid email or password.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#0a0a0a" }}>
      {/* ─── Left Panel ─── */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col items-center justify-center">
        {/* Background gradient */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(135deg, #1a0a0e 0%, #2d0f1a 40%, #1a0a2e 100%)"
        }} />

        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl animate-pulse"
          style={{ background: "radial-gradient(circle, #E8B4B8, transparent)" }} />
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full opacity-15 blur-3xl animate-pulse"
          style={{ background: "radial-gradient(circle, #D4A373, transparent)", animationDelay: "1s" }} />
        <div className="absolute top-2/3 left-1/3 w-40 h-40 rounded-full opacity-10 blur-2xl animate-pulse"
          style={{ background: "radial-gradient(circle, #c084fc, transparent)", animationDelay: "2s" }} />

        {/* Floating sparkles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300 opacity-40"
            style={{
              left: `${15 + i * 10}%`,
              top: `${10 + (i % 4) * 20}%`,
              fontSize: `${8 + (i % 3) * 4}px`
            }}
            animate={{ y: [-8, 8, -8], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          >
            ✦
          </motion.div>
        ))}

        {/* Content */}
        <div className="relative z-10 text-center px-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="flex items-center justify-center gap-2 mb-8">
              <Sparkles size={18} style={{ color: "#E8B4B8" }} />
              <span className="uppercase tracking-[0.3em] text-xs font-light" style={{ color: "#E8B4B8" }}>
                Lumière Beauty Studio
              </span>
              <Sparkles size={18} style={{ color: "#E8B4B8" }} />
            </div>

            <h2 className="text-6xl font-heading leading-tight mb-6" style={{ color: "#FFF8F5" }}>
              Beauty is an
              <br />
              <span style={{
                background: "linear-gradient(135deg, #E8B4B8, #D4A373)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                Art Form.
              </span>
            </h2>

            <p className="text-base font-light leading-relaxed max-w-xs mx-auto" style={{ color: "rgba(255,248,245,0.55)" }}>
              Sign in to manage your bookings, explore exclusive offers, and continue your luxury beauty journey.
            </p>

            {/* Testimonial card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 p-6 rounded-2xl text-left"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(232,180,184,0.15)",
                backdropFilter: "blur(10px)"
              }}
            >
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "#D4A373" }}>★</span>
                ))}
              </div>
              <p className="text-sm font-light italic mb-4" style={{ color: "rgba(255,248,245,0.7)" }}>
                "Lumière transformed my wedding look completely. Absolutely breathtaking artistry!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                  style={{ background: "linear-gradient(135deg, #E8B4B8, #D4A373)", color: "#1a0a0e" }}>
                  A
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: "#FFF8F5" }}>Ayesha M.</p>
                  <p className="text-xs" style={{ color: "rgba(255,248,245,0.4)" }}>Bridal Client</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ─── Right Form Panel ─── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16"
        style={{ background: "#0f0f0f" }}>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2 mb-12 group">
            <span className="text-2xl font-heading tracking-widest" style={{ color: "#E8B4B8" }}>
              Lumière
            </span>
            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1" style={{ color: "#E8B4B8" }} />
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl font-heading mb-2" style={{ color: "#FFF8F5" }}>
              Welcome back
            </h1>
            <p className="text-sm font-light" style={{ color: "rgba(255,248,245,0.45)" }}>
              Don't have an account?{" "}
              <Link href="/signup" className="hover:underline transition-colors" style={{ color: "#E8B4B8" }}>
                Create one free
              </Link>
            </p>
          </div>

          {/* Admin Ledger Link */}
          <div className="mb-6 p-4 rounded-xl border border-[#E8B4B8]/20 bg-[#E8B4B8]/5 flex items-center justify-between">
            <div className="text-left">
              <p className="text-xs font-semibold text-white">Administrator Access?</p>
              <p className="text-[10px] text-gray-400 font-light">Go directly to the secure dashboard ledger.</p>
            </div>
            <Link 
              href="/admin" 
              className="bg-[#E8B4B8]/15 hover:bg-[#E8B4B8]/30 border border-[#E8B4B8]/20 text-[#E8B4B8] font-bold text-[10px] uppercase tracking-wider px-4 py-2 rounded-lg transition-all"
            >
              Admin Portal
            </Link>
          </div>

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 px-4 py-3 rounded-lg text-sm"
              style={{ background: "rgba(232,100,100,0.1)", border: "1px solid rgba(232,100,100,0.3)", color: "#f87171" }}
            >
              {error}
            </motion.div>
          )}

          {/* Google Sign-In */}
          <motion.button
            id="google-signin-btn"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-medium text-sm transition-all duration-300 mb-6 relative overflow-hidden group"
            style={{
              background: googleLoading ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#FFF8F5",
              cursor: googleLoading ? "not-allowed" : "pointer"
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "rgba(255,255,255,0.04)" }} />
            {googleLoading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )}
            {googleLoading ? "Signing in..." : "Continue with Google"}
          </motion.button>

          {/* Divider */}
          <div className="relative flex items-center gap-4 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
            <span className="text-xs tracking-wider uppercase" style={{ color: "rgba(255,248,245,0.3)" }}>
              or with email
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Email form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,248,245,0.3)" }} />
              <input
                type="email" name="email" value={formData.email} onChange={handleChange}
                placeholder="Email address" required
                className="w-full pl-11 pr-4 py-4 rounded-xl text-sm transition-all duration-300 outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#FFF8F5",
                  caretColor: "#E8B4B8"
                }}
                onFocus={e => e.target.style.borderColor = "rgba(232,180,184,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>

            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,248,245,0.3)" }} />
              <input
                type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange}
                placeholder="Password" required
                className="w-full pl-11 pr-12 py-4 rounded-xl text-sm transition-all duration-300 outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#FFF8F5",
                  caretColor: "#E8B4B8"
                }}
                onFocus={e => e.target.style.borderColor = "rgba(232,180,184,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: "rgba(255,248,245,0.3)" }}
                onMouseEnter={e => e.target.style.color = "#E8B4B8"}
                onMouseLeave={e => e.target.style.color = "rgba(255,248,245,0.3)"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded accent-pink-300" />
                <span className="text-xs font-light" style={{ color: "rgba(255,248,245,0.45)" }}>
                  Remember me
                </span>
              </label>
              <Link href="/forgot-password" className="text-xs hover:underline transition-colors" style={{ color: "#E8B4B8" }}>
                Forgot password?
              </Link>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.99 }}
              className="w-full py-4 rounded-xl text-sm font-medium tracking-widest uppercase mt-2 transition-all duration-300 flex items-center justify-center gap-2"
              style={{
                background: loading
                  ? "rgba(232,180,184,0.4)"
                  : "linear-gradient(135deg, #E8B4B8, #D4A373)",
                color: "#1a0a0e",
                cursor: loading ? "not-allowed" : "pointer"
              }}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-[#1a0a0e]/30 border-t-[#1a0a0e] rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={14} /></>
              )}
            </motion.button>
          </form>

          {/* Footer note */}
          <p className="mt-8 text-center text-xs font-light" style={{ color: "rgba(255,248,245,0.2)" }}>
            By signing in, you agree to our{" "}
            <Link href="/privacy" className="hover:underline" style={{ color: "rgba(232,180,184,0.5)" }}>Privacy Policy</Link>
            {" "}and{" "}
            <Link href="/terms" className="hover:underline" style={{ color: "rgba(232,180,184,0.5)" }}>Terms of Service</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
