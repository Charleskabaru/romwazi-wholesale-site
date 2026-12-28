import stationeryImg from '../assets/images/shop_stationery.jpg';
import { FaqItem, ProductHero } from '../types/wholesale';

import tissuesImg from '../assets/images/shop_tissues_foils.jpg';
import babyDiapersImg from '../assets/images/shop_diapers_wipes.jpg';
import sodasDrinksImg from '../assets/images/hero_sodas_drinks_1798280546237.jpg';
import beveragesBabyFoodImg from '../assets/images/hero_beverages_babyfood_1798280545457.jpg';
import riceFlourSnacksImg from '../assets/images/shop_rice_flour_snacks.jpg';
import detergentsCareImg from '../assets/images/shop_detergents.jpg';

// =========================================================================
// EDITABLE CONFIG (change these values anytime)
// =========================================================================
export const HOLIDAY_NOTICE_ON = false;
export const HOLIDAY_REOPEN_TEXT = 'Mon 28 Dec, 7:30 AM';
export const FREE_DELIVERY_END_TEXT = '31 Jan';

export const MIN_DELIVERY_ORDER_KES = 5000;

export const BUSINESS = {
  name: 'Romwazi Enterprises Ltd',
  shortName: 'Romwazi',
  address: 'Kayole, Nairobi, Kenya',
  phoneDisplay: '0769 477 578',
  telHref: 'tel:+254769477578',
  whatsappHref: 'https://wa.me/254769477578',
  hours: 'Mon–Sat: 7:30 AM – 7:00 PM · Sunday: Closed',
  payments: 'M-Pesa Till / Paybill and Cash',
  compliance: 'We are KRA eTIMS compliant.',
  mapEmbedUrl: 'https://www.google.com/maps?q=Kayole,+Nairobi,+Kenya&output=embed',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Kayole,+Nairobi,+Kenya',
};

export const AREAS_SUPPLIED: string[] = [
  'Kayole',
  'Spine Road',
  'Donholm',
  'Savannah',
  'Jacaranda',
  'Umoja',
  'Tena',
  'Innercore',
  'Embakasi',
  'Pipeline',
  'Fedha',
  'Komarock',
  'Chokaa',
  'Kangundo Rd',
  'Dandora',
  'Kariobangi',
  'Huruma',
  'Nairobi CBD',
];

