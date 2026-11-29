"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services",     href: "#services"      },
  { label: "Loan Journey", href: "#loan-journey"  },
  { label: "Solutions",    href: "#solutions"     },
  { label: "Industries",   href: "#industries"    },
  { label: "Contact",      href: "#contact"       },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.replace("#", ""));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(id); }, { threshold: 0.3 });
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
          : "bg-white border-b border-slate-100"
      }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="EquipAI BFSI" className="w-9 h-9 rounded-xl shadow-md shadow-blue-500/15" />
          <div>
            <span className="text-slate-900 font-bold text-base tracking-tight block leading-none">Equip<span className="text-blue-600">AI</span></span>
            <span className="text-[10px] text-slate-400 tracking-widest uppercase">BFSI Platform</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => {
            const isActive = active === l.href.replace("#", "");
            return (
              <a key={l.label} href={l.href}
                className={`text-sm font-medium transition-colors relative group ${isActive ? "text-blue-600" : "text-slate-500 hover:text-slate-900"}`}>
                {l.label}
                <span className={`absolute -bottom-0.5 left-0 h-0.5 bg-blue-600 rounded-full transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex gap-3 items-center">
          <a href="tel:+919999999999" className="text-sm text-slate-500 hover:text-slate-900 transition-colors font-medium">+91 99999 99999</a>
          <a href="#contact" className="px-5 py-2 text-sm font-semibold text-white rounded-lg bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20">
            Book Demo
          </a>
        </div>

        <button className="md:hidden text-slate-500" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100">
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                  className={`text-sm font-medium transition-colors ${active === l.href.replace("#","") ? "text-blue-600" : "text-slate-600 hover:text-slate-900"}`}>
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)}
                className="text-center px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-blue-600">Book Demo</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
