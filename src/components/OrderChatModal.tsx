import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Copy, Check, Send, ArrowUpRight, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TALHA_INFO, PackageItem } from '../data/portfolioData';
import { buildWhatsAppUrl } from '../data/pricingData';
import { useCountry } from '../context/CountryContext';
import { saveMessage, trackAnalyticsEvent } from '../lib/supabase';

interface OrderChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: PackageItem | null;
  customSubject?: string;
}

export const OrderChatModal: React.FC<OrderChatModalProps> = ({
  isOpen,
  onClose,
  selectedPackage,
  customSubject
}) => {
  const { country } = useCountry();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phoneOrEmail: '',
    service: selectedPackage ? selectedPackage.name : (customSubject || 'YouTube Thumbnail Design'),
    message: ''
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: selectedPackage ? selectedPackage.name : (customSubject || 'YouTube Thumbnail Design'),
    }));
  }, [selectedPackage, customSubject]);

  const defaultWhatsappMessage = selectedPackage
    ? selectedPackage.whatsappMessage
    : customSubject
    ? `Hello! I'm reaching out from ${country.flag} ${country.name} (${country.marketLabel}) regarding: ${customSubject}. Please share the details.`
    : `Hello! I'm reaching out from ${country.flag} ${country.name} (${country.marketLabel}) to discuss a graphic design project.`;

  const whatsappUrl = buildWhatsAppUrl(defaultWhatsappMessage);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(TALHA_INFO.email);
    setCopiedEmail(true);
    confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(TALHA_INFO.whatsappNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Save inquiry to Supabase / LocalStorage for the Admin Inbox
    await saveMessage({
      name: formData.name || 'Anonymous Client',
      contact: formData.phoneOrEmail || 'Not provided',
      subject: formData.service || (selectedPackage ? selectedPackage.name : 'Custom Inquiry'),
      message: formData.message || 'Client initiated chat via portfolio modal.'
    });

    trackAnalyticsEvent('whatsapp_click', formData.service);

    setFormSubmitted(true);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 } });

    // Open WhatsApp pre-filled with the client's information
    const textMsg = `Hello Talha! I'm ${formData.name || 'a client'}.\n• Country: ${country.flag} ${country.name} (${country.currency})\n• Inquiry: ${formData.service}\n• Contact: ${formData.phoneOrEmail}\n• Message: ${formData.message}`;
    const directWaUrl = buildWhatsAppUrl(textMsg);
    
    setTimeout(() => {
      window.open(directWaUrl, '_blank');
      setFormSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-white border border-[#e5e5e5] rounded-3xl p-6 sm:p-8 text-black z-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#eee]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-xs uppercase text-[#777] font-semibold">
                  Talha Zain &bull; Available for Orders
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#f0f0f0] border border-[#ddd] flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title */}
            <div className="my-6">
              <span className="text-xs font-mono text-black font-bold uppercase tracking-wider block mb-1">
                {selectedPackage ? 'ORDER PACKAGE' : 'START A PROJECT'}
              </span>
              <h3 className="font-big-shoulders text-3xl sm:text-4xl font-black uppercase text-black">
                {selectedPackage ? selectedPackage.name : "Let's Chat on WhatsApp"}
              </h3>
              {selectedPackage && (
                <div className="mt-2 inline-block font-big-shoulders text-2xl text-emerald-800 bg-emerald-50 px-3 py-0.5 rounded-lg border border-emerald-300 font-bold">
                  {selectedPackage.pricePkr}
                </div>
              )}
            </div>

            {/* Direct Instant WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-4 rounded-2xl bg-emerald-500 text-black font-host-grotesk font-black text-base uppercase tracking-wider hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/20 mb-6 group cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>Instant Chat on WhatsApp</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            {/* Quick Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <button
                onClick={handleCopyEmail}
                className="p-3 rounded-xl bg-[#fafafa] border border-[#e5e5e5] hover:border-black transition-colors flex items-center justify-between text-left cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#888] block uppercase">Direct Email</span>
                  <span className="text-xs font-mono text-black font-semibold">{TALHA_INFO.email}</span>
                </div>
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#888]" />}
              </button>

              <button
                onClick={handleCopyPhone}
                className="p-3 rounded-xl bg-[#fafafa] border border-[#e5e5e5] hover:border-black transition-colors flex items-center justify-between text-left cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#888] block uppercase">WhatsApp Number</span>
                  <span className="text-xs font-mono text-black font-semibold">{TALHA_INFO.whatsappNumber}</span>
                </div>
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-600" /> : <Phone className="w-4 h-4 text-[#888]" />}
              </button>
            </div>

            {/* Quick Form */}
            {formSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-300 text-center">
                <Check className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-big-shoulders text-2xl uppercase text-emerald-900">Inquiry Received!</h4>
                <p className="text-xs text-[#555] mt-1 font-inter">
                  Talha will reply to your WhatsApp / Email within 2-4 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 pt-4 border-t border-[#eee]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block mb-1 font-semibold">Your Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ali Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#f9f9f9] border border-[#ddd] rounded-lg px-3 py-2 text-xs text-black focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block mb-1 font-semibold">WhatsApp / Email</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. 0300-1234567"
                      value={formData.phoneOrEmail}
                      onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })}
                      className="w-full bg-[#f9f9f9] border border-[#ddd] rounded-lg px-3 py-2 text-xs text-black focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-[#777] block mb-1 font-semibold">Interested Service / Package</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#f9f9f9] border border-[#ddd] rounded-lg px-3 py-2 text-xs text-black focus:outline-none focus:border-black"
                  >
                    <option value="YouTube Thumbnail Design">YouTube Thumbnail Design (From PKR 500)</option>
                    <option value="Branding Package">Branding Packages (From PKR 6,000)</option>
                    <option value="Social Media Design">Social Media Design &amp; Bundles (From PKR 700)</option>
                    <option value="Advertisement & Hypermotion">Advertisement &amp; Hypermotion (20s–60s)</option>
                    <option value="UGC Product Review Ad">UGC Product Review Ad (PKR 2,000)</option>
                    <option value="Custom Graphic Design">Custom Graphic Design Project</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-[#777] block mb-1 font-semibold">Project Details</label>
                  <textarea
                    rows={2}
                    placeholder="Tell me briefly about your brand and what you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#f9f9f9] border border-[#ddd] rounded-lg px-3 py-2 text-xs text-black focus:outline-none focus:border-black resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-black text-white font-host-grotesk font-bold text-xs uppercase hover:bg-[#00bdf1] hover:text-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Direct Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
