// Marquis Manor content — single source of truth for brand copy, contact details, collections,
// products and team used across the site.
//
// Sources: https://themarquismanor.com/ (home, about-us, company, team, contact, collections,
// privacy-policy and product pages, retrieved 2026-12-02) and the "Home_Page" Google Drive folder
// (interior renders, product renders, bar + wing console animations). The official site spells the
// brand "Marquise Manor" in a few paragraphs; it is normalised here to "Marquis Manor".

export const SITE = {
  name: 'Marquis Manor',
  legalName: 'TheMarquisManor',
  logo: { the: 'The', first: 'Marquis', second: 'Manor', tagline: 'Luxury Furniture Group' },
  title: 'Luxury Furniture & Bespoke Designer Furniture | Marquis Manor',
  description:
    'Discover bespoke luxury furniture by Marquis Manor. Explore designer sofas, chairs, tables, beds and statement pieces crafted with exceptional artistry and craftsmanship.',
  motto: 'Grandeur. Artistry. Effortless Panache.',
  url: 'https://themarquismanor.com',
};

export const CONTACT = {
  email: 'Info@marquismanor.com',
  phone: '9211499882',
  /** The number behind "Enquiry Now" on themarquismanor.com. */
  whatsapp: '919211499882',
  offices: [
    { city: 'New Delhi', address: 'M-92, 1st Floor, GK-1, New Delhi - 110048' },
    {
      city: 'Dubai',
      address: 'Office# 103, Taj Wellington Mews by BNW (Previously known as Dusit Princess Residences), Dubai Marina, Dubai, U.A.E.',
    },
  ],
  /** The map on themarquismanor.com/contact. */
  map: {
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.5748815452553!2d77.23366397495398!3d28.55249508771163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3874204de3d%3A0xe1c338c0155c477e!2sMarquis%20Manor!5e0!3m2!1sen!2sin!4v1796280683814!5m2!1sen!2sin',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Marquis%20Manor%2C%20M-92%2C%20GK-1%2C%20New%20Delhi%20110048',
  },
};

