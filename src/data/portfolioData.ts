export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  pill: string;
  image: string;
  gallery: string[];
  tags: string[];
  tools: string[];
  fileType: string;
  fileSize: string;
  client: string;
  year: string;
  overview: string;
  challenge: string;
  solution: string;
  metric?: string;
  liveUrl?: string;
}

export interface ServiceRow {
  number: string;
  title: string;
  pill: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  tag: string;
  description: string;
}

export interface PackageItem {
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

export const TALHA_INFO = {
  name: "Talha Zain",
  role: "Graphic Designer",
  location: "Pakistan",
  tagline: "Visual Systems, High-CTR Thumbnails & Hypermotion Ads",
  bio: "From Pakistan, I design visual identities, high-CTR thumbnails, social campaigns, and hypermotion video ads for founders and creators.",
  avatar: "/images/avatar.png",
  stats: [
    { label: "Projects Completed", value: "180+" },
    { label: "Years of Experience", value: "4+" },
    { label: "Client Retention Rate", value: "99%" },
    { label: "Star Client Reviews", value: "5.0 ★" }
  ],
  whatsappNumber: "+92 340 4725633",
  email: "talhazain.design@gmail.com",
  socials: {
    instagram: "https://instagram.com",
    behance: "https://behance.net",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
    whatsapp: "https://wa.me/923404725633?text=Hello!%20I%20am%20interested%20in%20your%20graphic%20design%20services."
  }
};

// Software Stack explicitly requested: Adobe Illustrator, Adobe Photoshop, Canva Pro, CapCut / AI Cut
export const DESIGN_STACK = [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Canva Pro",
  "CapCut / AI Cut",
  "After Effects",
  "Figma"
];

// Rich Projects with Case Study data matching https://aboutdean.framer.website/projects/shipit
export const MOVING_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "logo-design",
    title: "Logo Design",
    category: "Identity & Marks",
    pill: "Minimal & Vector",
    image: "https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg", // iMac mockup
    gallery: [
      "https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg",
      "https://framerusercontent.com/images/hY8kTkRIlzMaAB7HLM79kW0IhQ.jpg",
      "https://framerusercontent.com/images/0Tsd2w5kFi3BRRMjNlfSdUybSDs.jpg"
    ],
    tags: ["Logo Design", "Vector Marks", "Monograms", "Illustrator"],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    fileType: "AI",
    fileSize: "16.4 MB",
    client: "Henley Living & Architecture",
    year: "2026",
    overview: "Henley is an architecture and luxury interior brand requiring a refined, geometric identity system that conveys spatial harmony and premium prestige.",
    challenge: "The existing brand mark was cluttered and lacked recognizability when scaled down to mobile favicons and physical signage.",
    solution: "We designed a bespoke geometric serif wordmark paired with an abstract architectural glyph constructed on a golden-ratio grid, delivered in full vector formats.",
    metric: "A-Z Vector Master",
    liveUrl: "https://henleyliving.example.com"
  },
  {
    id: "proj-2",
    slug: "branding",
    title: "Branding",
    category: "Brand Systems",
    pill: "Visual Voice",
    image: "https://framerusercontent.com/images/hY8kTkRIlzMaAB7HLM79kW0IhQ.jpg", // Phone in hand (Pixel store)
    gallery: [
      "https://framerusercontent.com/images/hY8kTkRIlzMaAB7HLM79kW0IhQ.jpg",
      "https://framerusercontent.com/images/0Tsd2w5kFi3BRRMjNlfSdUybSDs.jpg",
      "https://framerusercontent.com/images/OVRscnaD3RFU0f29QfVQ3HMB8.jpg"
    ],
    tags: ["Branding", "Style Guide", "Typography", "Packaging"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Canva Pro"],
    fileType: "PDF",
    fileSize: "28.5 MB",
    client: "Pixel Store Inc.",
    year: "2026",
    overview: "Pixel Store is a high-growth consumer electronics brand needing an end-to-end design language across digital storefronts, unboxing experiences, and packaging.",
    challenge: "Inconsistent color rendering across suppliers and fragmented digital asset usage caused brand dilution.",
    solution: "Created an official 42-page Brand Bible specifying Pantone color palettes, responsive typography hierarchies, product photography guidelines, and unboxing collateral.",
    metric: "Complete Guidelines",
    liveUrl: "https://pixelstore.example.com"
  },
  {
    id: "proj-3",
    slug: "thumbnails",
    title: "Thumbnails",
    category: "High-CTR YouTube",
    pill: "Viral CTR",
    image: "https://framerusercontent.com/images/0Tsd2w5kFi3BRRMjNlfSdUybSDs.jpg", // MacBook laptop (Shipit)
    gallery: [
      "https://framerusercontent.com/images/0Tsd2w5kFi3BRRMjNlfSdUybSDs.jpg",
      "https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg",
      "https://framerusercontent.com/images/DvjpjfLraHtVVqkGOuUZGd0Jp4.jpg"
    ],
    tags: ["YouTube Thumbnails", "Photoshop", "CTR Boost", "Color Pop"],
    tools: ["Adobe Photoshop", "Canva Pro"],
    fileType: "PSD",
    fileSize: "12.8 MB",
    client: "Shipit Creator Media (650K Subs)",
    year: "2026",
    overview: "Shipit Media produces long-form business logistics and startup breakdowns. They required YouTube thumbnails that generate massive curiosity and extreme CTR.",
    challenge: "Video CTR was stagnating around 4.1% due to low contrast and generic creator expressions.",
    solution: "Implemented high-emotion facial color grading, dramatic 3D typography with rim lighting, and clean background storytelling elements that propelled CTR to 12.4%.",
    metric: "+180% CTR Increase",
    liveUrl: "https://youtube.com/@shipit"
  },
  {
    id: "proj-4",
    slug: "social-media-posts",
    title: "Social Media Posts",
    category: "Feed & Carousels",
    pill: "Designs That Communicate",
    image: "https://framerusercontent.com/images/OVRscnaD3RFU0f29QfVQ3HMB8.jpg", // Smartphone on pedestal (Hifi Store)
    gallery: [
      "https://framerusercontent.com/images/OVRscnaD3RFU0f29QfVQ3HMB8.jpg",
      "https://framerusercontent.com/images/hY8kTkRIlzMaAB7HLM79kW0IhQ.jpg",
      "https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg"
    ],
    tags: ["Instagram Carousels", "Social Feeds", "LinkedIn Decks", "Stories"],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva Pro"],
    fileType: "FIGMA",
    fileSize: "22.1 MB",
    client: "Hifi Audio Labs",
    year: "2026",
    overview: "Hifi Audio Labs needed monthly recurring content to build an engaged community of audiophiles, sound designers, and hardware collectors.",
    challenge: "Static single-image posts were getting low engagement and poor algorithmic distribution.",
    solution: "Designed 14 seamless educational swipe-through carousels and 14 product highlight feed cards formatted for maximum saves, shares, and comment velocity.",
    metric: "140K+ Impressions",
    liveUrl: "https://instagram.com/hifiaudio"
  },
  {
    id: "proj-5",
    slug: "advertisement-design",
    title: "Advertisement & Hypermotion",
    category: "UGC & 3D Motion Ads",
    pill: "Kinetic & Voiceover",
    image: "https://framerusercontent.com/images/DvjpjfLraHtVVqkGOuUZGd0Jp4.jpg", // Mobile mockup
    gallery: [
      "https://framerusercontent.com/images/DvjpjfLraHtVVqkGOuUZGd0Jp4.jpg",
      "https://framerusercontent.com/images/0Tsd2w5kFi3BRRMjNlfSdUybSDs.jpg",
      "https://framerusercontent.com/images/OVRscnaD3RFU0f29QfVQ3HMB8.jpg"
    ],
    tags: ["Hypermotion", "UGC Video Ads", "CapCut / AI Cut", "Voiceover"],
    tools: ["CapCut / AI Cut", "Adobe Photoshop", "After Effects"],
    fileType: "MP4",
    fileSize: "1.67 MB",
    client: "Apex Velocity & GlowLab",
    year: "2026",
    overview: "High-octane performance marketing campaign designed for TikTok, Meta Reels, and YouTube Shorts featuring kinetic typography and high-converting UGC hooks.",
    challenge: "Viewer drop-off was occurring within the first 2 seconds, leading to high CPMs and poor conversions.",
    solution: "Engineered pattern-interrupt 2.5s hooks, fast-paced kinetic text tracking, speed ramps in CapCut / AI Cut, and professional synced studio voiceovers.",
    metric: "3.8x Return on Ad Spend",
    liveUrl: "https://apexenergy.example.com"
  }
];

