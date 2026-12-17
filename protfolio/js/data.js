/**
 * ============================================================================
 * AKSHAY / ZERO — CENTRAL PORTFOLIO CONFIGURATION
 * Edit images, videos, and social links here to customize your portfolio.
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  config: {
    name: 'AKSHAY',
    brandName: 'ZERO',
    /**
     * HERO PORTRAIT REPLACEMENT:
     * Drop your portrait into assets/images/my-portrait.jpg
     * and update this path to 'assets/images/my-portrait.jpg'.
     */
    heroPortraitUrl: 'assets/images/hero-portrait.jpg',
    contactLinks: [
      {
        label: 'Instagram',
        handle: '@your_zero_handle',
        href: 'https://instagram.com/your_zero_handle',
        icon: 'instagram',
      },
      {
        label: 'YouTube',
        handle: '@your_zero_channel',
        href: 'https://youtube.com/@your_zero_channel',
        icon: 'youtube',
      },
      {
        label: 'Email',
        handle: 'hello@zero-edits.example.com',
        href: 'mailto:hello@zero-edits.example.com',
        icon: 'mail',
      },
      {
        label: 'WhatsApp',
        handle: '+91 00000 00000 (Placeholder)',
        href: 'https://wa.me/910000000000',
        icon: 'message-circle',
      },
    ],
  },

  passions: [
    { icon: 'film', text: 'Passion for cinematic video editing' },
    { icon: 'clapperboard', text: 'Interest in visual storytelling' },
    { icon: 'palette', text: 'Creative poster and graphic design' },
    { icon: 'cpu', text: 'AI-assisted visual creation' },
    { icon: 'gamepad-2', text: 'Gaming content creation' },
    { icon: 'share-2', text: 'Social media content' },
    { icon: 'trending-up', text: 'Interest in entrepreneurship and digital businesses' },
    { icon: 'compass', text: 'Love for solo travel and exploring new places' },
  ],

  skills: [
    {
      number: '01',
      icon: 'film',
      title: 'VIDEO EDITING',
      subtitle: 'Narrative pacing, rhythm-driven cuts, motion design, and atmospheric color.',
      items: [
        'Adobe Premiere Pro',
        'Adobe After Effects',
        'Cinematic Editing',
        'Reels & Shorts Editing',
        'Motion Graphics',
        'Slow Motion & Transitions',
        'Color Grading',
      ],
    },
    {
      number: '02',
      icon: 'layers',
      title: 'GRAPHIC DESIGN',
      subtitle: 'High-contrast visual composition, bold typography, and creator identity systems.',
      items: [
        'Poster Design',
        'Thumbnail Design',
        'Logo Design',
        'Typography',
        'Social Media Creatives',
        'Photo Manipulation',
      ],
    },
    {
      number: '03',
      icon: 'cpu',
      title: 'CREATIVE TECHNOLOGY',
      subtitle: 'Blending generative visual tools with hands-on post-production craft.',
      items: [
        'AI Image Creation',
        'AI Video Concepts',
        'Creative Visual Experiments',
        'Digital Content Creation',
      ],
    },
  ],

  categories: [
    'ALL',
    'CINEMATIC EDITS',
    'FOOTBALL EDITS',
    'CRISTIANO RONALDO PROJECTS',
    'GAMING VIDEOS',
    'POSTER & THUMBNAIL DESIGN',
    'LOGO & BRAND DESIGN',
    'AI VISUAL CREATIONS',
    'SOCIAL MEDIA REELS',
  ],

  projects: [
    {
      id: 'cristiano-ronaldo-story',
      title: 'Cristiano Ronaldo — Legacy In Motion.',
      category: 'CRISTIANO RONALDO PROJECTS',
      shortDescription:
        'A tribute cut built on dramatic sound design, speed-ramps, and intense crimson stadium grading.',
      fullDescription:
        'Cristiano Ronaldo cinematic storytelling project blending iconic career moments with custom sound swells, tight beat-synced cuts, speed-ramping, and atmospheric dark-red color grading designed to evoke pure stadium tension.',
      imageUrl: '', // Replace with 'assets/images/project-ronaldo.jpg'
      videoUrl: '', // Optional: 'assets/videos/ronaldo-edit.mp4'
      artworkVariant: 'ronaldo',
      featured: true,
      tools: ['Premiere Pro', 'After Effects', 'Color Grading', 'Sound Design'],
      aspectLabel: '2.39:1 ANAMORPHIC',
    },
    {
      id: 'emotional-football-edits',
      title: 'Echoes Of The Pitch.',
      category: 'FOOTBALL EDITS',
      shortDescription:
        'Emotional football montage driven by orchestral buildup, optical flow slow motion, and film grain.',
      fullDescription:
        'An atmospheric football edit exploring triumph, pressure, and resilience. Crafted with fluid twixtor-style slow motion, subtle camera shake, and a moody teal-charcoal and crimson LUT.',
      imageUrl: 'assets/images/project-football.jpg',
      videoUrl: '',
      artworkVariant: 'football',
      featured: true,
      tools: ['Premiere Pro', 'Slow Motion', 'Film Grain', 'Audio Mixing'],
      aspectLabel: '16:9 CINEMA',
    },
    {
      id: 'spiderman-cinematic-composite',
      title: 'Spider-Man: Midnight Protocol.',
      category: 'CINEMATIC EDITS',
      shortDescription:
        'Spider-Man inspired dark VFX composition with atmospheric rain, rim light, and depth parallax.',
      fullDescription:
        'Spider-Man inspired cinematic visual composition pairing multi-layer masking, volumetric crimson rim lighting, 3D camera projection in After Effects, and dramatic city rain textures.',
      imageUrl: '', // Replace with 'assets/images/project-spiderman.jpg'
      videoUrl: '',
      artworkVariant: 'spiderman',
      featured: true,
      tools: ['After Effects', 'Photo Manipulation', '3D Camera', 'VFX Compositing'],
      aspectLabel: '16:9 VFX FRAME',
    },
    {
      id: 'free-fire-gaming-pack',
      title: 'Free Fire — Strike Velocity.',
      category: 'GAMING VIDEOS',
      shortDescription:
        'High-CTR Free Fire gaming thumbnails and fast-paced montage sequences with punchy impact transitions.',
      fullDescription:
        'Free Fire gaming thumbnails and action montage showcase engineered for instant viewer attention—combining rim-lit character cutouts, ember particles, and kinetic velocity-synced transitions.',
      imageUrl: 'assets/images/project-gaming.jpg',
      videoUrl: '',
      artworkVariant: 'gaming',
      featured: true,
      tools: ['Thumbnail Design', 'Premiere Pro', 'Motion Graphics', 'SFX'],
      aspectLabel: '16:9 GAMING',
    },
    {
      id: 'zero-brand-identity',
      title: 'ZERO — Gaming & Creator Identity.',
      category: 'LOGO & BRAND DESIGN',
      shortDescription:
        'Minimal dark-chrome monogram system, custom typography, and signature crimson brand language.',
      fullDescription:
        'The complete ZERO personal and gaming brand identity: sharp geometric emblem design, dark obsidian visual system, channel banners, and cohesive creator branding built to scale.',
      imageUrl: '', // Replace with 'assets/images/project-zero-brand.jpg'
      videoUrl: '',
      artworkVariant: 'zero-brand',
      featured: true,
      tools: ['Logo Design', 'Typography', 'Brand System', 'Art Direction'],
      aspectLabel: 'BRAND SYSTEM',
    },
    {
      id: 'social-poster-series',
      title: 'Editorial Poster & Social Suite.',
      category: 'POSTER & THUMBNAIL DESIGN',
      shortDescription:
        'Bold dark-mode posters, high-contrast typography layouts, and social media visual campaigns.',
      fullDescription:
        'A curated collection of social media graphic designs, concept movie posters, and viral thumbnail systems crafted with disciplined grid geometry and bold typographic hierarchy.',
      imageUrl: '', // Replace with 'assets/images/project-poster.jpg'
      videoUrl: '',
      artworkVariant: 'poster',
      featured: true,
      tools: ['Poster Design', 'Typography', 'Social Media Creatives', 'Color Theory'],
      aspectLabel: 'POSTER SERIES',
    },
    {
      id: 'ai-cinematic-scenes',
      title: 'Monolith — AI Cinema Concepts.',
      category: 'AI VISUAL CREATIONS',
      shortDescription:
        'AI-generated cinematic worlds refined through color grading, atmospheric lighting, and motion.',
      fullDescription:
        'AI-generated cinematic scenes exploring monumental scale, brutalist architecture, and lone-traveler storytelling—directed via iterative prompt art direction and post-processed for film realism.',
      imageUrl: 'assets/images/project-ai-cinema.jpg',
      videoUrl: '',
      artworkVariant: 'ai-cinema',
      featured: true,
      tools: ['AI Image Creation', 'AI Video Concepts', 'Color Grading', 'Art Direction'],
      aspectLabel: 'AI CONCEPT 4K',
    },
    {
      id: 'vertical-reels-engine',
      title: 'Kinetic Vertical Reels.',
      category: 'SOCIAL MEDIA REELS',
      shortDescription:
        'Hook-first 9:16 vertical edits built with kinetic typography, whip-pans, and beat-locked pacing.',
      fullDescription:
        'High-retention vertical Reels & Shorts engineered for modern feeds—combining snappy opening hooks, smooth motion-blurred whip transitions, and crisp custom captions.',
      imageUrl: '', // Replace with 'assets/images/project-reels.jpg'
      videoUrl: '',
      artworkVariant: 'reels',
      featured: false,
      tools: ['Reels & Shorts', 'After Effects', 'Kinetic Type', 'Sound Sync'],
      aspectLabel: '9:16 VERTICAL',
    },
  ],

  journey: [
    {
      phase: '01',
      title: 'Discovering My Interest in Editing',
      description:
        'Noticing how cuts, pacing, and music completely transform the emotion of a single scene.',
    },
    {
      phase: '02',
      title: 'Starting to Explore Creative Software',
      description:
        'Diving into timelines, layers, keyframes, and visual composition for the first time.',
    },
    {
      phase: '03',
      title: 'Learning Premiere Pro and After Effects',
      description:
        'Sharpening storytelling rhythm, speed-ramps, masking, motion graphics, and color grading.',
    },
    {
      phase: '04',
      title: 'Experimenting with Graphic Design & AI Tools',
      description:
        'Combining posters, thumbnails, typography, and AI-powered visual concepts into one workflow.',
    },
    {
      phase: '05',
      title: 'Creating Gaming & Social Media Content',
      description:
        'Producing high-energy Free Fire edits, football tributes, and short-form vertical reels.',
    },
    {
      phase: '06',
      title: 'Developing My Personal Creative Identity',
      description:
        'Shaping ZERO—a focused creative signature built around minimal dark aesthetics and bold craft.',
    },
    {
      phase: '07',
      title: 'Becoming an Independent Professional Editor',
      description:
        'Continuously leveling up every cut and visual concept toward full creative independence.',
    },
  ],

  beyond: [
    {
      tag: 'VENTURE',
      icon: 'rocket',
      title: 'Entrepreneurship',
      description:
        'Building self-driven creative ventures and turning digital skills into scalable value.',
    },
    {
      tag: 'COMMERCE',
      icon: 'shopping-bag',
      title: 'Digital Business & Dropshipping',
      description:
        'Exploring modern e-commerce, product storytelling, and high-converting digital storefronts.',
    },
    {
      tag: 'MARKETS',
      icon: 'candlestick-chart',
      title: 'Trading as a Future Learning Interest',
      description:
        'Developing discipline, risk mindset, and analytical thinking around financial markets.',
    },
    {
      tag: 'EXPLORATION',
      icon: 'compass',
      title: 'Solo Travelling',
      description:
        'Hitting the road alone with a camera to capture raw landscapes and real perspective.',
    },
    {
      tag: 'CULTURE',
      icon: 'globe',
      title: 'Exploring New Cultures & Places',
      description:
        'Finding fresh visual inspiration through diverse cities, architecture, and human stories.',
    },
    {
      tag: 'VISION',
      icon: 'briefcase',
      title: 'Building My Own Independent Brand',
      description:
        'Growing ZERO into a recognized creative studio and personal brand without limits.',
    },
  ],
};