export const SOCIAL = [
  { name: 'Instagram', href: 'https://www.instagram.com/themarquismanor/' },
  { name: 'Facebook', href: 'https://www.facebook.com/themarquismanor/' },
  { name: 'Pinterest', href: 'https://in.pinterest.com/marquismanor/' },
  { name: 'X', href: 'https://x.com/themarquismanor' },
  { name: 'Threads', href: 'https://www.threads.com/@themarquismanor' },
  { name: 'YouTube', href: 'https://www.youtube.com/@themarquismanor' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/themarquismanor/' },
];

/** Site routes (old Obsidian Assembly paths redirect here — see next.config.mjs). */
export const ROUTES = {
  home: '/',
  collections: '/collections',
  furniture: '/furniture',
  about: '/about',
  contact: '/contact',
  team: '/team',
  privacy: '/privacy-policy',
};

const IMG = '/images/marquis';

export type Collection = {
  name: string;
  /** Short mood line distilled from the collection description. */
  mood: string;
  /** Official description. */
  description: string;
  /** One line, used where space is short. */
  short: string;
  /** Closing line, shown where the collection has no featured piece. */
  signature: string;
  /** Full-resolution render (native pixels). */
  image: string;
};

/** Every collection on themarquismanor.com/collections, in the same (alphabetical) order. */
export const COLLECTIONS: Collection[] = [
  {
    name: 'Accessories',
    mood: 'Intentional · Adaptable',
    description:
      'The Accessories Collection embraces the beauty of intentional design. Ranging from stylish accents to practical décor items, each accessory is made to work within an interior context that supports and enhances your space. These accessories will give your living environment personality, charm and the last touch of perfection through meticulous craft and adaptable aesthetic.',
    short: 'Stylish accents and practical décor, made to support and enhance your space.',
    signature: 'The last touch of perfection.',
    image: `${IMG}/collections/accessories.webp`,
  },
  {
    name: 'Angel',
    mood: 'Grace · Tranquillity',
    description:
      'The Angel Collection draws inspiration from beauty and grace that transcends life. Each piece features soft curves, delicate detailing and luminous finishes, each design exudes calmness, purity, and divine elegance and helps to add tranquillity, lightness, and spiritual charm to a modern living space, with inspiration from above.',
    short: 'Soft curves, delicate detailing and luminous finishes.',
    signature: 'Inspiration from above.',
    image: `${IMG}/collections/angel.webp`,
  },
  {
    name: 'Astronomica',
    mood: 'Cosmic · Celestial',
    description:
      'The Astronomica Collection symbolizes the wonders of the universe. Each piece, worthy of contemplation, is designed with cosmic patterns, starry accents and celestial hues to reflect the awe, beauty, and majesty of the cosmos, adding an element of surprise, depth, imagination, and ethereal elegance to interior design inspired by the night sky and beyond.',
    short: 'Cosmic patterns, starry accents and celestial hues inspired by the night sky and beyond.',
    signature: 'Ethereal elegance.',
    image: `${IMG}/collections/astronomica.webp`,
  },
  {
    name: 'Bagicha',
    mood: 'Floral · Earthy',
    description:
      'The Bagicha Collection by Marquis Manor is inspired by the vibrant charm and tranquility of blooming gardens. With floral patterns, earthy colours, and organic textures, each product encapsulates a sense of nature in full bloom, and takes the natural elements of freshness, warmth and rustic chic to modern spaces.',
    short: 'Floral patterns, earthy colours and organic textures from blooming gardens.',
    signature: 'Nature in full bloom.',
    image: `${IMG}/collections/bagicha.webp`,
  },
  {
    name: 'Circus',
    mood: 'Playful · Theatrical',
    description:
      'Inspired by the fantastical circus arts, the Circus Collection by Marquis Manor pairs vivid colors, fanciful forms, and dynamic textures to evoke the joy, playfulness, drama, and nostalgia of the big top! Let the Circus Collection bring a sense of fun, creativity, and theatricality to your space.',
    short: 'Vivid colours, fanciful forms and dynamic textures that bring fun and theatricality to a space.',
    signature: 'The joy of the big top.',
    image: `${IMG}/collections/circus.webp`,
  },
  {
    name: 'House of Cards',
    mood: 'Geometric · Bold',
    description:
      'The House of Cards Collection from Marquis Manor conveys the balance and bold geometric shapes of stacked cards. With strong line work, layered shapes and dynamic patterns, both the struggle between stability and fragility and the implications of modern architecture through symmetry, gravity, and visual tension are presented.',
    short: 'Strong line work and layered shapes exploring the tension between stability and fragility.',
    signature: 'Symmetry, gravity and visual tension.',
    image: `${IMG}/collections/house-of-cards.webp`,
  },
  {
    name: 'Jungle Book',
    mood: 'Wild · Vibrant',
    description:
      'The Jungle Book Collection is inspired by the unblemished beauty and vibrancy of nature. Each piece celebrates wild textures, colors, and vivid patterns that recall the forests, creatures, and journey of the wild. It brings adventure, the feeling of wilderness and storytelling into modern day spaces.',
    short: 'Wild textures, colours and vivid patterns that recall the forests and creatures of the wild.',
    signature: 'Signature piece: Egg Center Table.',
    image: `${IMG}/collections/jungle-book.webp`,
  },
  {
    name: 'Marquis Sustainable',
    mood: 'Responsible · Timeless',
    description:
      'The Marquis Sustainable Collection embraces sustainable living and timeless design. All products are made using responsibly sourced materials and sustainable production methods offering elegance while showing environmental responsibility with style, durability, and awareness, respecting the balance of modern luxury with a greener, more responsible future.',
    short: 'Responsibly sourced materials and sustainable production, balancing modern luxury with a greener future.',
    signature: 'Signature piece: Earth Sofa.',
    image: `${IMG}/collections/sustainable.webp`,
  },
  {
    name: 'Metamorphosis',
    mood: 'Transformation · Resilience',
    description:
      'The Metamorphosis Collection draws from beauty that occurs while fostering transformation and growth. Designed to exhibit evolving shapes, flowing lines, and dynamic textures. Each piece reflects transformation, resilience, and regeneration – mirroring and expressing the essence of nature’s cycles and each person’s evolving story through the artistic design between strength and fragility.',
    short: 'Evolving shapes, flowing lines and dynamic textures.',
    signature: 'Between strength and fragility.',
    image: `${IMG}/collections/metamorphosis.webp`,
  },
  {
    name: 'Misr',
    mood: 'Regal · Symbolic',
    description:
      'The Misr Collection recalls old Egypt’s lasting majesty and huge legacy. Each piece has detailed patterns, regal tones together with symbolic motifs. Every piece does also reflect all of the mystique and artistry with the cultural depth that is of Egyptian civilization and brings historical opulence plus storytelling into contemporary interiors.',
    short: 'Detailed patterns, regal tones and symbolic motifs from old Egypt.',
    signature: 'The lasting majesty of old Egypt.',
    image: `${IMG}/collections/misr.webp`,
  },
  {
    name: 'Ocean',
    mood: 'Serenity · Sophistication',
    description:
      'The Ocean Collection by Marquis Manor draws inspiration from both the mystery and the serene beauty of the sea. Every artwork stirs feelings of serenity, sophistication, and enduring linkage to water marvels of the world. Each piece reflects the calming hues in that they are fluid forms, organic textures of ocean waves, marine life, along with coastal elements.',
    short: 'Fluid forms and organic textures drawn from ocean waves, marine life and coastal elements.',
    signature: 'Calming hues of the sea.',
    image: `${IMG}/collections/ocean.webp`,
  },
];

/** Not one of the collections on the official collections page, and no longer in the home gallery (no render in Drive). */
export const MASK: Collection = {
  name: 'Mask',
  mood: 'Mystery · Expression',
  description:
    "Influenced by the mystery associated with cultural masks and hidden identities, Marquis Manor's Mask Collection creates a bold statement with artful details, rich carvings, style in contrast, and mystery.",
  short: 'Artful details and rich carvings fusing traditional inspiration, symbolism and modern art.',
  signature: 'The art of disguise.',
  image: `${IMG}/collections/mask.webp`,
};

// Every photo is used in one place only: the rooms on the collection pages (collections/page/), in the home
// gallery (below) and in the header menu (menuPhoto) are all different. See "One place per photo" in CONTENT_MAPPING.md.
const homeRoom = (name: string, scene: string): Collection => ({ ...COLLECTIONS.find((c) => c.name === name)!, image: `${IMG}/scenes/${scene}.webp` });

/** The seven collections in the home page gallery. */
export const HOME_COLLECTIONS: Collection[] = [
  homeRoom('Ocean', 'dolphin-chair-dining'),
  homeRoom('Astronomica', 'halo-chair-lounge'),
  homeRoom('Jungle Book', 'saddle-chair-lounge'),
  homeRoom('Marquis Sustainable', 'mask-sofa-lounge'),
  homeRoom('Circus', 'circus-dining'),
  homeRoom('House of Cards', 'deck-of-cards-lounge'),
  homeRoom('Angel', 'wing-chair-lounge'),
];

/** Photo of a collection or category in the header menu, in its smallest size. */
export const menuPhoto = (slug: string) => `/images/sized/960/marquis/scenes/menu-${slug}.webp`;

export const COLLECTION_COUNT = COLLECTIONS.length;

export type Product = {
  name: string;
  category: string;
  collection?: string;
  description?: string;
  dimensions?: string;
  materials?: string;
  image: string;
  card: string;
  /** Transparent cut-out for the animated Signature Pieces intro row (800px wide; drawn at ~130px). */
  cardCutout?: string;
  /** The cut-out is trimmed to the product (no 3:4 frame), so the intro row insets it. */
  trimmed?: boolean;
  cutout?: string;
  href: string;
};

/** Featured pieces from the home page of the official site (details from their product pages). */
export const PRODUCTS: Record<string, Product> = {
  wingConsole: {
    name: 'Wing Console',
    category: 'Console',
    collection: 'Angel',
    image: `${IMG}/products/wing-console-hq.webp`,
    card: `${IMG}/products/wing-console-card-hq.webp`,
    cardCutout: `${IMG}/row/wing-console.webp`,
    trimmed: true,
    cutout: `${IMG}/cutouts/wing-console.webp`,
    href: `${SITE.url}/product/wing-console/`,
  },
  angelTable: {
    name: 'Angel Center Table',
    category: 'Center Table',
    collection: 'Angel',
    dimensions: 'W 180cm × D 90cm × H 75cm',
    materials: 'Marble, metal, fiberglass',
    image: `${IMG}/products/angel-center-table.webp`,
    card: `${IMG}/products/angel-center-table-card-hq.webp`,
    cardCutout: `${IMG}/row/angel-center-table.webp`,
    cutout: `${IMG}/cutouts/angel-center-table.webp`,
    trimmed: true,
    href: `${SITE.url}/product/angel-center-table/`,
  },
  crocodileSofa: {
    name: 'Crocodile Sofa',
    category: 'Sofa',
    collection: 'Ocean',
    dimensions: 'W 210cm × D 90cm × H 90cm',
    materials: 'Upholstery, resin, fiberglass, beaten metal, HDHMR',
    image: `${IMG}/cutouts/crocodile-sofa.webp`,
    card: `${IMG}/products/crocodile-sofa-card.webp`,
    cardCutout: `${IMG}/row/crocodile-sofa.webp`,
    cutout: `${IMG}/cutouts/crocodile-sofa.webp`,
    trimmed: true,
    href: `${SITE.url}/product/crocodile-sofa/`,
  },
  earthSofa: {
    name: 'Earth Sofa',
    category: 'Sofa',
    collection: 'Marquis Sustainable',
    description:
      'A sculptural tribute to grounded elegance. Clean lines and balanced volumes evoke elemental forms, making it a centering object that grounds the interior with quiet strength.',
    dimensions: 'W 210cm × D 90cm × H 90cm',
    materials: 'Hyacinth, Wood PU Polish, Upholstery, Champagne Gold Polish',
    image: `${IMG}/products/earth-sofa.webp`,
    card: `${IMG}/products/earth-sofa-card.webp`,
    cardCutout: `${IMG}/row/earth-sofa.webp`,
    cutout: `${IMG}/cutouts/earth-sofa.webp`,
    href: `${SITE.url}/product/earth-sofa/`,
  },
  eggTable: {
    name: 'Egg Center Table',
    category: 'Center Table',
    collection: 'Jungle Book',
    description:
      'A rebirth and modern refinement. Gentleness and strength shared through its half-cracked shell, on a sculpted base crafted in organic materials.',
    dimensions: 'W 120cm × D 150cm × H 45cm',
    materials: 'Marble top, Champagne Gold Polish, HDHMR, Metal, Veneer',
    image: `${IMG}/products/egg-center-table.webp`,
    card: `${IMG}/products/egg-center-table-card.webp`,
    cardCutout: `${IMG}/row/egg-center-table.webp`,
    cutout: `${IMG}/cutouts/egg-table.webp`,
    href: `${SITE.url}/product/egg-center-table/`,
  },
  butterflyTable: {
    name: 'Butterfly Center Table',
    category: 'Center Table',
    collection: 'Bagicha',
    description:
      'Wing-inspired stainless steel legs in a soft champagne gold finish with marble details, bringing motion and grace to any room.',
    dimensions: 'W 120cm × D 120cm × H 45cm',
    materials: 'PVD coated stainless steel, marble',
    image: `${IMG}/products/butterfly-center-table.webp`,
    card: `${IMG}/products/butterfly-center-table-card.webp`,
    cardCutout: `${IMG}/row/butterfly-center-table.webp`,
    href: `${SITE.url}/product/butterfly-center-table/`,
  },
  rossieChair: {
    name: 'Rossie Chair',
    category: 'Chair',
    image: `${IMG}/products/rossie-chair.webp`,
    card: `${IMG}/products/rossie-chair-card.webp`,
    cardCutout: `${IMG}/row/rossie-chair.webp`,
    cutout: `${IMG}/cutouts/rossie-chair.webp`,
    href: `${SITE.url}/product/the-rossie/`,
  },
  buckleTable: {
    name: 'Buckle Center Table',
    category: 'Center Table',
    collection: 'Accessories',
    description:
      'Audacious elegance from a graceful redesign of the everyday buckle form — proof that refinement and modern flair go together.',
    dimensions: 'W 150cm × D 90cm × H 45cm',
    materials: 'Veneer, stainless steel, metallic paint',
    image: `${IMG}/products/buckle-center-table.webp`,
    card: `${IMG}/products/buckle-center-table-card.webp`,
    href: `${SITE.url}/product/buckle-center-table/`,
  },
  stepConsole: {
    name: 'Step Console',
    category: 'Console',
    image: `${IMG}/products/step-console.webp`,
    card: `${IMG}/products/step-console-card.webp`,
    href: `${SITE.url}/product/step-console-green/`,
  },
};

export type Category = {
  name: string;
  /** Used in links: /furniture/<slug> (lib/categories.ts). */
  slug: string;
  /** Product.category values listed under it. Empty: no piece on the site yet, the page offers an enquiry. */
  match: string[];
  children?: Category[];
};

/** Header menu and filters of the Categories page, in the order of the menu on themarquismanor.com. */
export const CATEGORIES: Category[] = [
  {
    name: 'Chairs',
    slug: 'chairs',
    match: ['Chair'],
    children: [
      { name: 'Accent Chair', slug: 'accent-chair', match: [] },
      { name: 'Dining Chair', slug: 'dining-chair', match: [] },
      { name: 'Easy Chair', slug: 'easy-chair', match: [] },
      { name: 'High Back Chair', slug: 'high-back-chair', match: [] },
      { name: 'Sofa Chair', slug: 'sofa-chair', match: [] },
    ],
  },
  {
    name: 'Table',
    slug: 'table',
    match: ['Center Table'],
    children: [
      { name: 'Center Table', slug: 'center-table', match: ['Center Table'] },
      { name: 'Side Table', slug: 'side-table', match: [] },
      { name: 'Executive Table', slug: 'executive-table', match: [] },
      { name: 'Dining Table', slug: 'dining-table', match: [] },
    ],
  },
  { name: 'Bar', slug: 'bar', match: [] },
  { name: 'Bed', slug: 'bed', match: [] },
  { name: 'Console', slug: 'console', match: ['Console'] },
  { name: 'Sofa', slug: 'sofa', match: ['Sofa'] },
];

export const CUSTOMISATION =
  'All types of customisations are available and made to order — including choice of materials, finish, and dimensions.';

export const CORE_VALUES = [
  { title: 'Designing Dreams, Authentically', text: 'We interpret our clients’ aspirations into spatial poetry, grounded in thoughtful, lifestyle-driven design.' },
  { title: 'Transparency as a Principle', text: 'Our proposals are rooted in integrity — free of embellishment, always honest, always considered.' },
  { title: 'Unceasing Innovation', text: 'No two clients, visions, or creations are ever alike. We approach every project as a fresh canvas.' },
  { title: 'Personal Alignment', text: 'By deeply understanding our clients, we craft spaces that reflect not just taste, but truth.' },
  { title: 'A Fully In-House Design Studio', text: 'Every design is born and nurtured within our studio walls.' },
];

export const TEAM = [
  {
    name: 'Shruti Sodhi',
    role: 'Creative Director',
    bio: 'As the creative soul of Marquis Manor, Shruti Sodhi brings visionary depth and refined sensibility to every project. Her holistic approach marries timeless elegance with contemporary luxury, crafting interiors that breathe sophistication and soul.',
  },
  {
    name: 'Shreya',
    role: 'Head of Interior Design',
    bio: 'Interpreting lifestyle, architecture, and spatial dynamics, our Head of Interior Design transforms vision into emotive environments. Every floor plan is a narrative — curated with artistry, purpose, and a sense of place.',
  },
  {
    name: 'Rahul',
    role: 'Head of Production Design',
    bio: 'Where vision meets execution, our Head of Production Design ensures seamless translation from concept to creation, upholding rigorous quality benchmarks across every phase of fabrication.',
  },
  {
    name: 'Raju',
    role: 'Head of 3D Design',
    bio: 'Under the expert eye of our Head of 3D Design, virtual becomes visible. Photorealistic renderings let clients immerse in the design narrative before the first stone is laid.',
  },
  {
    name: 'Yash',
    role: '3D Visualizer',
    bio: '',
  },
  {
    name: 'Aayush Singh',
    role: 'SEO & SMO Manager',
    bio: 'Aayush strengthens the brand’s digital presence through SEO, social media, content strategy and digital marketing, connecting Marquis Manor’s luxury furniture and design story with the right audience.',
  },
];

export const STUDIO_STRENGTHS = [
  { title: 'Creative Autonomy', text: 'Every design is born and nurtured within our studio walls.' },
  { title: 'Craftsmanship Control', text: 'From material selection to finish, quality is ensured.' },
  { title: 'Efficient Timelines', text: 'Streamlined in-house processes enable faster delivery.' },
  { title: 'Tailored Solutions', text: 'Every client receives a one-of-one experience.' },
  { title: 'Cohesive Aesthetic', text: 'Unified vision across furniture and interior design.' },
  { title: 'Global Appeal', text: 'Designs resonate with international sensibilities.' },
];

/** Appointment / enquiry form (official "Book An Appointment To View Our Luxury Catalogue"). */
export const ENQUIRY = {
  open: 'Book Appointment',
  headerButton: 'Enquire Now',
  // Two single words (split-text titles drop inner spaces; the column fits ~9 letters).
  title: ['Private', 'Viewing'],
  submit: 'Request Appointment',
  agreement: 'I agree to be contacted by Marquis Manor regarding my appointment request.',
  policyLink: 'Read our Privacy Policy',
  fields: {
    name: { label: 'Full Name', l1: 'Full', l2: 'Name', placeholder: 'Your name' },
    email: { label: 'Email Address', l1: 'Email', l2: 'Address', placeholder: 'name@example.com' },
    phone: { label: 'Phone Number', placeholder: '+971 / +91' },
    city: { label: 'City', placeholder: 'Dubai' },
    message: { label: 'Your Requirements /', l1: 'Your', l2: 'Requirements /', placeholder: 'Home or office, the rooms you are furnishing, pieces you love…' },
  },
  thanks: {
    title: 'Thank you',
    line1: 'Your appointment request has been noted.',
    line2: 'A Marquis Manor designer will be in touch.',
  },
};

/** Contact page ("The Marquis Concierge"). */
export const CONCIERGE = {
  title: ['Marquis Manor', 'Concierge'],
  subtitle: 'Experience our bespoke luxury furniture by appointment in New Delhi and Dubai. Tell us about your space, and a Marquis Manor designer will be in touch.',
  /** The drafting table beside the title: the chair takes colour as the form is filled in. */
  sketch: {
    note: 'Fill in the form and watch your piece take shape.',
    plate: { name: ['Commission for', 'Your name'], city: ['Destination', 'Your city'], maker: 'Drawn by' },
  },
  fields: { name: 'Name', email: 'Email', phone: 'Phone', city: 'City', message: 'Requirements' },
  submit: 'Request Appointment',
  consent: 'Your request opens in your e-mail app, ready to send. See our',
  links: [
    { label: 'The Atelier', href: ROUTES.about },
    { label: 'Collections', href: ROUTES.collections },
    { label: 'Commissions', href: ROUTES.furniture },
    { label: 'Private Reserve', href: null }, // opens the appointment form
  ],
};

/** About page ("Chronicle of Craft"): three chapters shown as a timeline, then told in full. */
export const ABOUT = {
  title: ['Chronicle', 'of', 'Craft'],
  eyebrow: 'The Marquis Manor Story',
  lead: 'A story written in limestone, bronze, and timber. Three chapters of unhurried artistry, architectural reverence, and materials transformed by hand.',
  chapters: [
    {
      key: 'journey',
      numeral: 'I',
      title: 'Journey',
      plate: {
        name: 'The Journey',
        heading: ['Founded in Dubai', '& New Delhi'],
        text: 'Bespoke commissions crafted for noble spaces, establishing a heritage of uncompromising furniture craft.',
        photo: { src: `${IMG}/about/courtyard.webp`, alt: 'Sunlit courtyard with a stone table and olive trees' },
      },
      short: 'Founded in Dubai to make bespoke furniture for individual tastes.',
      thumb: { src: `${IMG}/scenes/blossom-dining.webp`, alt: 'Dining room with a hand-finished console by Marquis Manor', cutout: false },
      image: { src: `${IMG}/scenes/corner-lounge.webp`, alt: 'Living room furnished by Marquis Manor' },
      text: [
        'Marquis Manor, based in the heart of Dubai, was founded to fulfill a burgeoning demand for unparalleled luxury and unique craftsmanship. Born from the vision of providing bespoke furniture that caters to individual tastes and preferences, Marquis Manor stands as a beacon of customer-centric innovation in the world of luxury interiors.',
        'At Marquis Manor, we believe in the power of personalization. Imagine a company where you can design your own luxury furniture, selecting from a diverse range of fabrics, woods, colors, and sizes. Our process begins with understanding your unique ideas and needs. From there, our team of professionals meticulously crafts pieces that are nothing short of immaculate and flawless.',
        'We pride ourselves on our unwavering commitment to excellence. Sourcing premium quality materials from around the globe, we ensure that every creation meets the highest standards of luxury and durability. Our primary goal is to provide you with the best, never settling for average.',
        'Marquis Manor is more than just a furniture company; it is a gateway to creating your dream living space. Experience the ultimate in personalized luxury and craftsmanship with Marquis Manor, where your vision becomes a reality.',
      ],
    },
    {
      key: 'inspiration',
      numeral: 'II',
      title: 'Inspiration',
      plate: {
        name: 'Inspiration',
        heading: ['Nature, Wildlife', '& Architecture'],
        text: 'Forms drawn from organic majesty, the flow of rivers, and the permanence of structural antiquity.',
        photo: { src: `${IMG}/about/bedroom.webp`, alt: 'Bedroom in cream and walnut' },
      },
      short: 'Drawn from nature, the majesty of wildlife, and marine life.',
      thumb: { src: `${IMG}/interiors/jungle-book-bedroom.webp`, alt: 'Bedroom with nature-inspired wall panels', cutout: false },
      image: { src: `${IMG}/scenes/pool-bar.webp`, alt: 'Indoor pool and bar with peacock-feather wall panels' },
      text: [
        'At Marquis Manor, we embody the pinnacle of creativity and style, crafting furniture that transforms spaces into works of art. Each piece showcased on our website is meticulously designed, drawing inspiration from the enchanting wonders of nature, the majesty of wildlife, and the serenity of marine life.',
        'We take immense pride in our unique creations, knowing that every design is exclusive and impossible to find anywhere else. Our artisans pour their hearts into every detail, ensuring that each piece is a masterpiece, reflecting the beauty and harmony of the natural world.',
        'When you explore our collection, you’ll discover furniture that tells a story, capturing the essence of its inspiration. From the graceful curves of a dolphin’s leap to the furniture inspired by space, our designs are a celebration of nature’s splendor, brought to life through exceptional craftsmanship.',
        'We believe in offering more than just furniture; we offer a journey into a realm of elegance and sophistication, where every item is a testament to our dedication to excellence.',
      ],
    },
    {
      key: 'craftsmanship',
      numeral: 'III',
      title: 'Craftsmanship',
      plate: {
        name: 'Craftsmanship',
        heading: ['Assembled &', 'Refined by Hand'],
        text: 'Every joint, inlay, and patina shaped patiently across hundreds of hours by master artisans.',
        photo: { src: `${IMG}/about/dining.webp`, alt: 'Dining room with a timber table' },
      },
      short: 'Sculpted patiently, assembled and refined by hand.',
      thumb: { src: `${IMG}/scenes/loopback-dining.webp`, alt: 'Dining table and chairs by Marquis Manor', cutout: false },
      image: { src: `${IMG}/studio/craftsmen.webp`, alt: 'Artisans working timber by hand in a workshop' },
      text: [
        'Craftsmanship at Marquis Manor is a manifestation of the noble art and unremitting accuracy. All pieces of furniture are carefully crafted by master artisans who flawlessly combine old knowledge with modern technological skills. Every phase, however, is done with careful consideration, so that the final finishing touches are perfect structure, elegant lines, and eternally classy.',
        'Only the best materials are chosen, the best woods, the best metals, the richest fabric, the custom-made finishes, all of which are used due to their beauty, durability, and permanence. These are sculpted patiently, assembled and refined by hand leading to a perfect joinery, opulent upholstery and hand-worked detail which radiates silent luxury.',
        'Luxury is in accuracy and moderation. We do not believe in wastefulness or volume production, we strive for excellence in details. Each curve is carefully designed, each texture premeditated and each finish finished to the utmost degree. Craftsmanship is not merely a talent at Marquis Manor but a trademark of class, eternity and high standards of living.',
      ],
    },
  ],
};
