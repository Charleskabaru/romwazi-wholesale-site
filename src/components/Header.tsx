import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/storeConfig';

const LINKS = [
  ['#products', 'Products'],
  ['#how-it-works', 'How It Works'],
  ['#contact', 'Contact'],
];

export const Header: React.FC = () => (
  <header className="sticky top-0 z-40 bg-navy text-white">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 min-h-[72px] flex flex-wrap items-center justify-between gap-x-4">
      <a href="#top" aria-label="Romwazi Enterprises home" className="flex items-center gap-2 min-h-[72px] font-display font-extrabold text-base sm:text-xl">
        <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
        <span>Romwazi <span className="text-orange">Enterprises</span></span>
      </a>
      <nav aria-label="Primary navigation" className="order-last w-full flex justify-between border-t border-white/10 lg:order-none lg:w-auto lg:gap-9 lg:border-0">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="min-h-[44px] inline-flex items-center text-sm lg:text-base font-medium text-slate-300 hover:text-white">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2 sm:gap-4">
        <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-3 text-sm font-semibold hover:bg-[#166534]">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </div>
  </header>
);
