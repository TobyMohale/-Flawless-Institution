import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, Globe, Lock, ShieldCheck, ArrowUpRight, Copy, Check } from 'lucide-react';

const AGENCY_NAME = 'Johannesburg Web Studio';
const AGENCY_TAGLINE =
  'Affordable, mobile-first website design and development services built for South African businesses.';
const PHONE_DISPLAY = '064 829 7643';
const PHONE_HREF = 'tel:+27648297643';
const WHATSAPP_DISPLAY = '+27 64 829 7643';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Johannesburg Web Studio, I am reaching out regarding the 404 notice and settling the outstanding balance for our website.'
);
const WHATSAPP_HREF = `https://wa.me/27648297643?text=${WHATSAPP_MESSAGE}`;
const WEBSITE_URL = 'https://johannesburgwebstudio.co.za/';

export const NotFoundPaymentView: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = React.useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#060c1d] text-neutral-100 flex flex-col items-center justify-center px-4 py-12 sm:px-6 sm:py-16 relative overflow-hidden">
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-[#d4af37]/[0.06] blur-3xl"
      />

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Status Eyebrow */}
        <div className="flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37] mb-6">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>HTTP 404 &middot; Account Settlement Pending</span>
        </div>

        {/* Main Card */}
        <section className="rounded-2xl border border-[#1a2c5a] bg-[#0a122a]/90 backdrop-blur-sm shadow-2xl shadow-black/40 overflow-hidden">
          {/* Top Accent Rule */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

          <div className="px-6 py-9 sm:px-10 sm:py-11 text-center">
            {/* Large Display Code */}
            <p
              aria-hidden="true"
              className="font-cinzel text-7xl sm:text-8xl font-bold tracking-widest leading-none gold-gradient-text select-none mb-5"
            >
              404
            </p>

            {/* Primary Message */}
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-4">
              This Website Is Temporarily Unavailable
            </h1>

            <p className="font-sans-body text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl mx-auto mb-3">
              The page you requested cannot be displayed because the development account for this
              website currently has an outstanding balance awaiting settlement.
            </p>

            <p className="font-sans-body text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
              If you are the website owner or authorised representative, please contact the
              developer below to arrange payment via the Client Deposit &amp; Retainer Portal. Full
              access will be restored promptly once payment is confirmed.
            </p>

            {/* Preservation Reassurance */}
            <div className="mt-7 inline-flex items-center gap-2 text-xs text-neutral-300/90 border border-[#1a2c5a] bg-[#060c1d]/70 px-4 py-2 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" aria-hidden="true" />
              <span>All website files, design work, and content remain safely preserved.</span>
            </div>
          </div>

          {/* Developer Contact Section */}
          <div className="border-t border-[#1a2c5a] bg-[#060c1d]/70 px-6 py-7 sm:px-10 sm:py-8">
            <div className="text-center sm:text-left sm:flex sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37] mb-1.5">
                  Contact the Developer
                </p>
                <h2 className="font-cinzel text-lg sm:text-xl font-semibold text-white tracking-wide">
                  {AGENCY_NAME}
                </h2>
                <p className="font-sans-body text-xs sm:text-sm text-neutral-400 mt-1.5 max-w-md">
                  {AGENCY_TAGLINE}
                </p>
              </div>
            </div>

            {/* Direct Contact Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <a
                href={PHONE_HREF}
                className="group flex items-center gap-3 rounded-xl border border-[#1a2c5a] bg-[#0a122a] px-4 py-3.5 transition-colors hover:border-[#d4af37]/60 hover:bg-[#0e1a3a]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/10 text-[#d4af37]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 text-left">
                  <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
                    Call
                  </span>
                  <span className="block text-sm font-semibold text-white truncate">
                    {PHONE_DISPLAY}
                  </span>
                </div>
              </a>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1a2c5a] bg-[#0a122a] px-4 py-3.5">
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-left">
                    <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
                      WhatsApp
                    </span>
                    <span className="block text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors truncate">
                      {WHATSAPP_DISPLAY}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy WhatsApp number"
                  title="Copy WhatsApp number"
                  className="shrink-0 p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-[#1a2c5a]/60 transition-colors cursor-pointer"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl gold-gradient-bg px-5 py-3.5 text-sm font-semibold text-[#060c1d] shadow-lg shadow-[#d4af37]/15 transition-opacity hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Developer</span>
              </a>

              <a
                href={WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4af37]/40 bg-[#0e1a3a] px-5 py-3.5 text-sm font-semibold text-[#f4df9b] transition-colors hover:border-[#d4af37] hover:bg-[#13224a]"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Client Deposit Portal</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Footer Reference */}
        <footer className="mt-6 text-center space-y-1.5">
          <p className="text-[11px] font-mono tracking-wider text-neutral-500">
            REF: HTTP_404_BILLING_HOLD &middot; STATUS: PENDING_SETTLEMENT
          </p>
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()}{' '}
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-[#d4af37] underline underline-offset-4 transition-colors"
            >
              {AGENCY_NAME}
            </a>{' '}
            &middot; johannesburgwebstudio.co.za
          </p>
        </footer>
      </motion.main>
    </div>
  );
};

export default NotFoundPaymentView;
