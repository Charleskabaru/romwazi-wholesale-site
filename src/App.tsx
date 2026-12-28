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

const CATEGORIES = [
  ['all', 'All'],
  ['paper', 'Paper & Wipes'],
  ['household', 'Household'],
  ['food', 'Food & Drinks'],
  ['personal', 'Personal & Baby'],
  ['stationery', 'Stationery'],
];

const STATS = [
  ['500+', 'Products'],
  [formatKes(MIN_DELIVERY_ORDER_KES), 'Minimum Delivery Order'],
  ['Same Day', 'Eastlands, order before 3 PM'],
];

const STEPS = [
  ['01', 'See What We Stock', 'Browse our main product categories and brands.'],
  ['02', 'Get in Touch', 'Call, WhatsApp or visit us with what you need.'],
  ['03', 'We Process Your Order', 'We confirm stock and price, then give you a receipt.'],
];

const Heading: React.FC<{ eyebrow: string; title: string; text?: string; dark?: boolean }> = ({ eyebrow, title, text, dark }) => (
  <div>
    <p className={`text-sm font-bold uppercase tracking-[0.15em] ${dark ? 'text-orange' : 'text-teal-dark'}`}>{eyebrow}</p>
    <h2 className={`mt-2 text-2xl sm:text-4xl font-extrabold ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
    {text && <p className={`mt-3 text-base sm:text-lg ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{text}</p>}
  </div>
);

