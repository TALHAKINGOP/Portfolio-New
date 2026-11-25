export type ProjectCategory = 
  | 'All'
  | 'Logo & Branding'
  | 'Thumbnails'
  | 'Social Media'
  | 'Advertisements'
  | 'UGC Ads'
  | 'Hypermotion Ads'
  | 'Hypermotion with Voiceover';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  fileType: 'MP4' | 'FIGMA' | 'AI' | 'PSD' | 'PNG';
  fileSize: string;
  image: string;
  videoPreview?: boolean;
  client: string;
  description: string;
  metrics?: string;
}

export interface Package {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  pricePkr: string;
  usdEquivalent: string;
  description: string;
  features: string[];
  deliveryTime: string;
  revisions: string;
  whatsappMessage: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  tag: string;
  description: string;
  deliverables: string[];
}

export interface Review {
  name: string;
  role: string;
  country: string;
  stars: number;
  comment: string;
  project: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
