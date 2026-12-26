import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/storeConfig';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-[1040px] mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand logo (+ name on wider screens) */}
        <a
          href="#top"
          aria-label="Romwazi Enterprises Ltd home"
          className="inline-flex items-center gap-2 text-base font-display font-bold tracking-tight text-[#0A2463] whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
            <circle cx="18" cy="18" r="16.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
            <path
              d="M14 9h6.5c3.1 0 5.1 1.7 5.1 4.4 0 2-1.1 3.5-2.9 4.1l3.5 7.5h-4.1l-3-6.8h-1.6V25H14V9zm3.5 3.1v3.7h2.7c1.3 0 2-.7 2-1.8 0-1.2-.7-1.9-2-1.9h-2.7z"
              fill="#0A2463"
            />
            <path
              d="M8.5 14.5h3.2l2.1 7.2h6.8l1.3-4.2h-6.2"
              fill="none"
              stroke="#EA580C"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="14.5" cy="24.5" r="1.4" fill="#EA580C" />
            <circle cx="19.5" cy="24.5" r="1.4" fill="#EA580C" />
          </svg>
          <span className="hidden sm:inline">Romwazi</span>
        </a>

        {/* Center: Prices, Delivery, Contact only */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 sm:gap-7 text-sm sm:text-base font-medium text-slate-700"
        >
          <a
            href="#products"
            className="hover:text-[#0A2463] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            Products
          </a>
          <a
            href="#delivery"
            className="hover:text-[#0A2463] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            Delivery
          </a>
          <a
            href="#contact"
            className="hover:text-[#0A2463] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            Contact
          </a>
        </nav>

        {/* Right: Green WhatsApp button */}
        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </header>
  );
};
