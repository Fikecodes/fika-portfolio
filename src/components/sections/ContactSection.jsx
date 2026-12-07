import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Copy, Check, PhoneCall } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { PROFILE } from '../../data/profile';

export default function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.phoneNumber);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="contact"
      className="section-padding relative min-h-[75vh] flex flex-col justify-center"
    >
      <div className="max-w-3xl mx-auto w-full">
        <SectionHeader
          eyebrow="Contact"
          title="Get In Touch Directly"
          description="Reach out directly by phone for freelance projects, collaborations, or job and internship opportunities."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-[#FB923C]/35 via-[#F97316]/30 to-[#7C3F1C]/40 blur-xl opacity-80"
          />

          <div className="relative glass-card rounded-[2rem] p-8 sm:p-12 text-center space-y-7">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#F97316]/25 to-[#7C3F1C]/40 border border-[#F97316]/45 flex items-center justify-center text-[#FB923C] shadow-glow">
              <Phone className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[#EA580C] dark:text-[#FB923C]">
                Direct Phone Number
              </p>
              <a
                href={PROFILE.contact.phoneHref}
                className="block font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#23140B] dark:text-white hover:text-[#F97316] dark:hover:text-[#FB923C] transition-colors"
              >
                {PROFILE.contact.phoneNumber}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <a
                href={PROFILE.contact.phoneHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] shadow-glow hover:opacity-95 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                Call Now
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]/60 transition-all"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-4 h-4 text-[#FB923C]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#F97316]" />
                    Copy Number
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
