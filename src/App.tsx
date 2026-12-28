import React, { useEffect, useState } from 'react';
import {
  MessageCircle,
  Phone,
  Truck,
  CreditCard,
  ChevronDown,
  MapPin,
  Clock,
  Navigation,
  Wallet,
  Package,
} from 'lucide-react';
import {
  AREAS_SUPPLIED,
  BUSINESS,
  FAQS,
  HOLIDAY_NOTICE_ON,
  HOLIDAY_REOPEN_TEXT,
  MIN_DELIVERY_ORDER_KES,
  PRODUCT_HEROES,
  buildWhatsappUrl,
  formatKes,
} from './data/storeConfig';
import { ProductHero } from './types/wholesale';
import { getNairobiNormalStatus } from './utils/nairobiTime';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import stationeryImg from './assets/images/shop_stationery.jpg';

const ProductHeroImage: React.FC<{ item: ProductHero }> = ({ item }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={item.imageAlt}
        className="w-full aspect-[4/3] bg-slate-100 flex flex-col items-center justify-center text-slate-500 p-6 text-center"
      >
        <Package className="w-8 h-8 mb-2" aria-hidden="true" />
        <p className="text-sm font-semibold">{item.title}</p>
      </div>
    );
  }

  return (
    <img
      src={item.imageSrc}
      alt={item.imageAlt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full aspect-[4/3] object-cover"
    />
  );
};

const PRODUCT_TABS = [
  { id: 'all', label: 'All Products' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'best', label: 'Best Sellers' },
] as const;

const BEST_SELLER_IDS = ['tissues-foils', 'rice-flour-snacks', 'detergents-care'];

