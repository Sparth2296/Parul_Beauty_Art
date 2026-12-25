// ============================================================
//  THE PARUL BEAUTY ART — CENTRAL CONTENT FILE
//  All website content is managed here. Edit values freely.
// ============================================================

const U = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const imageAssets = {
  logo: '/logo/logo.svg',
  heroMain: U('photo-1487412720507-e7ab37603c6f', 1800),
  heroSecondary: U('photo-1596462502278-27bfdc403348', 900),
  aboutStudio: U('photo-1560066984-138dadb4c035', 1100),
  aboutArtist: U('photo-1522338242992-e1a54906a8da', 1100),
  aboutDetail: U('photo-1596704017254-9b121068fb31', 900),
  ctaBg: U('photo-1512496015851-a90fb38ba796', 1800),
  portrait1: U('photo-1438761681033-6461ffad8d80', 700),
  portrait2: U('photo-1531746020798-e6953c6e8e04', 700),
  portrait3: U('photo-1508214751196-bcfd4ca60f91', 700),
  portrait4: U('photo-1529626455594-4ff0802cfb7e', 700),
  portrait5: U('photo-1517841905240-472988babdf9', 700),
  portrait6: U('photo-1534528741775-53994a69daeb', 700),
};

export const videoAssets = {
  heroVideo:
    'https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_25fps.mp4',
};

export const brandData = {
  name: 'The Parul Beauty Art',
  shortName: 'Parul Beauty Art',
  tagline: 'Where Beauty Meets Artistry',
  description:
    'A luxury beauty studio crafting timeless bridal, party and editorial looks with professional artistry and personalised care.',
  founded: '2024',
};

export const navigationData = {
  links: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Certificates', path: '/certificates' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Contact', path: '/contact' },
  ],
  cta: { label: 'Book Appointment', path: '/book-appointment' },
};

export const socialLinksData = {
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  whatsapp: 'https://wa.me/918141005714',
  youtube: 'https://youtube.com/',
};