// =========================================================================
// MAIN PRODUCT HEROES (replace imageSrc with real shop photos anytime)
// =========================================================================
export const PRODUCT_HEROES: ProductHero[] = [
  {
    id: 'tissues-foils',
    categories: ['paper', 'household'],
    title: 'Tissues, Serviettes & Foils',
    summary:
      'High-turnover toilet tissue bales, soft facial tissues, catering serviettes, cling film, and aluminium foil rolls for shops, eateries, and events.',
    brands: ['Bella', 'Hanan', 'Tiara', 'Mfalme', 'Bella Wipes', 'Hanan Wipes', 'Hanan Foils', 'Hanan Cling Film'],
    packFormats: 'Available in bales of 24–40 and cartons of 12 rolls; Bella and Hanan wipes in cartons of 12, with some Hanan wipes in cartons of 24; Hanan foil 45cm × 30m, 60m or 90m in cartons of 12',
    imageSrc: tissuesImg,
    imageAlt: 'Cartons of Hanan aluminium foil and bales of Tiara, Mfalme, Hanan and Bella tissue at Romwazi',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share today’s wholesale prices for Tissues, Serviettes & Foils.',
  },
  {
    id: 'baby-care',
    categories: ['paper', 'personal'],
    title: 'Baby Diapers & Wet Wipes',
    summary:
      'Sealed wholesale bales across popular baby diaper sizes and economy counter packs alongside flip-lid aloe baby wet wipes.',
    brands: ['Pretty Baby', 'Maya', 'KissKids', 'Softcare Gold', 'Hanan Wipes'],
    packFormats: 'Diapers in 6 pcs and 12 pcs; Bella and Hanan wipes in cartons of 12, with some Hanan wipes in cartons of 24',
    imageSrc: babyDiapersImg,
    imageAlt: 'Bale of Softcare Gold baby diapers and cartons of Hanan wipes at Romwazi',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share today’s wholesale prices for Baby Diapers & Wet Wipes.',
  },
  {
    id: 'sodas-cold',
    categories: ['food'],
    title: 'Sodas, Milk & Cold Drinks',
    summary:
      'Chiller-ready PET soda cases, energy drinks, long-life UHT whole milk cartons, and bulk fruit ice pops built for kiosks and weekend events.',
    brands: ['Pepsi', 'Mirinda', 'Predator', 'Mt. Kenya Milk', 'Assorted Ice Pops'],
    packFormats: 'Available in cases of 24, cartons of 12 × 1L, and bundles of 60 pops',
    imageSrc: sodasDrinksImg,
    imageAlt: 'Wholesale cola and orange soda PET bottles, energy drinks, and UHT milk cartons',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share today’s wholesale prices for Sodas, Milk & Cold Drinks.',
  },
  {
    id: 'beverages-baby-food',
    categories: ['food'],
    title: 'Beverages & Baby Food',
    summary:
      'Trusted Nestlé infant cereal and instant coffee lines, plus local CoffeeBee coffee, all in sachets.',
    brands: ['Nestlé Cerelac', 'Nestlé Nescafé', 'CoffeeBee'],
    packFormats: 'All available in sachets',
    imageSrc: beveragesBabyFoodImg,
    imageAlt: 'Wholesale baby cereal tins alongside instant coffee jars and sachet boxes',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share today’s wholesale prices for Beverages & Baby Food (Cerelac, Nescafé).',
  },
  {
    id: 'rice-flour-snacks',
    categories: ['food'],
    title: 'Rice, Flour & Snacks',
    summary:
      'Daily grocery staples and fast-moving counter snacks including long-grain rice, fortified flour bales, instant noodles, biscuits, wafers and crisps.',
    brands: ['Biryani Gold', 'Kenya Millers', 'Indomie', 'Yego Shujaa', 'SunVeat', 'Manji', 'NuVita', 'Lay’s', 'Doritos'],
    packFormats: 'Biryani rice in 25kg, biscuits in cartons of 36–72, and 300-piece boxes',
    imageSrc: riceFlourSnacksImg,
    imageAlt: 'Rice, flour and noodles, with cartons of biscuits, wafers, Doritos and Lay’s at Romwazi',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share today’s wholesale prices for Rice, Flour & Snacks.',
  },
  {
    id: 'detergents-care',
    categories: ['household', 'personal'],
    title: 'Detergents & Personal Care',
    summary:
      'Everyday household washing powder detergents, laundry bar soap and trusted petroleum jelly jars stocked in sealed wholesale bales, trays, and cartons.',
    brands: ['Ariel', 'Omo', 'Sunlight', 'Menengai Cream', 'Vaseline', 'Arimis'],
    packFormats: 'Detergents in bales of 12 × 500g, 6 × 1kg and 10kg; jelly in trays of 12 jars and cartons of 24 tubs',
    imageSrc: detergentsCareImg,
    imageAlt: 'Ariel, Omo and Sunlight washing powder, Menengai Cream bar soap and Arimis jelly at Romwazi',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share today’s wholesale prices for Detergents & Personal Care.',
  },
  {
    id: 'stationery',
    categories: ['stationery'],
    isNew: true,
    title: 'Stationery',
    summary: 'Now in stock: Kenafric Astar A4 exercise books, pencils, rubbers, manila paper and luminous paper.',
    brands: ['Kenafric Astar'],
    packFormats: 'Message us for pack sizes and prices',
    imageSrc: stationeryImg,
    imageAlt: 'Carton of Kenafric Astar A4 exercise books at Romwazi',
    whatsappPrompt: 'Hello Romwazi Enterprises Ltd, please share wholesale prices for exercise books, pencils, rubbers, manila and luminous paper.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is the minimum order for delivery?',
    answer:
      'KES 5,000. You can mix products, bales or cartons to reach it. Walk-in pickup at our Kayole shop has no minimum. Delivery is free across Eastlands.',
  },
  {
    question: 'Which areas do you deliver to and how fast?',
    answer:
      'We deliver to Kayole, Spine Road, Donholm, Savannah, Jacaranda, Umoja, Tena, Innercore, Embakasi, Pipeline, Fedha, Komarock, Chokaa, Kangundo Rd, Dandora, Kariobangi, Huruma, and Nairobi CBD. Same-day delivery is available in Eastlands for orders placed before 3:00 PM on working days (Mon–Sat).',
  },
  {
    question: 'How do I pay for my wholesale order?',
    answer:
      'Pay by M-Pesa Till / Paybill or cash. We are KRA eTIMS compliant.',
  },
  {
    question: 'Do you offer credit terms for regular shops?',
    answer:
      'Yes, approved repeat retail customers can inquire about credit terms after building order history with us. Message us on WhatsApp (0769 477 578) to ask about credit terms.',
  },
];

export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`;
}

export function buildWhatsappUrl(message?: string): string {
  if (!message) return BUSINESS.whatsappHref;
  return `${BUSINESS.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function buildSharePageWhatsappUrl(): string {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const text = `Romwazi Enterprises Ltd — Wholesale FMCG supplier in Kayole, Nairobi. ${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text.trim())}`;
}
