import type {
  BusinessTip,
  DirectoryBusiness,
  LearningArticle,
  WebsitePackage,
} from '../types/app';

export const APP_IMAGES = {
  heroSme: '/src/assets/images/hero_png_sme_1796908211836.jpg',
  marketing: '/src/assets/images/marketing_digital_png_1796908210565.jpg',
  webdev: '/src/assets/images/webdev_studio_redline_1796908212046.jpg',
  branding: '/src/assets/images/branding_design_png_1796908212524.jpg',
  directory: '/src/assets/images/directory_png_market_1796908212591.jpg',
} as const;

export const PNG_PROVINCES = [
  'All PNG',
  'Jiwaka (Banz)',
  'NCD (Port Moresby)',
  'Morobe (Lae)',
  'Western Highlands (Mt Hagen)',
  'East New Britain (Kokopo)',
  'Eastern Highlands (Goroka)',
  'Madang',
  'Milne Bay (Alotau)',
  'West New Britain (Kimbe)',
] as const;

export const REDLINE_CONTACT = {
  companyName: 'Redline Digital Solution PNG',
  tagline: 'Practical websites, branding, and digital growth for Papua New Guinea SMEs.',
  phoneDisplay: '+675 74590895',
  phoneHref: 'tel:+67574590895',
  whatsappNumber: '67574590895',
  email: 'redlinedigitalsolution@gmail.com',
  location: 'Banz, Jiwaka Province, Papua New Guinea',
  hours: 'Mon – Fri · 8:00 AM – 5:00 PM PGT',
  website: 'https://redlinedigital.com.pg',
};

