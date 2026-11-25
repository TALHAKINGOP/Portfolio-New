import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronDown, ChevronUp } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/portfolioData';

export const ReviewsFAQ: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is included in the 11,999 PKR Starter Package?",
      answer: "You get A-Z Custom Logo Design (3 concepts), complete Brand Guidelines (color palette, typography rules, logo usage), Full Branding Kit, and 14 high-converting monthly social media posts (feed & story designs). All source files (AI, PSD, SVG, PNG, PDF) are included with 3 revision rounds."
    },
    {
      question: "What is Hypermotion with Voiceover?",
      answer: "Hypermotion with Voiceover is a premium motion graphics ad format combining fast-paced kinetic typography, 3D camera sweeps, and high-energy transitions perfectly synchronized with studio-recorded professional voiceover and custom sound effects."
    },
    {
      question: "How do I place an order and start?",
      answer: "Click the 'Order on WhatsApp' or 'i Want to Chat' button on any package. It will immediately open WhatsApp with your chosen package pre-filled. We discuss your brand details, and I begin your sprint right away!"
    },
    {
      question: "What payment methods do you accept in Pakistan and globally?",
      answer: "For Pakistani clients, I accept Bank Transfer (Raast / All major banks), EasyPaisa, and JazzCash. For international clients, I accept Wise, Payoneer, Wire, and Crypto (USDT)."
    },
    {
      question: "How fast is the turnaround time?",
      answer: "Initial logo concepts and design drafts are delivered within 3-5 business days. Revisions are completed within 24 hours. Rush 24-48h delivery is available on request."
    }
  ];

  return (
    <section id="reviews" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-20">
        {/* 1. Client Reviews */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#888] block mb-2 font-bold">
              [ SOCIAL PROOF &bull; CLIENT FEEDBACK ]
            </span>
            <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
              CLIENT REVIEWS
            </h2>
            <div className="flex items-center justify-center gap-1 mt-3 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="font-mono text-xs text-[#666] ml-2 font-semibold">5.0 Star Average from 80+ Clients</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] flex flex-col justify-between hover:border-black transition-colors"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-inter text-xs sm:text-sm text-[#444] leading-relaxed italic mb-6">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#eee]">
                  <h4 className="font-host-grotesk font-bold text-sm text-black">
                    {review.name}
                  </h4>
                  <span className="text-[11px] font-mono text-[#777] block">
                    {review.role} &bull; {review.country}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-600 font-semibold mt-1 block">
                    Project: {review.project}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Frequently Asked Questions */}
        <div className="max-w-3xl mx-auto pt-10">
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#888] block mb-2 font-bold">
              [ TRANSPARENCY &bull; FAQ ]
            </span>
            <h2 className="font-big-shoulders text-4xl sm:text-6xl font-black uppercase text-black tracking-tight leading-none">
              FREQUENTLY ASKED
            </h2>
          </div>

          <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                  >
                    <span className="font-host-grotesk font-bold text-base sm:text-lg text-black group-hover:text-[#00bdf1] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#f0f0f0] border border-[#ddd] flex items-center justify-center text-black flex-shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 text-xs sm:text-sm text-[#555] font-inter leading-relaxed pr-8"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