// ------------------------------------------------------------
export const homeData = {
  hero: {
    eyebrow: 'Luxury Beauty Studio',
    titleLines: ['THE PARUL', 'BEAUTY ART'],
    heading: 'Where Beauty Meets Artistry.',
    description:
      'From timeless bridal elegance to modern editorial glamour — every look at The Parul Beauty Art is crafted by hand, with passion and precision.',
    primaryCta: { label: 'Book Your Appointment', path: '/book-appointment' },
    secondaryCta: { label: 'Discover Our Services', path: '/services' },
    scrollLabel: 'Scroll to explore',
  },
  aboutIntro: {
    eyebrow: 'Welcome to our studio',
    heading: 'Beauty, elevated to an art form',
    paragraphs: [
      'Step into a space designed for transformation. At The Parul Beauty Art, makeup is not just applied — it is composed, like a painting, tailored to your features, your story, and the occasion that matters most.',
      'Every service begins with a consultation and ends with confidence. We believe the best beauty work is the kind no one can quite put their finger on — they simply see you, glowing.',
    ],
    image: imageAssets.aboutStudio,
    imageAlt: 'Elegant beauty studio interior',
    stats: [
      { value: 500, suffix: '+', label: 'Looks Created' },
      { value: 5, suffix: '', label: 'Years of Artistry' },
      { value: 98, suffix: '%', label: 'Happy Clients' },
      { value: 16, suffix: '', label: 'Beauty Services' },
    ],
    cta: { label: 'Our Story', path: '/about' },
  },
  featuredServices: {
    eyebrow: 'Our Expertise',
    heading: 'Signature Services',
    subheading:
      'A curated menu of beauty experiences — each performed with artistry, premium products and meticulous detail.',
    viewAll: { label: 'View All Services', path: '/services' },
    items: [
      {
        icon: 'Sparkles',
        title: 'Bridal Makeup',
        description:
          'Timeless, camera-ready bridal artistry crafted to last from the first look to the last dance.',
        image: U('photo-1519741497674-611481863552', 800),
        path: '/services',
      },
      {
        icon: 'Scissors',
        title: 'Hair Styling',
        description:
          'Elegant updos, soft waves and modern styles designed to complement your face and your moment.',
        image: U('photo-1560066984-138dadb4c035', 800),
        path: '/services',
      },
      {
        icon: 'Palette',
        title: 'HD Makeup',
        description:
          'Flawless high-definition finishes that look luminous in person and unforgettable in photographs.',
        image: U('photo-1487412947147-5cebf100ffc2', 800),
        path: '/services',
      },
      {
        icon: 'Flower2',
        title: 'Facial & Skincare',
        description:
          'Rejuvenating facials and tailored skincare rituals that reveal your most radiant skin.',
        image: U('photo-1570172619644-dfd03ed5d881', 800),
        path: '/services',
      },
    ],
  },
  whyChooseUs: {
    eyebrow: 'The Parul Difference',
    heading: 'Why Clients Choose Us',
    items: [
      {
        icon: 'Award',
        title: 'Professional Artistry',
        description:
          'Trained, certified artists who treat every face as a canvas and every look as a masterpiece.',
      },
      {
        icon: 'Heart',
        title: 'Personalised Experience',
        description:
          'A private consultation before every appointment — your preferences, your vision, honoured.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Hygiene First',
        description:
          'Premium, sanitised products and meticulous hygiene protocols for complete peace of mind.',
      },
      {
        icon: 'Clock',
        title: 'On-Time & Relaxed',
        description:
          'Unhurried appointments in a calm, elegant studio — because you deserve to feel pampered.',
      },
    ],
  },
  transformations: {
    eyebrow: 'Our Portfolio',
    heading: 'Makeup Transformations',
    subheading:
      'A glimpse of the artistry behind every glow — bridal, editorial and everything in between.',
    items: [
      { image: U('photo-1487412947147-5cebf100ffc2', 700), alt: 'Soft glam makeup transformation', label: 'Soft Glam' },
      { image: U('photo-1596462502278-27bfdc403348', 700), alt: 'Bold editorial makeup look', label: 'Editorial' },
      { image: U('photo-1522338242992-e1a54906a8da', 700), alt: 'Bridal makeup application', label: 'Bridal' },
      { image: U('photo-1522335789203-aabd1fc54bc9', 700), alt: 'Professional makeup tools', label: 'Pro Artistry' },
      { image: U('photo-1596704017254-9b121068fb31', 700), alt: 'Makeup brushes flat lay', label: 'The Details' },
      { image: U('photo-1512496015851-a90fb38ba796', 700), alt: 'Luxury beauty products', label: 'Premium Products' },
    ],
    viewAll: { label: 'Explore Gallery', path: '/gallery' },
  },
  artist: {
    eyebrow: 'Meet Your Artist',
    heading: 'The Hands Behind the Art',
    quote:
      '"Makeup is my language — every brushstroke is a sentence, every look a story I get to tell on someone\u2019s most important days."',
    description:
      'With years of dedication to the craft, our lead artist blends technical precision with an artist\u2019s eye — creating looks that enhance, never mask.',
    name: 'Parul — Founder & Lead Artist',
    image: imageAssets.aboutArtist,
    imageAlt: 'Beauty artist at work',
    cta: { label: 'Our Story', path: '/about' },
  },
  testimonials: {
    eyebrow: 'Kind Words',
    heading: 'What Our Clients Say',
    viewAll: { label: 'All Testimonials', path: '/testimonials' },
  },
  gallery: {
    eyebrow: 'Moments',
    heading: 'Instagram Highlights',
    handle: '@theparulbeautyart',
  },
  cta: {
    heading: 'Your Moment Awaits',
    subheading:
      'Book your appointment today and let our artists craft a look as unique as you are.',
    primaryCta: { label: 'Book Appointment', path: '/book-appointment' },
    secondaryCta: { label: 'Contact Us', path: '/contact' },
    background: imageAssets.ctaBg,
  },
  // Bento grid composition — hero images fly into these cells on scroll
  bento: {
    bridal: {
      image: U('photo-1519741497674-611481863552', 1400),
      tag: 'Bridal Artistry',
      title: 'Bridal Makeup',
      desc: 'Timeless, camera-ready bridal looks crafted to last your entire celebration.',
      cta: { label: 'Book Bridal', path: '/book-appointment' },
    },
    artist: {
      image: imageAssets.aboutArtist,
      tag: 'Your Artist',
      title: 'Parul',
      desc: 'Founder & Lead Artist — blending precision with passion.',
      link: { label: 'Our Story', path: '/about' },
    },
    brand: {
      title: brandData.name,
      tagline: brandData.tagline,
      text: 'A luxury beauty studio where every look is composed like a painting — personal, precise and unforgettable.',
      est: `Est. ${brandData.founded}`,
    },
    services: {
      title: 'Our Services',
      text: 'Sixteen beauty experiences under one roof.',
      items: ['Bridal & Party Makeup', 'Hair Styling & Treatments', 'Skin, Facial & Cleanup', 'Nails & Nail Art'],
      link: { label: 'Explore All', path: '/services' },
    },
    transform: {
      image: U('photo-1596462502278-27bfdc403348', 1000),
      tag: 'Portfolio',
      title: 'Transformations',
      desc: 'Before & after stories from our studio.',
      link: { label: 'View Gallery', path: '/gallery' },
    },
    studio: {
      title: 'The Studio Experience',
      text: 'A calm, premium sanctuary designed for transformation — private consultations, luxury products and meticulous hygiene.',
      points: ['Private Consultations', 'Premium Products', 'Meticulous Hygiene'],
    },
    booking: {
      image: U('photo-1570172619644-dfd03ed5d881', 1000),
      tag: 'Reservations',
      title: 'Book Your Appointment',
      desc: 'Your moment awaits — reserve your slot today.',
      cta: { label: 'Book Now', path: '/book-appointment' },
    },
  },
  // Hero flying images — initial positions handled in CinematicStage
  heroFlyers: [
    { key: 'artist', image: imageAssets.aboutArtist, alt: 'Beauty artist at work' },
    { key: 'transform', image: U('photo-1596462502278-27bfdc403348', 800), alt: 'Makeup palette' },
    { key: 'booking', image: U('photo-1570172619644-dfd03ed5d881', 800), alt: 'Facial treatment' },
  ],
};