export function buildWhatsAppUrl(message: string, phoneNumber = REDLINE_CONTACT.whatsappNumber): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export const DAILY_BUSINESS_TIPS: BusinessTip[] = [
  {
    id: 'tip-whatsapp-catalog',
    topic: 'Sales & Orders',
    title: 'Show Prices in PGK on Your WhatsApp Catalog',
    summary:
      'PNG buyers scroll quickly on mobile data. Listing clear Kina prices and product photos inside WhatsApp Business cuts back-and-forth "How much?" messages by half.',
    actionStep: 'Add your top 5 products with PGK price, size, and pickup location in WhatsApp Business.',
    provinceFocus: 'All PNG',
  },
  {
    id: 'tip-mobile-payments',
    topic: 'Payments',
    title: 'Accept Mobile Banking & Wallet Transfers Clearly',
    summary:
      'Many customers in Port Moresby, Lae, and provincial centres prefer BSP Mobile Banking, Kina Bank, or CellMoni. Keep a clean payment instruction image ready to send.',
    actionStep: 'Save a crisp single-image card with your account name, bank, and reference instructions.',
    provinceFocus: 'NCD (Port Moresby)',
  },
  {
    id: 'tip-low-data-images',
    topic: 'Digital Marketing',
    title: 'Compress Flyers Before Posting on Facebook',
    summary:
      'Heavy 5MB flyers load slowly on 3G/4G networks in PNG. Exporting crisp square graphics under 300KB helps customers open your post instantly without burning data.',
    actionStep: 'Export flyers as 1080x1080 JPG at 80% quality with large, bold text.',
    provinceFocus: 'Morobe (Lae)',
  },
  {
    id: 'tip-ipa-tin',
    topic: 'Business Credibility',
    title: 'Register Your IPA Name Before Printing Labels',
    summary:
      'Corporate buyers and supermarkets in PNG require an IPA certificate and IRC TIN before stocking your goods. Securing your name early protects your brand.',
    actionStep: 'Check name availability on IPA online registry before ordering packaging or domain names.',
    provinceFocus: 'All PNG',
  },
  {
    id: 'tip-google-maps',
    topic: 'Local Discovery',
    title: 'Pin Your Exact Shop Location on Google Maps',
    summary:
      'Customers travelling between Gerehu, Gordons, Eriku, or Kokopo search Google Maps for nearby hardware, salons, and cafés. A verified pin brings walk-in foot traffic.',
    actionStep: 'Add your shop photo, opening hours, and phone number to Google Business Profile.',
    provinceFocus: 'Western Highlands (Mt Hagen)',
  },
];

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    id: 'art-whatsapp-business-png',
    category: 'Digital Marketing',
    title: 'Turn WhatsApp Business Into Your 24/7 PNG Shopfront',
    subtitle: 'Organize product catalogs, quick replies, and order confirmations without needing expensive software.',
    readMinutes: 4,
    publishedLabel: 'Updated for 2026',
    provinceTag: 'All PNG',
    image: APP_IMAGES.heroSme,
    imageAlt: 'Papua New Guinea boutique owner managing digital customer orders on her smartphone',
    paragraphs: [
      'Across Papua New Guinea, WhatsApp is where business happens every day. Whether you sell meri blouses in Port Moresby, fresh roasted coffee from Goroka, or catering trays in Lae, switching from personal WhatsApp to the free WhatsApp Business app gives your SME immediate structure.',
      'Instead of scrolling through your phone gallery to resend photos and prices every time a customer asks, the Catalog tool holds up to 500 items with clear Kina (PGK) pricing, short descriptions, and item codes. Customers can browse your catalog and tap "Message Business" on the exact item they want.',
      'Combine your catalog with Quick Replies (like /bank for BSP or Kina Bank transfer details, and /pickup for your market stall or office location) so you reply professionally in seconds even during busy lunch rushes.',
    ],
    checklist: [
      'Download WhatsApp Business (free on Android Play Store) and verify your business SIM.',
      'Set your Business Profile with opening hours, town/suburb, and a clean logo.',
      'Upload 6–10 best-selling items with clear daylight photos and PGK prices.',
      'Create 3 Quick Replies: /bank (payment details), /delivery (PNG Post / courier fees), and /hours.',
    ],
    pngExample:
      'A bakery in Boroko reduced customer reply time from 20 minutes to under 2 minutes by saving /price and /bank quick replies, increasing weekend cake pre-orders.',
  },
  {
    id: 'art-facebook-marketing-png',
    category: 'Digital Marketing',
    title: 'How to Reach Real PNG Buyers on Facebook Without Wasting Budget',
    subtitle: 'Practical targeting, honest pricing, and post formats built for Papua New Guinea mobile feeds.',
    readMinutes: 5,
    publishedLabel: 'Updated for 2026',
    provinceTag: 'NCD & Lae',
    image: APP_IMAGES.marketing,
    imageAlt: 'Mobile marketing performance analytics on a clean desk',
    paragraphs: [
      'Facebook remains the largest online marketplace in PNG, yet many SMEs post blurry photos with "Inbox for price" captions. In PNG, buyers trust businesses that show the price in PGK upfront, list their real phone number, and state clearly whether delivery or pickup is available.',
      'When boosting a post with even K30–K50, avoid targeting "All Worldwide" or broad interests. Narrow your location to the exact city you can deliver to—such as Port Moresby (25km radius), Lae, or Kokopo—so you do not pay for clicks from outside your delivery zone.',
      'Post consistently 3 times a week: one product showcase with price, one behind-the-scenes photo showing real people making or packing the order, and one customer review or delivery confirmation.',
    ],
    checklist: [
      'Write clear headlines: Product Name + Price in PGK + Location in the first two lines.',
      'Include a direct WhatsApp link (wa.me/675...) so buyers message you in one tap.',
      'Set ad location strictly to towns where your courier or driver delivers.',
      'Reply to comments publicly with helpful answers to build trust with other readers.',
    ],
    pngExample:
      'A Lae solar kit supplier switched from "PM for price" to listing K450 starter kits with a WhatsApp link and saw genuine inquiries triple in two weeks.',
  },
  {
    id: 'art-why-website-png',
    category: 'Websites',
    title: 'Why Your PNG Business Needs a Website Even If You Have Facebook',
    subtitle: 'Build corporate credibility, win tenders, and own your business home online with .com.pg or .com.',
    readMinutes: 5,
    publishedLabel: 'Redline Guide',
    provinceTag: 'All PNG',
    image: APP_IMAGES.webdev,
    imageAlt: 'Responsive red and white SME website displayed on laptop and Android phone',
    paragraphs: [
      'A Facebook Page is great for daily promotion, but you do not own Facebook—algorithms change, pages get locked, and corporate procurement teams rarely accept a social media link on a tender or supplier registration form.',
      'A fast, mobile-first business website gives your company a permanent home. When NGOs, mining contractors, government departments, or overseas tourists search Google for services in Papua New Guinea, a clean website with your IPA details, service list, and company email (such as info@yourcompany.com.pg) immediately sets you apart.',
      'For PNG internet speeds, your website must stay lightweight: compressed images, clear phone and WhatsApp buttons at the top, and pages under 1MB so visitors on Digicel or Vodafone data can load it in under 3 seconds.',
    ],
    checklist: [
      'Register a memorable domain (.com.pg for local PNG trust or .com for regional reach).',
      'Include a clear "Services", "About Us", and "Contact / Request Quote" page.',
      'Put your clickable phone number and WhatsApp button in plain sight on mobile.',
      'Keep page weight light so users in regional provinces can browse smoothly.',
    ],
    pngExample:
      'A Port Moresby electrical contractor launched a 4-page mobile website with downloadable company profile PDF and qualified for two commercial maintenance tenders.',
  },
  {
    id: 'art-packaging-branding-png',
    category: 'Branding & Design',
    title: 'Packaging & Logo Rules That Help PNG Products Enter Supermarkets',
    subtitle: 'Stand out on shelves in Port Moresby and Lae with legible typography, clean labels, and print-ready logos.',
    readMinutes: 4,
    publishedLabel: 'Design Playbook',
    provinceTag: 'Highlands & Islands',
    image: APP_IMAGES.branding,
    imageAlt: 'Highland Papua New Guinea coffee bags with crisp red and white branding labels',
    paragraphs: [
      'Papua New Guinea produces world-class coffee, honey, coconut oil, bilums, and spices—yet great local products often struggle to get shelf space because their labels peel, fade, or crowd too many fonts onto a small sticker.',
      'Strong branding starts with a simple vector logo that works clearly in just two colors (for example, crisp red and white or black and white) so it looks sharp whether printed on a kraft coffee pouch, embroidered on a work shirt, or shrunk into a WhatsApp profile circle.',
      'Every retail label should organize information clearly: Brand Name at the top, Product Type in the middle, and Weight (e.g., 250g), PNG Origin, Best Before space, and Business Contact cleanly at the bottom.',
    ],
    checklist: [
      'Keep your logo to 1–2 primary colors and test it in black & white.',
      'Use at most 2 clean, readable fonts on flyers and product packaging.',
      'Always request vector source files (SVG, PDF, AI) from your graphic designer.',
      'Print sample stickers on waterproof vinyl if your product goes in fridges or damp climates.',
    ],
    pngExample:
      'A Goroka honey producer redesigned their jar sticker with clean highland motif lines, bold weight text, and a batch stamp box—helping them stock two Port Moresby grocers.',
  },
  {
    id: 'art-cashflow-bookkeeping-png',
    category: 'Business Basics',
    title: 'Separating Business Cash From Wantok & Personal Spending',
    subtitle: 'Simple daily habits for PNG entrepreneurs to protect working capital and grow sustainably.',
    readMinutes: 6,
    publishedLabel: 'SME Essentials',
    provinceTag: 'All PNG',
    paragraphs: [
      'One of the biggest challenges facing Papua New Guinea SMEs is mixing daily shop takings with personal or family expenses. When cash from the till pays directly for personal groceries or sudden family obligations without tracking, it becomes impossible to know if the business is actually making a profit.',
      'Start by opening a dedicated SME bank account (such as a BSP SME Account or Kina Bank business account) and paying yourself a fixed weekly or fortnightly owner wage. Even if that wage starts small, keeping business revenue separate protects your stock replenishment money.',
      'Record every sale and expense daily—either in a simple hardcover cashbook or a mobile spreadsheet—so at month-end you know your top-selling items and your true profit margin after transport and mobile data costs.',
    ],
    checklist: [
      'Open a separate bank account strictly for business deposits and supplier payments.',
      'Pay yourself a set owner salary instead of taking random cash from the till.',
      'Save receipts for fuel, market fees, stock, and phone credits every single day.',
      'Set aside 10–15% of net profit into a separate reserve for equipment or emergencies.',
    ],
    pngExample:
      'A Koki fresh-fish vendor began banking daily takings separately and paying a fixed fortnightly wage, allowing her to save enough within 5 months to buy a second chest freezer.',
  },
  {
    id: 'art-digital-invoicing-png',
    category: 'Business Basics',
    title: 'Writing Clean Quotes & Invoices That Get Paid Faster',
    subtitle: 'Look professional to corporate clients, schools, and NGOs across Papua New Guinea.',
    readMinutes: 4,
    publishedLabel: 'SME Essentials',
    provinceTag: 'All PNG',
    paragraphs: [
      'When quoting a school, church, or company in PNG, sending a plain text message rarely gets approved by finance officers. A branded PDF quote or invoice on clean letterhead builds instant confidence and speeds up cheque or EFT processing.',
      'Every invoice should clearly display your registered business name, IPA/TIN number (if applicable), unique invoice number (e.g., INV-2026-014), itemized quantities and unit prices in PGK, GST breakdown if GST-registered, and exact bank deposit details.',
      'Always save invoices as PDF files rather than Word documents before sending via WhatsApp or email so numbers cannot shift or get accidentally edited on the recipient’s phone.',
    ],
    checklist: [
      'Include invoice number, issue date, and payment due date (e.g., 7 days or 50% deposit).',
      'List bank name, BSB/Branch, Account Name, and Account Number clearly.',
      'Export to PDF before sending on WhatsApp or email.',
      'Follow up politely 2 days before the due date with the invoice PDF attached again.',
    ],
    pngExample:
      'A catering SME in Mt Hagen created a branded Redline invoice template and saw corporate clients settle invoices within 5 days instead of waiting weeks.',
  },
];

