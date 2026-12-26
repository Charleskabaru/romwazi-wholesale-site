import React from 'react';
import { buildSharePageWhatsappUrl } from '../data/storeConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A2463] text-slate-200 border-t border-[#1E3A8A]">
      <div className="max-w-[1040px] mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-center sm:text-left">
        <p>© 2026 Romwazi Enterprises Ltd. Kayole, Nairobi · Wholesale FMCG Supplier</p>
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