export function App() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [normalHours, setNormalHours] = useState(() => getNairobiNormalStatus());
  useEffect(() => {
    const id = window.setInterval(() => setNormalHours(getNairobiNormalStatus()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const term = query.trim().toLowerCase();
  const products = PRODUCT_HEROES.filter(
    (item: ProductHero) =>
      (category === 'all' || item.categories.includes(category)) &&
      (!term || [item.title, item.summary, ...item.brands].join(' ').toLowerCase().includes(term)),
  );

  const pills = (
    <div className="flex flex-wrap justify-center gap-2.5">
      {CATEGORIES.map(([id, label]) => (
        <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}
          className={`min-h-[40px] cursor-pointer rounded-full border px-4 text-sm font-medium ${category === id ? 'border-teal bg-teal/10 text-teal-dark' : 'border-slate-200 bg-white text-slate-500 hover:border-teal'}`}>
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-navy">
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="border-b-[48px] border-teal bg-gradient-to-br from-navy from-60% to-[#1B3550] text-white">
          <div className="max-w-[1240px] mx-auto grid items-center gap-10 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_240px]">
            <div>
              {HOLIDAY_NOTICE_ON && (
                <p className="mb-5 rounded-lg bg-orange px-4 py-3 text-sm font-medium text-navy">
                  Closed for the holidays, reopening {HOLIDAY_REOPEN_TEXT}. Orders sent on WhatsApp will be processed from then.
                </p>
              )}
              <h1 className="max-w-3xl text-[clamp(1.75rem,4vw,3.25rem)] font-extrabold leading-[1.2]">
                Wholesale FMCG supply for <span className="text-orange">dukas and kiosks</span> in Eastlands.
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-xl leading-relaxed text-slate-400">
                From tissues and diapers to rice, sodas and soaps. Romwazi supplies dukas and kiosks across Eastlands with genuine sealed goods at wholesale prices.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href={buildWhatsappUrl('Hello Romwazi Enterprises Ltd, I would like to place a wholesale order.')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-9 font-bold hover:bg-[#166534]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Order on WhatsApp
                </a>
                <a href={BUSINESS.telHref} className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl border border-white/25 px-9 font-bold hover:bg-white/10">
                  <Phone className="h-5 w-5" aria-hidden="true" /> Call now
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-1">
              {STATS.map(([value, label]) => (
                <li key={label} className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3 sm:px-4 sm:py-6 text-center">
                  <p className="font-display text-sm sm:text-2xl font-extrabold text-orange">{value}</p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400">{label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SEARCH */}
        <section className="bg-mist px-4 py-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-teal-dark">Find Products</p>
          <form className="mx-auto mt-5 flex max-w-[875px] gap-3" onSubmit={(e) => { e.preventDefault(); document.getElementById('products')?.scrollIntoView(); }}>
            <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products or brands" placeholder="Search tissues, diapers, rice..." className="min-h-[56px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-5 text-base outline-none focus:border-teal" />
            <button type="submit" className="cursor-pointer rounded-xl bg-navy px-5 sm:px-8 font-bold text-white">Search</button>
          </form>
          <div className="mt-5">{pills}</div>
        </section>

        {/* CATALOGUE */}
        <section id="products" className="max-w-[1240px] mx-auto px-4 py-14 sm:px-8 sm:py-20">
          <Heading eyebrow="Our Products" title="What We Deal With" text="Over 500 products. Here are our main categories. Ask us about anything you don’t see." />
          {products.length === 0 && (
            <p className="mt-8 text-slate-500">No match here. <a className="font-semibold text-teal-dark underline" href={buildWhatsappUrl(`Hello Romwazi Enterprises Ltd, do you stock ${query || 'this item'}?`)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</p>
          )}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
            {products.map((item) => {
              return (
                <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200">
                  <ProductHeroImage item={item} />
                  <div className="flex flex-1 flex-col p-3 sm:p-6">
                    {item.isNew && <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal-dark">New arrival</p>}
                    <h3 className="text-sm sm:text-lg font-bold">{item.title}</h3>
                    <details className="mt-2 text-xs text-slate-600 sm:hidden">
                      <summary className="min-h-[32px] cursor-pointer py-2 font-semibold text-teal-dark">Brands &amp; packs</summary>
                      <p className="leading-5">{item.brands.join(' · ')}</p>
                      <p className="mt-2 leading-5 text-slate-500">{item.packFormats}</p>
                    </details>
                    <div className="hidden sm:block">
                      <p className="mt-2 text-sm leading-6 text-slate-500">{item.summary}</p>
                      <p className="mt-3 text-sm text-slate-600"><span className="font-semibold text-navy">Brands:</span> {item.brands.join(' · ')}</p>
                      <p className="mt-2 text-sm text-slate-500">{item.packFormats}</p>
                    </div>
                    <div className="mt-auto flex flex-col gap-2 pt-3 sm:flex-row sm:flex-wrap sm:pt-5">
                      <a href={buildWhatsappUrl(item.whatsappPrompt)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 text-sm font-bold text-white hover:bg-[#166534]">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask us
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* STEPS */}
        <section id="how-it-works" className="max-w-[1240px] mx-auto px-4 py-14 sm:px-8 sm:py-20">
          <Heading eyebrow="How It Works" title="Ordering Is Simple" text="Whether you run a kiosk or a mini-mart, we make restocking simple." />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map(([n, title, text]) => (
              <li key={n} className="rounded-2xl bg-mist p-7">
                <p className="font-display text-4xl font-extrabold text-teal">{n}</p>
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-slate-500">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CONTACT */}
        <section id="contact" className="max-w-[1240px] mx-auto px-4 pb-14 sm:px-8 sm:pb-20">
          <Heading eyebrow="Contact" title="Get in Touch With Us" />
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-24">
            <div>
              <h3 className="mb-5 text-xl font-bold">Contact Details</h3>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#14727F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Address</p>
                  <p className="text-base font-medium text-slate-900">{BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#14727F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Phone &amp; WhatsApp</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={BUSINESS.telHref}
                      className="font-mono text-base font-bold text-[#0E1B2B] underline underline-offset-4"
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
                <Clock className="w-5 h-5 text-[#14727F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Hours (Nairobi time)</p>
                  <p className="text-base text-slate-900">{BUSINESS.hours}</p>
                  <p className="text-sm font-medium text-[#0E1B2B] mt-0.5">
                    {HOLIDAY_NOTICE_ON
                      ? `Closed for the holidays · reopens ${HOLIDAY_REOPEN_TEXT}`
                      : normalHours.label}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-[#14727F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-500">Payment methods</p>
                  <p className="text-base text-slate-900">{BUSINESS.payments}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{BUSINESS.compliance}</p>
                </div>
              </div>
            </div>
            </div>

            <div className="flex flex-col gap-3 lg:pt-12">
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
                className="self-start min-h-[44px] px-5 rounded-lg bg-[#0E1B2B] hover:bg-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </section>
        {/* 4. DELIVERY (id="delivery") */}
        <section id="delivery" className="bg-white border-y border-slate-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1B2B] tracking-tight">
              Free delivery across Eastlands
            </h2>

            <div className={`mt-6 grid grid-cols-1 ${HOLIDAY_NOTICE_ON ? 'sm:grid-cols-2' : ''} gap-4`}>
              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-sm font-medium text-slate-600">Minimum order</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0E1B2B] tabular-nums">
                  {formatKes(MIN_DELIVERY_ORDER_KES)}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Walk-in pickup at our Kayole shop has no minimum.
                </p>
                <p className="mt-3 flex items-start gap-2 border-t border-slate-200 pt-3 text-sm font-semibold text-navy">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                  <span>Orders after 3 PM dispatch next business morning</span>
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

        {/* ABOUT US (id="about") */}
        <section id="about" className="bg-white border-b border-slate-200 scroll-mt-20">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1B2B] tracking-tight">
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

        {/* 6. FAQ (accordion, all collapsed by default) */}
        <section className="bg-white border-y border-slate-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1B2B] tracking-tight">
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
                      <span className="font-display text-base font-semibold text-[#0E1B2B]">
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

      </main>

      <Footer />
    </div>
  );
}

export default App;