export const DIGITAL_MARKETING_CHANNELS = [
  {
    id: 'dm-facebook',
    channel: 'Facebook Page & Marketplace',
    reach: 'Best for broad consumer reach across PNG towns',
    summary:
      'Create a dedicated Business Page rather than selling only from a personal profile. Post clear PGK prices, crisp square photos, and exact pickup or delivery details.',
    tips: [
      'Post between 11:30 AM–1:30 PM and 6:30 PM–8:30 PM when PNG mobile traffic peaks.',
      'Target boosted posts strictly by city (Port Moresby, Lae, Kokopo, Hagen) to save budget.',
      'Pin your contact & ordering instructions post to the top of your page.',
    ],
  },
  {
    id: 'dm-whatsapp',
    channel: 'WhatsApp Business & Status',
    reach: 'Best for closing orders & repeat local buyers',
    summary:
      'Your existing customers already check WhatsApp Status daily. Share new stock arrivals, daily food menus, and limited-time promos cleanly without spamming group chats.',
    tips: [
      'Ask customers to save your business number so they can view your WhatsApp Status.',
      'Keep Status slides to 3–5 per day with big readable price text.',
      'Use Labels ("New Order", "Deposit Paid", "Ready for Pickup") to stay organized.',
    ],
  },
  {
    id: 'dm-google',
    channel: 'Google Business Profile',
    reach: 'Best for walk-in shops, clinics, lodges & trades',
    summary:
      'Appear on Google Search and Google Maps when locals, expats, and travellers search for "hardware near me" or "lodge in Madang". Completely free to verify.',
    tips: [
      'Upload exterior storefront photos so drivers and customers recognize your building.',
      'Keep public holiday hours accurate so people never arrive to locked gates.',
      'Ask satisfied customers to leave a short Google review.',
    ],
  },
  {
    id: 'dm-lowdata',
    channel: 'Low-Data Visual Strategy',
    reach: 'Essential for provincial & mobile-first PNG buyers',
    summary:
      'Heavy videos and cluttered posters burn mobile credit and get skipped. Clean, fast-loading visuals communicate your offer in under 2 seconds.',
    tips: [
      'Keep social flyers under 300KB and stick to max 3 short text lines per image.',
      'Shoot product photos near a bright window instead of using dark indoor flash.',
      'Use high contrast (red/black text on white) for sharp clarity on budget Android screens.',
    ],
  },
];

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'pkg-starter',
    name: 'SME Starter Presence',
    pricePGK: 'K1,200',
    timeline: '5–7 working days',
    bestFor: 'Trades, consultancies, salons, and local shops needing a trusted online home.',
    features: [
      '1–3 clean mobile-first pages (Home, Services, Contact)',
      'Direct WhatsApp ordering & inquiry button',
      'Low-data optimization for PNG mobile networks',
      'Google Maps location embed & basic SEO setup',
    ],
  },
  {
    id: 'pkg-growth',
    name: 'Business Growth Website',
    pricePGK: 'K2,400',
    timeline: '10–14 working days',
    bestFor: 'Growing SMEs bidding for corporate tenders, lodges, clinics, and distributors.',
    recommended: true,
    features: [
      'Up to 6 custom pages + downloadable Company Profile PDF',
      'Custom .com.pg or .com domain guidance & business email setup',
      'Service quote request form routed to email & WhatsApp',
      'Google Business Profile & search indexing setup',
    ],
  },
  {
    id: 'pkg-catalog',
    name: 'Online Store & Catalog',
    pricePGK: 'K3,800',
    timeline: '2–3 weeks',
    bestFor: 'Retailers, coffee brands, apparel shops, and wholesalers selling nationwide.',
    features: [
      'Searchable product catalog with PGK pricing & categories',
      'WhatsApp cart checkout & bank transfer order confirmations',
      'Delivery zone info for NCD, Lae, and PNG Air Freight',
      'Easy training session so your team can update products',
    ],
  },
];

