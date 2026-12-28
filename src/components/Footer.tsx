import React from 'react';
import { Facebook, Music2, Share2 } from 'lucide-react';
import { buildSharePageWhatsappUrl } from '../data/storeConfig';

const footerLinkClass = "block py-1.5 text-sm text-slate-300 hover:text-[#F58220] transition-colors";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D1B2A] text-slate-200 border-t border-slate-700">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <a href="#top" aria-label="Romwazi Enterprises home" className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#F58220] text-[#F58220]">RE</span>
              <span>ROMWAZI <span className="text-[#F58220]">ENTERPRISES</span></span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              Your reliable wholesale partner for everyday essentials — supplying quality products at competitive bulk prices.
            </p>
            <p className="mt-3 text-sm text-slate-400">Kayole, Nairobi, Kenya</p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-bold text-white">Products</h2>
            <nav aria-label="Product links">
              <a href="#products" className={footerLinkClass}>Tissues &amp; Wipes</a>
              <a href="#products" className={footerLinkClass}>Serviettes</a>
              <a href="#products" className={footerLinkClass}>Foils &amp; Clings</a>
              <a href="#products" className={footerLinkClass}>Diapers &amp; Baby Care</a>
              <a href="#products" className={footerLinkClass}>Rice &amp; Flour</a>
            </nav>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-bold text-white">More Products</h2>
            <nav aria-label="More product links">
              <a href="#products" className={footerLinkClass}>Detergents &amp; Soaps</a>
              <a href="#products" className={footerLinkClass}>Biscuits &amp; Snacks</a>
              <a href="#products" className={footerLinkClass}>Sodas &amp; Drinks</a>
              <a href="#products" className={footerLinkClass}>Milk &amp; Beverages</a>
              <a href="#products" className={footerLinkClass}>Baby Food</a>
            </nav>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-bold text-white">Company</h2>
            <nav aria-label="Company links">
              <a href="#about" className={footerLinkClass}>About Us</a>
              <a href="#delivery" className={footerLinkClass}>Delivery Areas</a>
              <a href="#how-it-works" className={footerLinkClass}>How to Order</a>
              <a href="#contact" className={footerLinkClass}>Contact</a>
            </nav>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-5 border-t border-slate-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">© 2026 Romwazi Enterprises Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Follow us</span>
            <a href="https://www.facebook.com/profile.php?id=61592577600861" target="_blank" rel="noopener noreferrer" aria-label="Romwazi on Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-600 text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors">
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="https://www.tiktok.com/@romwazi_enterpriseltd" target="_blank" rel="noopener noreferrer" aria-label="Romwazi on TikTok" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-600 text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors">
              <Music2 className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href={buildSharePageWhatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Share Romwazi website on WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-600 text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors">
              <Share2 className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