export function App() {
  const [activeTab, setActiveTab] = useState<(typeof PRODUCT_TABS)[number]['id']>('all');
  const [query, setQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [normalHours, setNormalHours] = useState(() => getNairobiNormalStatus());
  const [order, setOrder] = useState({ name: '', business: '', product: '', quantity: '', fulfilment: 'Delivery', location: '', notes: '' });

  const sendOrderToWhatsApp = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      'Hello Romwazi Enterprises Ltd, I would like to place an order.',
      'Customer name: ' + order.name,
      order.business ? 'Shop/business: ' + order.business : '',
      'Product(s): ' + order.product,
      'Quantity / pack size: ' + order.quantity,
      'Fulfilment: ' + order.fulfilment,
      order.location ? 'Delivery location: ' + order.location : '',
      order.notes ? 'Additional details: ' + order.notes : '',
      '',
      'Please confirm availability, total price and delivery arrangements.'
    ].filter(Boolean).join('\\n');
    window.open(buildWhatsappUrl(message), '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setNormalHours(getNairobiNormalStatus());
    }, 60000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* 1. STICKY TOP BAR */}
      <Header />

      <main className="flex-1">
        {/* 2. MAIN HERO */}
        <section className="bg-[#071B49] text-white border-b border-slate-200">
          <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
            {HOLIDAY_NOTICE_ON && (
              <p className="mb-4 text-sm font-medium text-[#9A3412] bg-orange-50 border border-orange-200 rounded-lg px-3.5 py-2.5 leading-snug">
                Closed for the holidays, reopening {HOLIDAY_REOPEN_TEXT}. Orders sent on WhatsApp
                will be processed from then.
              </p>
            )}

            <h1 className="font-display text-[clamp(1.75rem,4.5vw,3.25rem)] font-extrabold text-white leading-[1.08] tracking-tight text-balance max-w-4xl break-words">
              Wholesale FMCG supply for <span className="text-[#F58220]">dukas and kiosks</span> in Eastlands.
            </h1>

            <p className="mt-3 text-base sm:text-lg lg:text-xl text-blue-100 max-w-2xl">
              Genuine sealed goods from trusted brands.
            </p>

            {/* Two highlighted facts */}
            <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-3">
              <div className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-sm font-semibold text-[#0A2463] text-center">
                <Truck className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>Free delivery across Eastlands</span>
              </div>
              <div className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm font-semibold text-[#0A2463] text-center">
                <Wallet className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>Min. order {formatKes(MIN_DELIVERY_ORDER_KES)}</span>
              </div>
            </div>

            {/* Two CTA buttons */}
            <div className="mt-6 flex w-full flex-col sm:w-auto sm:flex-row gap-3">
              <a
                href={buildWhatsappUrl(
                  'Hello Romwazi Enterprises Ltd, I would like to place a wholesale order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-6 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-base font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={BUSINESS.telHref}
                className="w-full sm:w-auto min-h-[48px] px-6 rounded-lg border-2 border-[#0A2463] bg-white hover:bg-slate-50 text-[#0A2463] text-base font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Call now</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. MAIN PRODUCT HERO SHOWCASES (id="products") */}
        <section id="products" className="divide-y divide-slate-200">
          <div className="bg-white">
            <div className="max-w-[1120px] mx-auto px-4 py-3 flex flex-wrap gap-2">
              {PRODUCT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] px-4 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#0A2463] border-[#0A2463] text-white'
                      : 'bg-white border-slate-300 text-[#0A2463] hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'new' && (
            <article className="bg-[#F8FAFC]">
              <div className="max-w-[1120px] mx-auto px-4 py-10 sm:py-14">
                <p className="text-xs font-mono font-semibold text-[#EA580C]">New Arrival</p>
                <h2 className="mt-2 font-display text-[clamp(1.6rem,3.5vw,2.25rem)] font-bold text-[#0A2463] leading-tight tracking-tight">
                  Stationery
                </h2>
                <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-xl">
                  Now in stock: Kenafric Astar A4 exercise books, pencils, rubbers, manila paper and luminous paper. Message us for prices.
                </p>
                <img
                  src={stationeryImg}
                  alt="Carton of Kenafric Astar A4 exercise books at Romwazi"
                  className="mt-6 w-full max-w-xl aspect-[4/3] object-cover rounded-xl border border-slate-200"
                />
                <a
                  href={buildWhatsappUrl(
                    'Hello Romwazi Enterprises Ltd, please share wholesale prices for exercise books, pencils, rubbers, manila and luminous paper.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 min-h-[46px] px-5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ask price on WhatsApp</span>
                </a>
              </div>
            </article>
          )}

          <div className="max-w-[1120px] mx-auto px-4 py-5 bg-white">
            <label className="flex min-h-12 max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-4">
              <span className="text-slate-400" aria-hidden="true">⌕</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products or brands..." className="w-full bg-transparent text-sm outline-none" aria-label="Search products or brands" />
            </label>
          </div>

          {PRODUCT_HEROES.filter((item) => !query.trim() || [item.title, item.summary, ...item.brands].join(' ').toLowerCase().includes(query.trim().toLowerCase())).map((item, idx) => {
            if (activeTab === 'new') return null;
            if (activeTab === 'best' && !BEST_SELLER_IDS.includes(item.id)) return null;

            const isReversed = idx % 2 === 1;
            const bgClass = idx % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white';

            return (
              <article key={item.id} className={bgClass}>
                <div className="max-w-[1120px] mx-auto px-4 py-10 sm:py-14">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    <div
                      className={`lg:col-span-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <ProductHeroImage item={item} />
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col justify-center ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <p className="text-xs font-mono font-semibold text-[#EA580C]">
                        0{idx + 1}. Main Line
                      </p>
                      <h2 className="mt-2 font-display text-[clamp(1.6rem,3.5vw,2.25rem)] font-bold text-[#0A2463] leading-tight tracking-tight text-balance">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-xl">
                        {item.summary}
                      </p>

                      <p className="mt-4 text-sm text-slate-600">
                        <span className="font-semibold text-slate-900">Brands stocked:</span>{' '}
                        {item.brands.join(' · ')}
                      </p>
                      <p className="mt-1.5 text-sm text-slate-500">
                        {item.packFormats}
                      </p>

                      <div className="mt-6">
                        <a
                          href={buildWhatsappUrl(item.whatsappPrompt)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[46px] px-5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Ask price on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* 4. DELIVERY (id="delivery") */}
        <section id="delivery" className="bg-white border-y border-slate-200">
          <div className="max-w-[1120px] mx-auto px-4 py-10 sm:py-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463] tracking-tight">
              Free delivery across Eastlands
            </h2>

            <div className={`mt-6 grid grid-cols-1 ${HOLIDAY_NOTICE_ON ? 'sm:grid-cols-2' : ''} gap-4`}>
              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-sm font-medium text-slate-600">Minimum order</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0A2463] tabular-nums">
                  {formatKes(MIN_DELIVERY_ORDER_KES)}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Walk-in pickup at our Kayole shop has no minimum.
                </p>
              </div>

              {HOLIDAY_NOTICE_ON && (
                <div className="p-5 rounded-xl bg-orange-50 border border-orange-200">
                  <p className="text-sm font-medium text-[#9A3412]">Next dispatch</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#9A3412]">
                    {HOLIDAY_REOPEN_TEXT}
                  </p>
                  <p className="mt-1 text-sm text-[#7C2D12]">
                    Orders sent on WhatsApp now will be processed from then.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Areas we supply
              </h3>
              <p className="mt-2 text-base text-slate-800 leading-relaxed">
                {AREAS_SUPPLIED.join(', ')}.
              </p>
            </div>
          </div>
        </section>

        {/* 5. HOW TO ORDER AND PAY */}
        <section id="how-it-works" className="scroll-mt-20 bg-[#EEF3FA] border-y border-slate-200">
          <div className="max-w-[1120px] mx-auto px-4 py-12 sm:py-16">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EA580C]">Simple wholesale ordering</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A2463]">How it works</h2>
              <p className="mt-2 text-slate-600">Fill in your order details below. We’ll prepare a WhatsApp message for you to review and send directly to Romwazi.</p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-white border border-slate-200">
                <Package className="w-6 h-6 text-[#EA580C]" aria-hidden="true" />
                <p className="mt-3 font-display font-bold text-[#0A2463]">1. Choose your goods</p>
                <p className="mt-1 text-sm text-slate-600">Tell us the products, pack sizes and quantities you need.</p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-slate-200">
                <MessageCircle className="w-6 h-6 text-[#15803D]" aria-hidden="true" />
                <p className="mt-3 font-display font-bold text-[#0A2463]">2. Send via WhatsApp</p>
                <p className="mt-1 text-sm text-slate-600">Review the prepared order message and tap Send in WhatsApp.</p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-slate-200">
                <CreditCard className="w-6 h-6 text-[#EA580C]" aria-hidden="true" />
                <p className="mt-3 font-display font-bold text-[#0A2463]">3. Confirm and pay</p>
                <p className="mt-1 text-sm text-slate-600">We confirm stock, pricing and delivery or pickup before payment.</p>
              </div>
            </div>

            <form onSubmit={sendOrderToWhatsApp} className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0A2463]">Build your order</h3>
                  <p className="mt-1 text-sm text-slate-500">Required details are marked with an asterisk.</p>
                </div>
                <span className="text-xs font-semibold text-slate-500">Opens WhatsApp to send</span>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">Your name *
                  <input required value={order.name} onChange={(e) => setOrder({ ...order, name: e.target.value })} placeholder="Your full name" className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100" />
                </label>
                <label className="text-sm font-semibold text-slate-700">Shop / business name
                  <input value={order.business} onChange={(e) => setOrder({ ...order, business: e.target.value })} placeholder="Your shop name (optional)" className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100" />
                </label>
                <label className="text-sm font-semibold text-slate-700">Product(s) you want *
                  <input required value={order.product} onChange={(e) => setOrder({ ...order, product: e.target.value })} placeholder="e.g. Bella tissue, Hanan serviettes, rice" className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100" />
                </label>
                <label className="text-sm font-semibold text-slate-700">Quantity / pack size *
                  <input required value={order.quantity} onChange={(e) => setOrder({ ...order, quantity: e.target.value })} placeholder="e.g. 3 bales, 2 cartons" className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100" />
                </label>
                <label className="text-sm font-semibold text-slate-700">Delivery or pickup *
                  <select required value={order.fulfilment} onChange={(e) => setOrder({ ...order, fulfilment: e.target.value })} className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100">
                    <option>Delivery</option>
                    <option>Shop pickup</option>
                  </select>
                </label>
                <label className="text-sm font-semibold text-slate-700">Delivery location
                  <input value={order.location} onChange={(e) => setOrder({ ...order, location: e.target.value })} placeholder="Estate, road or landmark (if delivery)" className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100" />
                </label>
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Additional details
                  <textarea rows={3} value={order.notes} onChange={(e) => setOrder({ ...order, notes: e.target.value })} placeholder="Any preferred brand, size or other instructions (optional)" className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-blue-100" />
                </label>
              </div>
              <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-slate-500">No payment is taken on this website. Your order is sent only after you press Send in WhatsApp.</p>
                <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 font-bold text-white transition hover:bg-[#166534]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Send order on WhatsApp
                </button>
              </div>
            </form>
            <p className="mt-5 text-sm font-semibold text-[#0A2463]">{BUSINESS.compliance}</p>
          </div>
        </section>

        {/* 6. FAQ (accordion, all collapsed by default) */}
        <section className="bg-white border-y border-slate-200">
          <div className="max-w-[1120px] mx-auto px-4 py-10 sm:py-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463] tracking-tight">
              FAQ
            </h2>

            <div className="mt-5 border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden bg-white">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-[#0A2463]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-base text-slate-700 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT US (id="about") */}
        <section id="about" className="bg-white border-b border-slate-200 scroll-mt-20">
          <div className="max-w-[1120px] mx-auto px-4 py-10 sm:py-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463] tracking-tight">
              About us
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-2xl">
              Romwazi Enterprises Ltd is a wholesale supplier based in Kayole, Nairobi. We supply
              dukas and kiosks with everyday goods, from tissues, detergents and drinks to food,
              baby products and stationery.
            </p>
            <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-2xl">
              We deliver free across Eastlands on orders from {formatKes(MIN_DELIVERY_ORDER_KES)},
              and you can also pick up from our Kayole shop.
            </p>
          </div>
        </section>

        {/* 7. CONTACT (id="contact") */}
        <section id="contact" className="scroll-mt-20 max-w-[1120px] mx-auto px-4 py-10 sm:py-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463] tracking-tight">
            Contact
          </h2>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  title="Romwazi Enterprises Ltd — Kayole, Nairobi map"
                  src={BUSINESS.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[260px] border-0"
                />
              </div>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start min-h-[44px] px-5 rounded-lg bg-[#0A2463] hover:bg-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Address</p>
                  <p className="text-base font-medium text-slate-900">{BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Phone &amp; WhatsApp</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={BUSINESS.telHref}
                      className="font-mono text-base font-bold text-[#0A2463] underline underline-offset-4"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#15803D] underline underline-offset-4"
                    >
                      WhatsApp us
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Hours (Nairobi time)</p>
                  <p className="text-base text-slate-900">{BUSINESS.hours}</p>
                  <p className="text-sm font-medium text-[#0A2463] mt-0.5">
                    {HOLIDAY_NOTICE_ON
                      ? `Closed for the holidays · reopens ${HOLIDAY_REOPEN_TEXT}`
                      : normalHours.label}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Payment methods</p>
                  <p className="text-base text-slate-900">{BUSINESS.payments}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{BUSINESS.compliance}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
