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
  bio: "From Pakistan, I design fast, user-friendly websites, visual branding, viral thumbnails, and hypermotion ads for founders and freelancers looking to attract dream clients.",
  avatar: "/images/avatar.png",
  laptop3D: "https://framerusercontent.com/images/RIgJp7Rb8S1ABLGpDn2NiyWLAA.png",
  stats: [
    { label: "Projects Completed", value: "180+" },
    { label: "Years of Experience", value: "4+" },
    { label: "Client Retention Rate", value: "99%" },
    { label: "Star Client Reviews", value: "5.0 ★" }
  ],
  whatsappNumber: "+923001234567",
  email: "talhazain.design@gmail.com",
  socials: {
    instagram: "https://instagram.com",
    behance: "https://behance.net",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
    whatsapp: "https://wa.me/923001234567?text=Hi%20Talha,%20I%20am%20interested%20in%20your%20graphic%20designing%20services!"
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
    tag: "Fine-Tune to Perfection",
    description: "You review the drafts and we refine every detail—tweaking typography, colors, animations, and pacing until it matches your exact vision."
  },
  {
    number: "04",
    title: "Final Handover & Launch",
    tag: "Source Files & Assets",
    description: "All production-ready master assets (AI, PSD, SVG, 4K MP4) are organized and delivered with full commercial usage rights ready to deploy."
  }
];

// Packages with PKR pricing requested by user
export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "starter",
    name: "Starter / A-Z Brand & Social",
    badge: "STARTUP FAVORITE",
    popular: false,
    pricePkr: "11,999 PKR",
    usdEquivalent: "$43 USD",
    description: "The complete foundation package requested by founders. Includes A-Z Logo, brand guidelines, branding kit, and monthly 14 social media posts.",
    features: [
      "A-Z Custom Logo Design (3 Unique Concepts)",
      "Official Brand Guidelines & Color/Font Hierarchy",
      "Complete Branding Identity Kit (Mockups & Formats)",
      "Monthly 14 High-Impact Social Media Posts",
      "Source Files Included (AI, PSD, SVG, PNG, PDF)",
      "3 Rounds of Revisions Included",
      "Commercial Usage License",
      "Turnaround: 3-5 Business Days"
    ],
    deliveryTime: "3-5 Days Initial Concepts",
    revisions: "3 Rounds Included",
    whatsappMessage: "Hi Talha! I want to order the Starter Package (11,999 PKR) with Logo, Guidelines, and 14 Social Media Posts."
  },
  {
    id: "growth",
    name: "Growth / Commercial & Motion",
    badge: "MOST POPULAR • BEST VALUE",
    popular: true,
    pricePkr: "24,999 PKR",
    usdEquivalent: "$90 USD",
    description: "Designed for scaling businesses, e-commerce stores, and active creators who need a month of social content, thumbnails, and kinetic motion.",
    features: [
      "Everything in Starter Package Included",
      "Extended Brand Identity & Packaging Guidelines",
      "Monthly 28 Social Media Posts (Complete Month Content)",
      "6 High-CTR YouTube / Social Thumbnails",
      "4 Performance Advertisement Creatives (Meta / Google)",
      "1 Hypermotion Kinetic Motion Ad (15-30s)",
      "Complete Vector Master Files & Commercial Rights",
      "Priority WhatsApp Communication & Support",
      "Turnaround: 5-7 Business Days"
    ],
    deliveryTime: "5-7 Days Delivery",
    revisions: "Unlimited Revisions",
    whatsappMessage: "Hi Talha! I want to order the Growth Package (24,999 PKR) with Brand System, 28 Posts, 6 Thumbnails, and Hypermotion Ad."
  },
  {
    id: "ultimate",
    name: "Ultimate / Hypermotion with Voiceover",
    badge: "FULL-SERVICE AGENCY SUITE",
    popular: false,
    pricePkr: "44,999 PKR",
    usdEquivalent: "$160 USD",
    description: "The complete visual dominance package. Includes UGC ads, YouTube thumbnail suites, and high-octane hypermotion ads with professional voiceover.",
    features: [
      "Everything in Growth Package Included",
      "Enterprise Brand Strategy & Complete Style System",
      "Monthly 40+ Social Posts, Carousels & Story Assets",
      "12 High-CTR YouTube / Social Thumbnails",
      "4 High-Converting UGC Video Ads",
      "4 Hypermotion Ads with Professional Voiceover & Sound FX",
      "Scriptwriting & Storyboard Direction Included",
      "Full Project Files (After Effects, Premiere, Illustrator)",
      "24/48hr Rush Turnaround & Dedicated Creative Director Call"
    ],
    deliveryTime: "Priority 24/48hr Sprint",
    revisions: "Unlimited VIP Revisions",
    whatsappMessage: "Hi Talha! I want to order the Ultimate Package (44,999 PKR) with Hypermotion with Voiceover, UGC Ads, and Full Agency Suite."
  }
];

export const CLIENT_REVIEWS = [
  {
    name: "Hamza Malik",
    role: "Founder, Trendly E-Commerce",
    country: "Pakistan",
    comment: "Talha designed our complete A-Z branding and monthly social posts. The 11,999 PKR package is unmatched in value—the quality looks like an international $2,000 design agency. Orders doubled within 3 weeks!",
    project: "Starter Brand & Social Package"
  },
  {
    name: "David Chen",
    role: "YouTube Creator (420K Subs)",
    country: "United States",
    comment: "His thumbnails boosted my video CTR from 5% to almost 12%. The hypermotion ads with voiceover he edited for my course launch were pure fire. Fast delivery and zero friction.",
    project: "Thumbnails & Hypermotion with Voiceover"
  },
  {
    name: "Sarah Jenkins",
    role: "Marketing Director, Lumina Labs",
    country: "United Kingdom",
    comment: "Talha's attention to detail, typography, and speed is extraordinary. Our UGC and Hypermotion ads had the lowest CPA of any creatives we ran this quarter.",
    project: "Growth Commercial & Motion Package"
  }
];
