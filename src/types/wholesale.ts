export interface ProductHero {
  id: string;
  categories: string[];
  isNew?: boolean;
  title: string;
  summary: string;
  brands: string[];
  packFormats: string;
  imageSrc: string;
  imageAlt: string;
  whatsappPrompt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
