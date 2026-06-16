"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, User, HelpCircle, Loader2 } from "lucide-react";

const SUGGESTIONS = [
  "How do I book step-by-step?",
  "What is the Signature Look Quiz?",
  "How to prepare my skin?",
  "View Price Catalog",
  "About Mubashira's background",
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! ✨ I am your virtual beauty consultant for Lumière Beauty Studio.\n\nI can guide you step-by-step through our booking process, help you choose your makeup style via our Signature Quiz, track your Bridal Skincare Checklist, or detail our pricing. What can I clarify for you today?",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend) => {
    const queryText = textToSend || inputVal;
    if (!queryText.trim()) return;

    if (!textToSend) {
      setInputVal("");
    }

    const updatedMessages = [...messages, { role: "user", content: queryText }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();
      if (data.success && data.content) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "I'm sorry, I encountered an error. Please contact Mubashira directly on WhatsApp at +91 9137442271." },
        ]);
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Unable to connect to the server. Please check your internet connection." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {/* Chat Widget Panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-[335px] sm:w-[380px] h-[520px] bg-white/95 backdrop-blur-md border border-[#E8B4B8]/40 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(166,109,113,0.18)] flex flex-col justify-between mb-4 relative"
          >
            {/* Elegant Header with Luxury Rose Gold Gradient */}
            <div className="bg-gradient-to-r from-[#FAF1ED] via-[#F8EDEB] to-white px-5 py-4 border-b border-[#E8B4B8]/25 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FAF1ED] border border-[#E8B4B8]/40 flex items-center justify-center text-[#A66D71] relative shadow-inner">
                  <Sparkles size={16} className="animate-pulse" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#2D2D2D] tracking-wide">Lumière AI Stylist</h4>
                  <p className="text-[9px] text-[#A66D71] tracking-widest uppercase font-medium">Bespoke Concierge</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-[#FAF1ED] flex items-center justify-center text-gray-400 hover:text-[#A66D71] transition-all cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin select-text bg-[#FFFBF9]/40">
              {messages.map((msg, index) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <div key={index} className={`flex items-start gap-2.5 ${!isAssistant && "flex-row-reverse"}`}>
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[10px] border shadow-sm ${
                      isAssistant
                        ? "bg-[#FAF1ED] border-[#E8B4B8]/30 text-[#A66D71]"
                        : "bg-dark border-dark text-white"
                    }`}>
                      {isAssistant ? <Sparkles size={12} /> : <User size={12} />}
                    </div>
                    <div className={`max-w-[78%] rounded-2xl px-4 py-3.5 text-[11px] leading-relaxed shadow-sm ${
                      isAssistant
                        ? "bg-white text-dark border-l-4 border-l-[#A66D71] border-y border-r border-gray-100 rounded-tl-none font-light"
                        : "bg-gradient-to-tr from-[#A66D71] to-[#C88E92] text-white border border-[#A66D71]/20 rounded-tr-none font-normal"
                    }`}>
                      {msg.content.split("\n").map((line, lIdx) => (
                        <p key={lIdx} className={lIdx > 0 ? "mt-1.5" : ""}>
                          {line.startsWith("✨") || line.startsWith("1️⃣") || line.startsWith("2️⃣") || line.startsWith("3️⃣") || line.startsWith("4️⃣") || line.startsWith("5️⃣") || line.startsWith("6️⃣") || line.startsWith("📌") || line.startsWith("🌸") || line.startsWith("❌") || line.startsWith("🛡️") ? (
                            <span className="font-medium">{line}</span>
                          ) : (
                            line
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full shrink-0 bg-[#FAF1ED] border border-[#E8B4B8]/30 text-[#A66D71] flex items-center justify-center shadow-sm">
                    <Loader2 size={12} className="animate-spin" />
                  </div>
                  <div className="bg-white text-gray-500 rounded-2xl border-l-4 border-l-[#A66D71] border-y border-r border-gray-100 rounded-tl-none px-4 py-3 text-[11px] flex items-center gap-1 font-light shadow-sm">
                    Stylist is typing
                    <span className="animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Chips & Input */}
            <div className="p-3.5 border-t border-[#E8B4B8]/15 space-y-3 shrink-0 bg-white">
              {/* Suggestions list (only shown if loading isn't active) */}
              {!isLoading && (
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none scroll-smooth">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSend(s)}
                      className="shrink-0 bg-[#FAF1ED]/30 hover:bg-[#FAF1ED]/70 hover:border-[#E8B4B8]/50 border border-[#E8B4B8]/20 rounded-full px-3.5 py-2 text-[10px] text-[#A66D71] font-medium transition-all duration-300 hover:-translate-y-[1px] cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2.5 items-center"
              >
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask for step-by-step guides..."
                  className="flex-grow bg-[#FAF1ED]/20 border border-gray-200 hover:border-gray-300 focus:border-[#A66D71] focus:ring-1 focus:ring-[#A66D71] rounded-full px-4 py-2.5 text-xs focus:outline-none text-dark transition-all placeholder:text-gray-400 font-light"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputVal.trim()}
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#A66D71] to-[#E8B4B8] hover:shadow-md hover:scale-105 text-white flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:scale-100 shrink-0 cursor-pointer shadow-sm"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble Button Redesigned with Rose Gold Gradient */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#A66D71] to-[#E8B4B8] hover:from-[#955D61] hover:to-[#D8A3A7] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(166,109,113,0.35)] relative transition-all duration-300 cursor-pointer hover:scale-105 border border-[#E8B4B8]/30 group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center relative"
            >
              <MessageSquare size={20} />
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-white text-[#A66D71] text-[8px] font-bold rounded-full flex items-center justify-center shadow-sm border border-[#E8B4B8]/35 animate-bounce">
                ✨
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