// Services matching Screenshot 2 with floating 3D blue laptop
export const SERVICES_LIST: ServiceRow[] = [
  {
    number: "01",
    title: "LOGO DESIGN",
    pill: "Identity That Converts",
    description: "Bespoke logo design crafted from raw concept to finished vector mark. Includes 3 unique initial concepts, color variations, monograms, and all source files.",
    deliverables: ["Primary & Secondary Logo Marks", "Monograms & Favicons", "Vector AI, SVG, PNG, EPS Exports", "Transparent High-Res Formats"]
  },
  {
    number: "02",
    title: "BRANDING",
    pill: "Build a Visual Voice",
    description: "Comprehensive corporate and startup brand guidelines. Establishing color palettes, typographic hierarchy, asset rules, packaging, and merchandise mockups.",
    deliverables: ["Official Style Guide PDF", "Font Pairing & Hierarchy System", "Color Psychology Tokens", "Social Media & Business Stationery Kit"]
  },
  {
    number: "03",
    title: "THUMBNAILS",
    pill: "High-CTR YouTube",
    description: "Psychology-driven YouTube thumbnails engineered to dominate search results and suggested feeds with bold 3D typography, facial cutouts, and hyper-contrast lighting.",
    deliverables: ["High-CTR YouTube Thumbnails", "Podcast & Stream Covers", "A/B Testing Thumbnail Variants", "Layered PSD Source Files"]
  },
  {
    number: "04",
    title: "SOCIAL MEDIA POSTS",
    pill: "Designs That Communicate",
    description: "Engaging monthly social media content for Instagram, LinkedIn, and Twitter/X. Designed to stop the scroll, educate audiences, and maximize saves and shares.",
    deliverables: ["Multi-slide Seamless Carousels", "Daily Feed Posts & Banner Graphics", "Engaging Story Templates", "Editable Canva / Figma Files"]
  },
  {
    number: "05",
    title: "ADVERTISEMENT & HYPERMOTION",
    pill: "UGC Ads & Kinetic Motion",
    description: "High-octane performance ads combining 3-second hook UGC video creatives, kinetic typography, 3D camera movement, and professional voiceovers with cinematic Foley.",
    deliverables: ["15-30s Hypermotion Video Ads", "UGC Reel & TikTok Format Creatives", "Professional Voiceover & Sound FX Mix", "Full After Effects / Premiere Project Files"]
  }
];

