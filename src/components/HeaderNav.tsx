import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ArrowUpRight, Menu, X, ShieldCheck } from 'lucide-react';

interface HeaderNavProps {
  onSelectSection: (sectionId: string) => void;
  onOpenChat: () => void;
  onOpenAdmin?: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onSelectSection,
  onOpenChat,
  onOpenAdmin
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Projects', id: 'projects' },
    { label: 'Services', id: 'services' },
    { label: 'Process', id: 'process' },
    { label: 'Packages', id: 'packages', badge: '11,999 PKR' },
    { label: 'About', id: 'about' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
  };

  return (
    <header className="sticky top-3 z-50 w-full px-4 sm:px-6 select-none transition-all">
      {/* iPhone style Floating Frosted Glass Bar */}
      <div className="max-w-6xl mx-auto ios-glass rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-[0_10px_35px_-5px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
        {/* Left: Brand Monogram & Name matching user image */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
        >
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-host-grotesk font-black text-xs shadow-md group-hover:bg-[#00bdf1] group-hover:text-black transition-colors">
            TZ
          </div>
          <div className="flex flex-col">
            <span className="font-host-grotesk font-bold text-sm tracking-tight text-black group-hover:text-[#00bdf1] transition-colors leading-tight">
              Talha Zain
            </span>
            <span className="text-[10px] font-mono text-[#666] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              Pakistan &bull; Graphic Designer
            </span>
          </div>
        </button>

        {/* Center: Desktop Nav Items with iOS pill feel */}
        <nav className="hidden md:flex items-center gap-1 bg-black/[0.04] p-1 rounded-full border border-black/[0.05]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="px-4 py-1.5 rounded-full text-xs font-host-grotesk font-medium tracking-wide text-[#444] hover:text-black hover:bg-white hover:shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="text-[9px] font-mono bg-emerald-500/15 text-emerald-700 px-1.5 py-0.5 rounded-full border border-emerald-400/40 font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Right: CTA button with iOS glass reflection & cyan accent */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onOpenChat}
            className="flex items-center gap-2 bg-black text-white font-host-grotesk font-bold text-xs sm:text-sm px-5 py-2 rounded-full hover:bg-[#00bdf1] hover:text-black transition-all transform hover:scale-105 cursor-pointer shadow-md hover:shadow-lg"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span>i Want to Chat</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-black/5 border border-black/10 text-black cursor-pointer hover:bg-black/10 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer (iPhone glass style) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="md:hidden mt-2 max-w-6xl mx-auto ios-glass rounded-2xl p-4 shadow-xl flex flex-col gap-2"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left py-2.5 px-3 text-sm font-host-grotesk text-[#333] hover:text-black hover:bg-black/5 rounded-xl transition-colors flex items-center justify-between"
              >
                <span className="font-semibold">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="mt-2 w-full py-3 bg-black text-white font-host-grotesk font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>i Want to Chat (WhatsApp / Call)</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