// ------------------------------------------------------------
export const aboutData = {
  hero: {
    eyebrow: 'Our Story',
    heading: 'The Parul Beauty Art',
    subheading:
      'A studio born from a simple belief — that beauty is not something you have, but something an artist helps you discover.',
  },
  story: {
    eyebrow: 'Brand Story',
    heading: 'Where Passion Became Profession',
    paragraphs: [
      'What began as a childhood fascination with colours, textures and the quiet ritual of transformation has grown into The Parul Beauty Art — a studio dedicated to the belief that every person deserves to feel like art.',
      'We started with a single chair and an unshakeable standard: no compromise on quality, hygiene or heart. Today, that standard guides every appointment, every product we choose, and every look we create.',
      'Our studio is more than a salon — it is a sanctuary. A place where you arrive as a client and leave feeling like the main character of your own story.',
    ],
    image: imageAssets.aboutStudio,
    imageAlt: 'The Parul Beauty Art studio',
  },
  artist: {
    eyebrow: 'The Artist',
    heading: 'Parul — Founder & Lead Artist',
    bio: [
      'Parul\u2019s journey in beauty began long before her first professional appointment. What started as a passion for experimenting with colours and textures evolved into years of dedicated training in makeup artistry, skincare and salon excellence.',
      'Her philosophy is simple: enhance, never mask. Every face tells a story, and her job is to make sure that story shines — softly for the everyday, boldly for the extraordinary.',
      'Known for her calm demeanour, meticulous attention to detail and genuine warmth, Parul has built a studio where clients feel not just transformed, but truly cared for.',
    ],
    image: imageAssets.aboutArtist,
    imageAlt: 'Parul, founder of The Parul Beauty Art',
    highlights: [
      { icon: 'GraduationCap', label: 'Professional Makeup Training' },
      { icon: 'Palette', label: 'Bridal & Editorial Specialisation' },
      { icon: 'Heart', label: 'Client-Centred Approach' },
      { icon: 'Sparkles', label: 'Premium Product Knowledge' },
    ],
  },
  philosophy: {
    eyebrow: 'Our Philosophy',
    heading: 'Beauty With Intention',
    items: [
      {
        icon: 'Eye',
        title: 'Enhance, Never Mask',
        description:
          'We believe the best makeup work highlights your natural features — it should feel like the best version of you, not a costume.',
      },
      {
        icon: 'Leaf',
        title: 'Skin-First Thinking',
        description:
          'Great makeup begins with great skin. Our skincare-first approach ensures every look is healthy, glowing and long-lasting.',
      },
      {
        icon: 'Gem',
        title: 'Art Over Routine',
        description:
          'No two faces are the same. Every look we create is custom-designed after consultation — never copy-pasted.',
      },
    ],
  },
  mission: {
    eyebrow: 'Mission & Vision',
    mission: {
      title: 'Our Mission',
      text: 'To help every client feel seen, confident and celebrated — through artistry that honours their individuality and occasions that matter most.',
    },
    vision: {
      title: 'Our Vision',
      text: 'To be the studio people recommend by name — a trusted home of beauty artistry where excellence, warmth and creativity live together.',
    },
  },
  whyUs: {
    eyebrow: 'The Studio Experience',
    heading: 'What to Expect With Us',
    items: [
      {
        icon: 'MessageCircle',
        title: 'Consultation First',
        description: 'We begin every appointment by understanding your vision, skin and preferences.',
      },
      {
        icon: 'Droplets',
        title: 'Skin Preparation',
        description: 'A proper skincare base ensures your look lasts beautifully all day or all night.',
      },
      {
        icon: 'Brush',
        title: 'Artistic Application',
        description: 'Layered, considered application — every step intentional, every detail refined.',
      },
      {
        icon: 'CheckCircle2',
        title: 'Final Reveal',
        description: 'A finishing touch and a mirror moment you will remember.',
      },
    ],
  },
  stats: [
    { value: 500, suffix: '+', label: 'Happy Clients' },
    { value: 5, suffix: '+', label: 'Years of Artistry' },
    { value: 16, suffix: '', label: 'Beauty Services' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
  ],
  galleryImages: [
    { image: U('photo-1512496015851-a90fb38ba796', 700), alt: 'Beauty products arrangement' },
    { image: U('photo-1596704017254-9b121068fb31', 700), alt: 'Professional makeup brushes' },
    { image: U('photo-1526947425960-945c6e72858f', 700), alt: 'Luxury cosmetics flat lay' },
    { image: U('photo-1522335789203-aabd1fc54bc9', 700), alt: 'Makeup application detail' },
  ],
  cta: {
    heading: 'Experience the Artistry',
    subheading: 'Book a consultation and discover what a truly personal beauty experience feels like.',
    primaryCta: { label: 'Book Appointment', path: '/book-appointment' },
  },
};

// ------------------------------------------------------------
export const servicesData = {
  eyebrow: 'What We Offer',
  heading: 'Our Services',
  subheading:
    'Comprehensive beauty services for every occasion — from your biggest day to your everyday glow.',
  categories: [
    'All',
    'Makeup',
    'Hair',
    'Skin & Facial',
    'Nails',
    'Bridal & Occasion',
  ],
  services: [
    {
      name: 'Bridal Makeup',
      category: 'Bridal & Occasion',
      description:
        'Complete bridal makeup artistry — timeless, camera-ready and crafted to last through every tear of joy and dance floor moment.',
      image: U('photo-1519741497674-611481863552', 800),
      price: '₹2,500',
      duration: '90–120 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Party Makeup',
      category: 'Makeup',
      description:
        'Glamorous party-ready looks — from soft glam to bold editorial, designed for your night to remember.',
      image: U('photo-1522335789203-aabd1fc54bc9', 800),
      price: '₹800',
      duration: '45–60 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Engagement Makeup',
      category: 'Bridal & Occasion',
      description:
        'Romantic, radiant engagement looks that photograph beautifully and feel authentically you.',
      image: U('photo-1596462502278-27bfdc403348', 800),
      price: '₹1,200',
      duration: '60 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'HD Makeup',
      category: 'Makeup',
      description:
        'High-definition makeup with a luminous, flawless finish — perfect for cameras and close-ups.',
      image: U('photo-1487412947147-5cebf100ffc2', 800),
      price: '₹1,500',
      duration: '60–75 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Professional Makeup',
      category: 'Makeup',
      description:
        'Polished, professional makeup for shoots, events and corporate occasions.',
      image: U('photo-1522338242992-e1a54906a8da', 800),
      price: '₹1,000',
      duration: '45–60 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Hair Styling',
      category: 'Hair',
      description:
        'Elegant updos, soft waves, sleek buns and modern styles for every occasion.',
      image: U('photo-1560066984-138dadb4c035', 800),
      price: '₹600',
      duration: '45–90 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Hair Treatments',
      category: 'Hair',
      description:
        'Nourishing treatments that repair, hydrate and restore your hair\u2019s natural shine.',
      image: U('photo-1526947425960-945c6e72858f', 800),
      price: '₹800',
      duration: '45 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Facial',
      category: 'Skin & Facial',
      description:
        'Rejuvenating facials tailored to your skin type — deep cleansing, hydration and glow.',
      image: U('photo-1570172619644-dfd03ed5d881', 800),
      price: '₹900',
      duration: '60 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Skin Care',
      category: 'Skin & Facial',
      description:
        'Personalised skincare consultations and treatments for healthy, radiant skin.',
      image: U('photo-1556228453-efd6c1ff04f6', 800),
      price: '₹700',
      duration: '45 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Cleanup',
      category: 'Skin & Facial',
      description:
        'A refreshing cleanup that removes impurities and reveals fresh, glowing skin.',
      image: U('photo-1571781926291-c477ebfd024b', 800),
      price: '₹400',
      duration: '30 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Waxing',
      category: 'Skin & Facial',
      description:
        'Gentle, precise waxing for smooth, long-lasting results on face and body.',
      image: U('photo-1516975080664-ed2fc6a32937', 800),
      price: '₹500',
      duration: '30–45 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Threading',
      category: 'Skin & Facial',
      description:
        'Precise threading for perfectly shaped eyebrows and smooth skin.',
      image: U('photo-1596704017254-9b121068fb31', 800),
      price: '₹200',
      duration: '15–20 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Manicure',
      category: 'Nails',
      description:
        'Classic and spa manicures for clean, well-groomed hands.',
      image: U('photo-1604654894610-df63bc536371', 800),
      price: '₹400',
      duration: '30–45 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Pedicure',
      category: 'Nails',
      description:
        'Relaxing pedicures that leave your feet soft, smooth and sandal-ready.',
      image: U('photo-1519014816548-bf5fe059798b', 800),
      price: '₹500',
      duration: '45 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Nail Art',
      category: 'Nails',
      description:
        'Creative nail art designs — from minimal chic to full creative sets.',
      image: U('photo-1607779097040-26e80aa78e66', 800),
      price: '₹600',
      duration: '60 min',
      isPlaceholderPrice: true,
    },
    {
      name: 'Saree Draping',
      category: 'Bridal & Occasion',
      description:
        'Elegant saree draping for weddings and festive occasions — secure, beautiful and photogenic.',
      image: U('photo-1583939003579-730e3918a45a', 800),
      price: '₹300',
      duration: '30 min',
      isPlaceholderPrice: true,
    },
  ],
  note: 'Prices shown are editable placeholders — contact us for current pricing.',
};

// ------------------------------------------------------------
export const certificatesData = {
  eyebrow: 'Credentials',
  heading: 'Certificates & Achievements',
  subheading:
    'Professional training and milestones that reflect our commitment to excellence.',
  certificates: [
    {
      title: 'Professional Makeup Artistry — Course Completion',
      description: 'Placeholder certificate — replace with your actual certificate image.',
      image: U('photo-1434030216411-0b793f4b4173', 900),
      year: 'Sample Year',
      type: 'Training Certificate',
    },
    {
      title: 'Advanced Bridal Makeup Certification',
      description: 'Placeholder certificate — replace with your actual certificate image.',
      image: U('photo-1450101499163-c8848c66ca85', 900),
      year: 'Sample Year',
      type: 'Professional Certificate',
    },
    {
      title: 'Skincare & Facial Treatment Course',
      description: 'Placeholder certificate — replace with your actual certificate image.',
      image: U('photo-1523240795612-9a054b0db644', 900),
      year: 'Sample Year',
      type: 'Course Completion',
    },
    {
      title: 'Hair Styling & Salon Management',
      description: 'Placeholder certificate — replace with your actual certificate image.',
      image: U('photo-1524178232363-1fb2b075b655', 900),
      year: 'Sample Year',
      type: 'Training Certificate',
    },
  ],
  achievements: [
    { icon: 'Award', title: 'Studio Inauguration', description: 'Opened The Parul Beauty Art studio.' },
    { icon: 'Users', title: '500+ Looks Created', description: 'Makeup looks crafted for clients.' },
    { icon: 'Sparkles', title: 'Expanding Services', description: 'Grew from makeup to full beauty services.' },
  ],
  note: 'Certificates shown are placeholders — please replace with your genuine certificates and achievements.',
};

// ------------------------------------------------------------
export const galleryData = {
  eyebrow: 'Portfolio',
  heading: 'Our Gallery',
  subheading:
    'A curated collection of our finest work — bridal, editorial, beauty treatments and nail art.',
  categories: [
    'All',
    'Bridal Makeup',
    'Party Makeup',
    'Engagement',
    'Hair Styling',
    'Beauty Treatments',
    'Nail Art',
    'Transformations',
  ],
  items: [
    { image: U('photo-1519741497674-611481863552', 800), alt: 'Bride with elegant makeup', category: 'Bridal Makeup' },
    { image: U('photo-1522335789203-aabd1fc54bc9', 800), alt: 'Makeup brushes and artistry tools', category: 'Transformations' },
    { image: U('photo-1596462502278-27bfdc403348', 800), alt: 'Makeup palette with shades', category: 'Party Makeup' },
    { image: U('photo-1560066984-138dadb4c035', 800), alt: 'Woman portrait with styled hair', category: 'Hair Styling' },
    { image: U('photo-1570172619644-dfd03ed5d881', 800), alt: 'Facial treatment in progress', category: 'Beauty Treatments' },
    { image: U('photo-1604654894610-df63bc536371', 800), alt: 'Nail art design', category: 'Nail Art' },
    { image: U('photo-1487412947147-5cebf100ffc2', 800), alt: 'Professional makeup look', category: 'Engagement' },
    { image: U('photo-1522338242992-e1a54906a8da', 800), alt: 'Makeup application close-up', category: 'Party Makeup' },
    { image: U('photo-1596704017254-9b121068fb31', 800), alt: 'Flat lay of makeup brushes', category: 'Transformations' },
    { image: U('photo-1516975080664-ed2fc6a32937', 800), alt: 'Luxury perfume and beauty product', category: 'Beauty Treatments' },
    { image: U('photo-1512496015851-a90fb38ba796', 800), alt: 'Cosmetic products arrangement', category: 'Bridal Makeup' },
    { image: U('photo-1526947425960-945c6e72858f', 800), alt: 'Beauty products flat lay', category: 'Nail Art' },
    { image: U('photo-1438761681033-6461ffad8d80', 800), alt: 'Elegant woman portrait', category: 'Engagement' },
    { image: U('photo-1531746020798-e6953c6e8e04', 800), alt: 'Beauty portrait with soft makeup', category: 'Party Makeup' },
    { image: U('photo-1556228453-efd6c1ff04f6', 800), alt: 'Skincare cream product', category: 'Beauty Treatments' },
    { image: U('photo-1517841905240-472988babdf9', 800), alt: 'Woman smiling portrait', category: 'Transformations' },
    { image: U('photo-1529626455594-4ff0802cfb7e', 800), alt: 'Portrait with styled hair', category: 'Hair Styling' },
    { image: U('photo-1534528741775-53994a69daeb', 800), alt: 'Beauty portrait natural glow', category: 'Engagement' },
    { image: U('photo-1508214751196-bcfd4ca60f91', 800), alt: 'Elegant portrait makeup', category: 'Bridal Makeup' },
    { image: U('photo-1544161515-4ab6ce6db874', 800), alt: 'Spa and wellness treatment', category: 'Beauty Treatments' },
    { image: U('photo-1612817288484-6f916006741a', 800), alt: 'Lipstick beauty product', category: 'Nail Art' },
    { image: U('photo-1571781926291-c477ebfd024b', 800), alt: 'Serum skincare bottle', category: 'Beauty Treatments' },
  ],
};

// ------------------------------------------------------------
export const testimonialsData = {
  eyebrow: 'Testimonials',
  heading: 'Kind Words From Our Clients',
  subheading:
    'Sample testimonials shown for layout — replace with genuine client feedback.',
  testimonials: [
    {
      name: 'Sample Client',
      role: 'Bride',
      rating: 5,
      text: 'Sample testimonial — my bridal makeup lasted from morning to midnight, and I got compliments all night. Truly felt like the best version of myself.',
      image: imageAssets.portrait1,
      isSample: true,
    },
    {
      name: 'Sample Client',
      role: 'Party Guest',
      rating: 5,
      text: 'Sample testimonial — the party makeup was stunning and the studio felt so calm and premium. I have already booked my next appointment.',
      image: imageAssets.portrait2,
      isSample: true,
    },
    {
      name: 'Sample Client',
      role: 'Regular Client',
      rating: 5,
      text: 'Sample testimonial — I come for facials and cleanup every month. The skincare advice alone is worth it. My skin has never looked better.',
      image: imageAssets.portrait3,
      isSample: true,
    },
    {
      name: 'Sample Client',
      role: 'Engagement Client',
      rating: 4,
      text: 'Sample testimonial — the engagement look was exactly what I pictured, soft and romantic. Felt so cared for the whole time.',
      image: imageAssets.portrait4,
      isSample: true,
    },
    {
      name: 'Sample Client',
      role: 'Salon Client',
      rating: 5,
      text: 'Sample testimonial — hair styling and makeup together was seamless. Professional, punctual and the results were magazine-worthy.',
      image: imageAssets.portrait5,
      isSample: true,
    },
    {
      name: 'Sample Client',
      role: 'Nail Art Client',
      rating: 5,
      text: 'Sample testimonial — the nail art design was exactly what I asked for, and it lasted weeks. Such attention to detail.',
      image: imageAssets.portrait6,
      isSample: true,
    },
  ],
};

// ------------------------------------------------------------
export const contactData = {
  eyebrow: 'Get In Touch',
  heading: 'Contact Us',
  subheading:
    'We would love to hear from you — reach out for bookings, inquiries or just to say hello.',
  details: [
    {
      icon: 'Phone',
      label: 'Mobile Number',
      value: '+91 81410 05714',
      href: 'tel:+918141005714',
    },
    {
      icon: 'MessageCircle',
      label: 'WhatsApp',
      value: 'Chat with us on WhatsApp',
      href: socialLinksData.whatsapp,
    },
    {
      icon: 'Mail',
      label: 'Email',
      value: 'hello@theparulbeautyart.com',
      href: 'mailto:hello@theparulbeautyart.com',
      isPlaceholder: true,
    },
    {
      icon: 'MapPin',
      label: 'Studio Address',
      value: 'Your Studio Address, City, State — PIN',
      isPlaceholder: true,
    },
  ],
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: 'By Appointment' },
  ],
  hoursNote: 'Hours are placeholders — please update with your real timings.',
  mapEmbedUrl: 'https://www.google.com/maps?q=India&output=embed',
  mapNote: 'Replace the map URL with your studio\u2019s Google Maps embed link.',
  form: {
    title: 'Send Us a Message',
    subtitle:
      'This form is a frontend demo — it does not send messages yet. For instant response, use WhatsApp.',
    nameLabel: 'Your Name',
    namePlaceholder: 'Enter your name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'How can we help you?',
    submitLabel: 'Send Message',
    whatsappLabel: 'Chat on WhatsApp Instead',
    successMessage:
      'Thank you for reaching out! For fastest response, please message us on WhatsApp.',
  },
  socialTitle: 'Follow Our Journey',
};

