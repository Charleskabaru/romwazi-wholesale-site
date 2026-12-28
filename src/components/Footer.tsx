import React from 'react';
import { Facebook, Music2, Share2 } from 'lucide-react';
import { buildSharePageWhatsappUrl } from '../data/storeConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071B49] text-slate-200 border-t-4 border-[#F58220]">
      <div className="max-w-[1120px] mx-auto px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#F58220] text-[#F58220]">RE</span>
              <span>ROMWAZI <span className="text-[#F58220]">ENTERPRISES</span></span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-blue-100">
              Your trusted wholesale and distribution partner for everyday FMCG essentials in Kayole, Nairobi.
            </p>
            <p className="mt-3 text-sm text-blue-200">Kayole, Nairobi, Kenya</p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col items-start gap-2 text-sm">
              <a href="#products" className="min-h-8 hover:text-[#F58220] transition-colors">Products</a>
              <a href="#delivery" className="min-h-8 hover:text-[#F58220] transition-colors">Delivery</a>
              <a href="#about" className="min-h-8 hover:text-[#F58220] transition-colors">About us</a>
              <a href="#contact" className="min-h-8 hover:text-[#F58220] transition-colors">Contact us</a>
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Connect with us</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://www.facebook.com/profile.php?id=61592577600861" target="_blank" rel="noopener noreferrer" aria-label="Visit Romwazi on Facebook" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-300/30 bg-white/5 px-3 text-sm font-semibold text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors">
                <Facebook className="h-5 w-5" aria-hidden="true" /> Facebook
              </a>
              <a href="https://www.tiktok.com/@romwazi_enterpriseltd" target="_blank" rel="noopener noreferrer" aria-label="Visit Romwazi on TikTok" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-300/30 bg-white/5 px-3 text-sm font-semibold text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors">
                <Music2 className="h-5 w-5" aria-hidden="true" /> TikTok
              </a>
            </div>
            <a href={buildSharePageWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm text-blue-100 hover:text-white transition-colors">
              <Share2 className="h-4 w-4" aria-hidden="true" /> Share this page on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-9 border-t border-blue-300/20 pt-5 text-center text-xs text-blue-200 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 Romwazi Enterprises Ltd. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Wholesale FMCG Supplier · Kayole, Nairobi</p>
        </div>
      </div>
    </footer>
  );
};
