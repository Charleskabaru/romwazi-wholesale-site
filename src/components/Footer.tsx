import React from 'react';
import { buildSharePageWhatsappUrl } from '../data/storeConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A2463] text-slate-200 border-t border-[#1E3A8A]">
      <div className="max-w-[1040px] mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-center sm:text-left">
        <p>© 2026 Romwazi Enterprises Ltd. Kayole, Nairobi · Wholesale FMCG Supplier</p>
        <nav aria-label="About" className="flex items-center gap-5">
          <span className="font-bold text-white">About</span>
          <a href="#about" className="min-h-[44px] inline-flex items-center underline underline-offset-4">
            About us
          </a>
          <a href="#contact" className="min-h-[44px] inline-flex items-center underline underline-offset-4">
            Contact us
          </a>
        </nav>
        <div className="flex items-center gap-5">
          <a
            href="https://www.tiktok.com/@romwazi_enterpriseltd"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center font-semibold text-white underline underline-offset-4"
          >
            TikTok
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61592577600861"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center font-semibold text-white underline underline-offset-4"
          >
            Facebook
          </a>
        </div>
        <a
          href={buildSharePageWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 hover:text-white underline underline-offset-4 text-xs"
        >
          Share this page on WhatsApp
        </a>
      </div>
    </footer>
  );
};
