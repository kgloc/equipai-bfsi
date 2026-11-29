import Image from "next/image";

const links = {
  Services: ["BFSI Applications", "AI Agents", "Process Automation", "Analytics", "Dashboards", "Digital Transformation", "DIY Journey"],
  Solutions: ["Credit Intelligence", "Risk & Compliance", "Market Dashboards", "Regulatory Reporting", "Portfolio Analytics"],
  Industries: ["Commercial Banks", "NBFCs", "AMCs & Brokerages", "Fintech & Payments", "Insurance", "Capital Markets"],
  Company: ["About EquipAI", "MSME Platform", "Healthcare Platform", "Contact Us"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        {/* Top */}
        <div className="grid md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="EquipAI" className="w-8 h-8 rounded-lg" />
              <div>
                <div className="text-white font-bold text-sm leading-none">Equip<span className="text-blue-400">AI</span></div>
                <div className="text-[10px] text-slate-600 tracking-widest uppercase">BFSI</div>
              </div>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed mb-4">
              AI-native platform for Indian BFSI — built by finance and AI experts.
            </p>
            <a href="mailto:bfsi@equipai.in" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
              bfsi@equipai.in
            </a>
          </div>

          {/* Nav links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <div className="text-white font-semibold text-xs uppercase tracking-widest mb-4">{heading}</div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© 2025 EquipAI Technologies. AI Solutions for Indian BFSI. Made in India 🇮🇳</p>
          <div className="flex gap-6 text-xs text-slate-600">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="https://equipai-msme.vercel.app" className="hover:text-slate-400 transition-colors">MSME Platform</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