export const BRANDING_PILLARS = [
  {
    id: 'brand-logo',
    title: '01. Clean, Scalable Logo Marks',
    summary:
      'Avoid overly detailed clipart or tiny text inside your logo. A strong SME logo stays recognizable when printed on a receipt, stitched on a polo shirt, or viewed as a small WhatsApp icon.',
    rule: 'Test your logo at 32px wide—if you cannot tell what it is, simplify it.',
  },
  {
    id: 'brand-colors',
    title: '02. Disciplined 2-Color Palette',
    summary:
      'Pick one confident primary brand color (like Redline Crimson) paired with crisp white and charcoal text. Too many bright colors make flyers harder to read and increase printing costs.',
    rule: '60% clean background, 30% supporting dark/light neutral, 10% bold brand accent.',
  },
  {
    id: 'brand-flyers',
    title: '03. Readable Social & Print Flyers',
    summary:
      'Every promotional flyer should answer four questions in 3 seconds: What are you selling? How much is it in PGK? Where are you located? How do I contact you?',
    rule: 'Leave at least 25% empty whitespace so your price and phone number stand out.',
  },
  {
    id: 'brand-packaging',
    title: '04. Shelf-Ready Product Labels',
    summary:
      'Local PNG honey, coffee, chips, and cosmetics win repeat buyers when labels include net weight, ingredients, PNG origin pride, and clear contact details.',
    rule: 'Always double-check spelling, phone numbers, and batch/expiry spaces before bulk printing.',
  },
];

