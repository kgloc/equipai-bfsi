import { Zap } from "lucide-react";
export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-bold text-sm">Equip<span className="text-blue-400">AI</span> <span className="text-slate-500">BFSI</span></span>
        </div>
        <p className="text-slate-600 text-xs">© 2024 EquipAI. AI Solutions for Indian BFSI. Made in India 🇮🇳</p>
        <div className="flex gap-5 text-xs text-slate-600">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms</a>
          <a href="https://equipai.in" className="hover:text-slate-400 transition-colors">Main Site</a>
        </div>
      </div>
    </footer>
  );
}