// ------------------------------------------------------------
export const appointmentData = {
  eyebrow: 'Reservations',
  heading: 'Book Your Appointment',
  subheading:
    'Reserve your slot in a few simple steps — we will confirm your booking personally.',
  form: {
    nameLabel: 'Full Name',
    namePlaceholder: 'Enter your full name',
    mobileLabel: 'Mobile Number',
    mobilePlaceholder: '10-digit mobile number',
    serviceLabel: 'Select Service',
    servicePlaceholder: 'Choose a service',
    dateLabel: 'Preferred Date',
    timeLabel: 'Preferred Time',
    messageLabel: 'Additional Message (Optional)',
    messagePlaceholder: 'Any preferences or special requests?',
    submitLabel: 'Confirm Booking',
    errors: {
      name: 'Please enter your name',
      mobile: 'Please enter a valid 10-digit mobile number',
      service: 'Please select a service',
      date: 'Please select a preferred date',
      time: 'Please select a preferred time',
    },
  },
  times: ['10:00 AM', '11:30 AM', '12:30 PM', '2:00 PM', '3:30 PM', '5:00 PM', '6:30 PM'],
  confirmation: {
    title: 'Booking Received',
    subtitle:
      'Thank you! Your appointment request has been noted. To confirm instantly, send us your details on WhatsApp.',
    whatsappButton: 'Confirm on WhatsApp',
    anotherButton: 'Book Another Appointment',
  },
  whatsappMessageTemplate:
    'Hello! I would like to book an appointment.\nName: {name}\nMobile: {mobile}\nService: {service}\nDate: {date}\nTime: {time}',
  note: 'Bookings are confirmed via WhatsApp. Set your phone number in socialLinksData.whatsapp.',
};

// ------------------------------------------------------------
export const footerData = {
  about:
    'The Parul Beauty Art — a luxury beauty studio crafting bridal, party and editorial looks with artistry and care.',
  quickLinksTitle: 'Quick Links',
  servicesTitle: 'Services',
  contactTitle: 'Contact',
  copyright: '© {year} The Parul Beauty Art. All rights reserved.',
  credits: 'Crafted with beauty & artistry',
};

export const animationConfig = {
  heroParallaxStrength: 0.3,
  revealDuration: 1,
  staggerDelay: 0.12,
  marqueeSpeed: 30,
};
