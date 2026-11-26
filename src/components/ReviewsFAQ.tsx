import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/portfolioData';

export const ReviewsFAQ: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does Pakistan vs International pricing work?",
      answer: "We operate two dedicated pricing markets: local affordable PKR rates for clients in Pakistan, and USD-based international pricing for global clients (with live approximate GBP and AED conversions; final international invoicing is in USD)."
    },
    {
      question: "What is Hypermotion with Voiceover?",
      answer: "Hypermotion with Voiceover is a short-form motion graphics format combining kinetic typography, 3D camera movement, and tight transitions synced to a studio voiceover and custom sound effects."
    },
    {
      question: "How do I start a project?",
      answer: "Click Start a Project or select any package to open WhatsApp with your chosen details pre-filled. After a brief alignment on goals and references, production starts immediately."
    },
    {
      question: "Which payment methods do you accept?",
      answer: "In Pakistan: Raast, Bank Transfer, EasyPaisa, and JazzCash. Internationally: Wise, Payoneer, Stripe, and USDT."
    },
    {
      question: "What is the typical turnaround time?",
      answer: "Initial concepts are delivered within 3 to 5 business days, with revisions completed within 24 hours. Express 24 to 48 hour delivery is available for urgent campaigns."
    }
  ];

  return (
    <section id="reviews" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-24">
        {/* 1. Editorial Client Testimonials */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b border-[#e5e5e5]">
            <div>
              <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-2">
                Testimonials
              </span>
              <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
                CLIENT NOTES
              </h2>
            </div>
            <span className="text-xs sm:text-sm font-inter text-[#666] mt-3 sm:mt-0">
              Feedback from founders and creators across Pakistan, UK, and US.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#e5e5e5] rounded-3xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5] bg-white">
            {CLIENT_REVIEWS.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="p-7 sm:p-8 flex flex-col justify-between bg-white"
              >
                <div>
                  <span className="font-host-grotesk text-xs font-medium text-[#999] tabular-nums block mb-6">
                    0{idx + 1}
                  </span>
                  <p className="font-inter text-sm text-[#262626] leading-relaxed mb-8">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-5 border-t border-[#f0f0f0]">
                  <h4 className="font-host-grotesk font-semibold text-sm text-black">
                    {review.name}
                  </h4>
                  <span className="text-xs font-inter text-[#737373] block mt-0.5">
                    {review.role} &middot; {review.country}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Split Editorial FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-4">
          <div className="lg:col-span-4">
            <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-2">
              Questions
            </span>
            <h2 className="font-big-shoulders text-4xl sm:text-6xl font-black uppercase text-black tracking-tight leading-none">
              FAQ
            </h2>
            <p className="font-inter text-xs sm:text-sm text-[#666] mt-3 leading-relaxed">
              Common questions around deliverables, file formats, payment options, and timelines.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                  >
                    <span className="font-host-grotesk font-semibold text-sm sm:text-base text-black group-hover:text-[#00bdf1] transition-colors">
                      {faq.question}
                    </span>
                    <span className="text-[#737373] group-hover:text-black transition-colors flex-shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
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