export const LOCAL_DIRECTORY_BUSINESSES: DirectoryBusiness[] = [
  {
    id: 'dir-kila-apparel',
    name: "Kila's Island Apparel & Gifts",
    category: 'Retail & Food',
    city: 'Boroko, Port Moresby',
    province: 'NCD (Port Moresby)',
    description:
      'Contemporary meri blouses, tailored island shirts, and locally crafted corporate gift packs made in Port Moresby.',
    services: ['Custom Meri Blouses', 'Corporate Island Wear', 'Gift Packs'],
    hours: 'Mon – Sat · 8:30 AM – 5:00 PM',
    phone: '+675 7120 4412',
    whatsapp: '67571204412',
    partnerSince: 'Redline Partner · 2025',
  },
  {
    id: 'dir-highland-roast',
    name: 'Goroka Highland Roast Coffee',
    category: 'Agriculture & Coffee',
    city: 'Goroka',
    province: 'Eastern Highlands (Goroka)',
    description:
      'Single-origin smallholder Arabica roasted fresh weekly in Eastern Highlands, supplying cafes and offices nationwide.',
    services: ['Whole Bean & Ground 250g/1kg', 'Office Coffee Supply', 'Wholesale Export'],
    hours: 'Mon – Fri · 8:00 AM – 4:30 PM',
    phone: '+675 7345 1908',
    whatsapp: '67573451908',
    website: 'https://redlinedigital.com.pg',
    partnerSince: 'Redline Partner · 2025',
  },
  {
    id: 'dir-milne-bay-artisans',
    name: 'Milne Bay Artisans & Honey Co-op',
    category: 'Agriculture & Coffee',
    city: 'Alotau',
    province: 'Milne Bay (Alotau)',
    description:
      'Network of village weavers and beekeepers producing organic bush honey, hand-woven bilums, and woven pandanus baskets.',
    services: ['Organic Jarred Honey', 'Traditional Bilums', 'Air Freight Orders'],
    hours: 'Mon – Sat · 8:00 AM – 4:00 PM',
    phone: '+675 7488 2104',
    whatsapp: '67574882104',
  },
  {
    id: 'dir-morobe-solar',
    name: 'Morobe Solar & Electrical Services',
    category: 'Services & Trades',
    city: 'Top Town, Lae',
    province: 'Morobe (Lae)',
    description:
      'PNG-owned solar power installation, backup inverter kits, and commercial electrical maintenance across Morobe and Highlands.',
    services: ['Home Solar Kits', 'Shop Backup Power', 'Electrical Wiring'],
    hours: 'Mon – Sat · 7:30 AM – 5:00 PM',
    phone: '+675 7211 9033',
    whatsapp: '67572119033',
    partnerSince: 'Redline Partner · 2026',
  },
  {
    id: 'dir-kokopo-reef-lodge',
    name: 'Rabaul & Kokopo Harbour Guest House',
    category: 'Tourism & Hospitality',
    city: 'Kokopo',
    province: 'East New Britain (Kokopo)',
    description:
      'Clean family-run boutique accommodation near Kokopo beachfront offering airport transfers, tour bookings, and business Wi-Fi.',
    services: ['Air-Con Rooms', 'Tavurvur Guided Tours', 'Conference Meals'],
    hours: 'Daily · 24 Hour Check-In Desk',
    phone: '+675 7190 5541',
    whatsapp: '67571905541',
  },
  {
    id: 'dir-hagen-fresh',
    name: 'Wahgi Valley Fresh Produce Logistics',
    category: 'Retail & Food',
    city: 'Mt Hagen',
    province: 'Western Highlands (Mt Hagen)',
    description:
      'Cold-chain consolidation and air-freight supply of fresh broccoli, potatoes, strawberries, and kaukau from Western Highlands to NCD.',
    services: ['Bulk Vegetable Supply', 'Supermarket Contracts', 'Air Freight Packing'],
    hours: 'Mon – Sat · 6:00 AM – 4:00 PM',
    phone: '+675 7092 6180',
    whatsapp: '67570926180',
    partnerSince: 'Redline Partner · 2025',
  },
  {
    id: 'dir-madang-print',
    name: 'Kalibobo Print & Signage PNG',
    category: 'Tech & Creative',
    city: 'Madang Town',
    province: 'Madang',
    description:
      'Pull-up banners, shopfront signage, vehicle decals, and waterproof product stickers for SMEs along the Momase coast.',
    services: ['Shop Signage', 'Vinyl Product Labels', 'Uniform Printing'],
    hours: 'Mon – Fri · 8:00 AM – 5:00 PM',
    phone: '+675 7381 2277',
    whatsapp: '67573812277',
  },
  {
    id: 'dir-redline-hq',
    name: 'Redline Digital Solution PNG',
    category: 'Tech & Creative',
    city: 'Banz',
    province: 'Jiwaka (Banz)',
    description:
      'Digital agency helping Papua New Guinea SMEs launch fast websites, memorable branding, social media campaigns, and mobile tools.',
    services: ['SME Websites', 'Brand Identity & Logos', 'Digital Marketing'],
    hours: 'Mon – Fri · 8:00 AM – 5:00 PM PGT',
    phone: '+675 74590895',
    whatsapp: '67574590895',
    website: 'https://redlinedigital.com.pg',
    partnerSince: 'App Publisher',
  },
];
