export type ProjectCategory =
  | 'Brand Content'
  | 'Events'
  | 'Products'
  | 'Corporate'
  | 'Founder Content'
  | 'Fitness'
  | 'Performance';

export interface Project {
  id: string;
  slug: string;
  title: string;
  categories: ProjectCategory[];
  role: string;
  year: string;
  client?: string;
  location?: string;
  deliverables?: string[];
  shortDescription: string;
  description?: string;
  heroImage: string;
  galleryImages: { url: string; layout: 'full' | 'half' | 'third' }[];
  featured?: boolean;
}

export const categories: ProjectCategory[] = [
  'Brand Content',
  'Events',
  'Products',
  'Corporate',
  'Founder Content',
  'Fitness',
  'Performance',
];

// High-quality placeholder images that fit the cinematic/editorial vibe
const MOCK_IMAGES = {
  food: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop',
  fitness: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
  event: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
  product: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop',
  music: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop',
  perfume: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop',
  corporate: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1932&auto=format&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop'
};

export const projects: Project[] = [
  {
    id: '1',
    slug: 'chef-gauri',
    title: 'Chef Gauri',
    categories: ['Founder Content', 'Brand Content'],
    role: 'Cinematographer',
    year: '2023',
    client: 'Chef Gauri',
    location: 'Delhi NCR',
    deliverables: ['Brand Film', 'Social Shorts', 'Photography'],
    shortDescription: 'Podcast and Founder Content focused on culinary storytelling.',
    description: 'A dedicated founder-led content series highlighting the precision, passion, and behind-the-scenes reality of a professional kitchen.',
    heroImage: MOCK_IMAGES.food,
    featured: true,
    galleryImages: [
      { url: MOCK_IMAGES.food, layout: 'full' },
      { url: MOCK_IMAGES.food, layout: 'half' },
      { url: MOCK_IMAGES.food, layout: 'half' }
    ]
  },
  {
    id: '2',
    slug: 'hyrox-training',
    title: 'HYROX Training',
    categories: ['Fitness', 'Performance'],
    role: 'Videographer',
    year: '2023',
    client: 'Calisthenics Studio',
    location: 'Delhi NCR',
    deliverables: ['Action Promo', 'Training Documentation'],
    shortDescription: 'High-intensity fitness action coverage.',
    description: 'Documenting the raw intensity and endurance of athletes preparing for the HYROX competition.',
    heroImage: MOCK_IMAGES.fitness,
    featured: true,
    galleryImages: [
      { url: MOCK_IMAGES.fitness, layout: 'full' },
    ]
  },
  {
    id: '3',
    slug: 'du-startup-summit',
    title: 'DU Startup Summit',
    categories: ['Events', 'Corporate'],
    role: 'Lead Photographer & Videographer',
    year: '2023',
    client: 'Delhi University',
    location: 'New Delhi',
    deliverables: ['Event Highlights', 'Speaker Photography', 'Interviews'],
    shortDescription: 'Leadership and event coverage for major institutional summit.',
    description: 'Comprehensive coverage of the university startup ecosystem, capturing keynotes, networking, and the energy of emerging founders.',
    heroImage: MOCK_IMAGES.event,
    featured: true,
    galleryImages: [
      { url: MOCK_IMAGES.corporate, layout: 'full' }
    ]
  },
  {
    id: '4',
    slug: 'prustler',
    title: 'Prustler',
    categories: ['Products', 'Founder Content'],
    role: 'Cinematographer',
    year: '2024',
    client: 'Prustler',
    deliverables: ['Product Promo', 'Founder Interview'],
    shortDescription: 'Product focus and founder-led content.',
    description: 'A visual exploration of a new product launch mixed with authentic storytelling from the founders.',
    heroImage: MOCK_IMAGES.product,
    featured: true,
    galleryImages: []
  },
  {
    id: '5',
    slug: 'live-stories',
    title: 'Live Stories',
    categories: ['Performance', 'Events', 'Brand Content'],
    role: 'Photographer',
    year: '2023',
    shortDescription: 'Music, Fashion, and Performance coverage.',
    description: 'Capturing the transient, vibrant moments of live performances across music and fashion scenes.',
    heroImage: MOCK_IMAGES.music,
    featured: true,
    galleryImages: []
  },
  {
    id: '6',
    slug: 'nova-perfumes',
    title: 'Nova Perfumes',
    categories: ['Products', 'Brand Content'],
    role: 'Cinematographer',
    year: '2023',
    client: 'Nova',
    shortDescription: 'High-end product visual storytelling.',
    description: 'Crafting the visual identity for a premium fragrance line through elegant motion and lighting.',
    heroImage: MOCK_IMAGES.perfume,
    featured: true,
    galleryImages: []
  },
  {
    id: '7',
    slug: 'tnp',
    title: 'TNP',
    categories: ['Corporate', 'Brand Content'],
    role: 'Cinematographer',
    year: '2023',
    client: 'TNP',
    shortDescription: 'Corporate branding and visual documentation.',
    heroImage: MOCK_IMAGES.corporate,
    featured: true,
    galleryImages: []
  },
  {
    id: '8',
    slug: 'viral-pitch',
    title: 'Viral Pitch',
    categories: ['Events', 'Brand Content'],
    role: 'Videographer',
    year: '2023',
    shortDescription: 'Event and influencer content.',
    heroImage: MOCK_IMAGES.event,
    galleryImages: []
  },
  {
    id: '9',
    slug: 'amity-university',
    title: 'Amity University',
    categories: ['Events'],
    role: 'Lead Media',
    year: '2022',
    shortDescription: 'Institutional event coverage and cultural documentation.',
    heroImage: MOCK_IMAGES.event,
    galleryImages: []
  },
  {
    id: '10',
    slug: 'shikha-dhawan-ecafe',
    title: 'Shikha Dhawan E-Cafe',
    categories: ['Brand Content', 'Founder Content'],
    role: 'Lead Photographer and Videographer',
    year: '2023',
    shortDescription: 'Brand building and lifestyle content.',
    heroImage: MOCK_IMAGES.food,
    galleryImages: []
  },
  {
    id: '11',
    slug: 'dell-campus-shoot',
    title: 'Dell Campus Shoot',
    categories: ['Corporate', 'Events'],
    role: 'Photographer',
    year: '2023',
    shortDescription: 'Corporate campus event and tech showcase.',
    heroImage: MOCK_IMAGES.corporate,
    galleryImages: []
  },
  {
    id: '12',
    slug: 'delhi-fashion-shows',
    title: 'Delhi Fashion Shows',
    categories: ['Performance', 'Events'],
    role: 'Photographer',
    year: '2024',
    shortDescription: 'Runway photography and backstage videography.',
    heroImage: MOCK_IMAGES.fashion,
    galleryImages: []
  },
  {
    id: '13',
    slug: 'rotaract-district-3011',
    title: 'Rotaract District 3011',
    categories: ['Events'],
    role: 'Photographer',
    year: '2022',
    shortDescription: 'Installation ceremony and event documentation.',
    heroImage: MOCK_IMAGES.event,
    galleryImages: []
  },
  {
    id: '14',
    slug: 'avyukt-band',
    title: 'Avyukt Band',
    categories: ['Performance'],
    role: 'Cinematographer',
    year: '2023',
    shortDescription: 'Live band performance coverage.',
    heroImage: MOCK_IMAGES.music,
    galleryImages: []
  },
  {
    id: '15',
    slug: 'akash-chauhan-live',
    title: 'Akash Chauhan Live Show',
    categories: ['Performance', 'Events'],
    role: 'Photographer',
    year: '2024',
    shortDescription: 'Live comedy and performance photography.',
    heroImage: MOCK_IMAGES.music,
    galleryImages: []
  },
  {
    id: '16',
    slug: 'amity-team-france',
    title: 'Amity Team France Event',
    categories: ['Events', 'Corporate'],
    role: 'Lead Photographer and Videographer',
    year: '2023',
    shortDescription: 'Institutional collaboration and event coverage.',
    heroImage: MOCK_IMAGES.event,
    galleryImages: []
  },
  {
    id: '17',
    slug: 'automobile-workshop',
    title: 'Automobile Workshop',
    categories: ['Brand Content', 'Products'],
    role: 'Content Expert',
    year: '2023',
    shortDescription: 'Visual documentation of automotive restoration.',
    heroImage: MOCK_IMAGES.product,
    galleryImages: []
  }
];