// Process steps
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Briefing",
    tag: "Understand & Align",
    description: "We discuss your brand goals, target audience, aesthetic preferences, and reference styles via WhatsApp or a quick intro call."
  },
  {
    number: "02",
    title: "Design Sprint & Concepts",
    tag: "Craft & Ideate",
    description: "I develop initial high-fidelity concepts (logos, guidelines, thumbnails, or motion boards) applying mathematical grid balance and psychology."
  },
  {
    number: "03",
    title: "Feedback & Refinement",
    tag: "Refinement",
    description: "You review the drafts and we refine every detail from typography and color balance to motion pacing until it fits your brand."
  },
  {
    number: "04",
    title: "Final Handover & Launch",
    tag: "Handover",
    description: "All production-ready master assets (AI, PSD, SVG, 4K MP4) are organized and delivered with full commercial usage rights ready to deploy."
  }
];

// Legacy export synced with new pricing structure for Admin / DB compatibility
export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "starter",
    name: "Starter Branding",
    badge: "Branding",
    popular: false,
    pricePkr: "PKR 6,000",
    usdEquivalent: "$22 USD",
    description: "Primary logo, 2 initial concepts, brand color palette, typography selection, and basic presentation.",
    features: [
      "Primary logo",
      "2 initial logo concepts",
      "Brand color palette",
      "Typography selection",
      "PNG, JPG and PDF files",
      "Basic brand presentation"
    ],
    deliveryTime: "3-5 Days",
    revisions: "Included",
    whatsappMessage: "Hello! I'm interested in your Starter Branding package (PKR 6,000). Please share the details."
  },
  {
    id: "growth",
    name: "Professional Branding",
    badge: "Recommended",
    popular: true,
    pricePkr: "PKR 10,000",
    usdEquivalent: "$36 USD",
    description: "Professional logo with variations, business card, social assets, and mini brand guidelines PDF.",
    features: [
      "Professional logo design",
      "Primary and secondary logo variations",
      "Color palette",
      "Typography system",
      "Business card",
      "Social media profile picture & cover",
      "Mini brand guidelines PDF",
      "Multiple logo export formats"
    ],
    deliveryTime: "5-7 Days",
    revisions: "Included",
    whatsappMessage: "Hello! I'm interested in your Professional Branding package (PKR 10,000). Please share the details."
  },
  {
    id: "ultimate",
    name: "Complete Brand Identity",
    badge: "Full Identity",
    popular: false,
    pricePkr: "PKR 15,000–20,000",
    usdEquivalent: "$54–$72 USD",
    description: "Complete logo suite, full guidelines, stationery, social templates, packaging concept, and mockups.",
    features: [
      "Complete logo suite & variations",
      "Brand color & typography system",
      "Full brand guidelines",
      "Business card and letterhead",
      "Social media templates",
      "Stationery & packaging design concept",
      "Brand mockups & final asset package"
    ],
    deliveryTime: "7-10 Days",
    revisions: "Included",
    whatsappMessage: "Hello! I'm interested in your Complete Brand Identity package (PKR 15,000-20,000). Please share the details."
  }
];

export const CLIENT_REVIEWS = [
  {
    name: "Hamza Malik",
    role: "Founder, Trendly",
    country: "Pakistan",
    comment: "Talha put together our full identity and monthly social creatives. Clean typography, fast turnarounds, and our store visuals finally feel cohesive.",
    project: "Branding & Social Media Design"
  },
  {
    name: "David Chen",
    role: "YouTube Creator, 420K Subs",
    country: "United States",
    comment: "After switching our packaging to Talha's thumbnails, channel CTR climbed from 5% to nearly 12%. The motion edits for our course launch hit the mark on the first draft.",
    project: "Thumbnails & Motion Ads"
  },
  {
    name: "Sarah Jenkins",
    role: "Marketing Lead, Lumina Labs",
    country: "United Kingdom",
    comment: "Reliable, sharp eye for hierarchy, and easy to work with across time zones. His ad creatives gave us our lowest acquisition cost of the quarter.",
    project: "Commercial Creative Sprint"
  }
];
