import gucPortraitUrl from '../assets/guc-portrait.jpg';

export interface PhotoAsset {
  id: string;
  baseUrl: string;
  localSrc?: string;
  alt: string;
  disciplineLabel: string;
  aspectHint?: 'portrait' | 'landscape' | 'square';
  objectPosition?: 'center' | 'top';
}

export function buildUnsplashSrc(baseUrl: string, width = 900, quality = 80): string {
  return `${baseUrl}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function buildUnsplashSrcSet(baseUrl: string, quality = 80): string {
  return [480, 900, 1400]
    .map((w) => `${buildUnsplashSrc(baseUrl, w, quality)} ${w}w`)
    .join(', ');
}

export const CREATIVE_PHOTOS = {
  painterStudio: {
    id: 'painter-studio',
    baseUrl: 'https://images.unsplash.com/photo-1758522275143-e89af39ec690',
    alt: 'Painter holding a colour palette and working on a canvas in an art studio',
    disciplineLabel: 'Visual Arts',
    aspectHint: 'landscape',
  },
  painterCanvas: {
    id: 'painter-canvas',
    baseUrl: 'https://images.unsplash.com/photo-1758522276786-1f79e10235db',
    alt: 'Close-up of an artist brushwork on a colourful painting canvas',
    disciplineLabel: 'Painting & Illustration',
    aspectHint: 'landscape',
  },
  artistWorkbench: {
    id: 'artist-workbench',
    baseUrl: 'https://images.unsplash.com/photo-1740843184819-a0a0d19ac32f',
    alt: 'Painter workbench arranged with brushes, pigment tubes, palette, and large canvas',
    disciplineLabel: 'Fine Art Studio',
    aspectHint: 'landscape',
  },
  fashionDesigner: {
    id: 'fashion-designer',
    baseUrl: 'https://images.unsplash.com/photo-1753162659603-53b36c0c2403',
    alt: 'Fashion designer stitching fabric at a sewing machine beside garment sketches',
    disciplineLabel: 'Fashion Design',
    aspectHint: 'landscape',
  },
  fashionAtelier: {
    id: 'fashion-atelier',
    baseUrl: 'https://images.unsplash.com/photo-1753164597544-a2736833357e',
    alt: 'Fashion atelier with tailored coats, mannequins, and pattern sketches',
    disciplineLabel: 'Fashion & Styling',
    aspectHint: 'landscape',
  },
  tailoringStudio: {
    id: 'tailoring-studio',
    baseUrl: 'https://images.unsplash.com/photo-1680835099030-9c7532f744f1',
    alt: 'Row of dressmaker forms and tailoring workstations inside a design studio',
    disciplineLabel: 'Apparel & Craft',
    aspectHint: 'landscape',
  },
  photographerCamera: {
    id: 'photographer-camera',
    baseUrl: 'https://images.unsplash.com/photo-1756143060695-772ceb40d001',
    alt: 'Photographer preparing camera bodies, lenses, and memory cards outdoors',
    disciplineLabel: 'Photography',
    aspectHint: 'landscape',
  },
  musicianConcert: {
    id: 'musician-concert',
    baseUrl: 'https://images.unsplash.com/photo-1522863602463-afebb8886ab2',
    alt: 'Female vocalist singing with expression into a stage microphone under concert spotlights',
    disciplineLabel: 'Live Music',
    aspectHint: 'landscape',
    objectPosition: 'top',
  },
  musicianSpotlight: {
    id: 'musician-spotlight',
    baseUrl: 'https://images.unsplash.com/photo-1731007733979-6f3d7b8632ae',
    alt: 'Singer performing under golden stage spotlights with microphone',
    disciplineLabel: 'Music & Vocals',
    aspectHint: 'landscape',
  },
  graphicDesigner: {
    id: 'graphic-designer',
    baseUrl: 'https://images.unsplash.com/photo-1681164315747-ce3114015a55',
    alt: 'Graphic designer illustrating custom lettering and logo concepts with a stylus',
    disciplineLabel: 'Graphic Design',
    aspectHint: 'landscape',
  },
  designPortfolio: {
    id: 'design-portfolio',
    baseUrl: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb',
    alt: 'Digital artwork spreads, iconography layouts, and drawing tablet on a studio desk',
    disciplineLabel: 'Design & Digital Arts',
    aspectHint: 'portrait',
  },
  digitalCanvasArtist: {
    id: 'digital-canvas-artist',
    baseUrl: 'https://images.unsplash.com/photo-1640622842924-fb0017b9d786',
    alt: 'Artist holding a digital design tablet beside a sunlit wooden easel in a loft studio',
    disciplineLabel: 'Creative Studio',
    aspectHint: 'landscape',
  },
  filmmakerOnSet: {
    id: 'filmmaker-on-set',
    baseUrl: 'https://images.unsplash.com/photo-1581609784724-68d753c36494',
    alt: 'Filmmaker operating a full cinema stabilizer rig on an outdoor film shoot',
    disciplineLabel: 'Filmmaking',
    aspectHint: 'portrait',
  },
  contentCreator: {
    id: 'content-creator',
    baseUrl: 'https://images.unsplash.com/photo-1630797160666-38e8c5ba44c1',
    alt: 'Content creator recording on camera with a directional studio microphone',
    disciplineLabel: 'Content & Media',
    aspectHint: 'landscape',
  },
  writerDesk: {
    id: 'writer-desk',
    baseUrl: 'https://images.unsplash.com/photo-1642543492691-ddf04d74a507',
    alt: 'Writer composing ideas in a spiral notebook on a warm wooden desk',
    disciplineLabel: 'Writing & Literature',
    aspectHint: 'landscape',
  },
  writerManuscript: {
    id: 'writer-manuscript',
    baseUrl: 'https://images.unsplash.com/photo-1599249301068-393f39f24a5c',
    alt: 'Author highlighting and editing pages of a bound manuscript notebook',
    disciplineLabel: 'Editorial & Storytelling',
    aspectHint: 'landscape',
  },
  stageTheatre: {
    id: 'stage-theatre',
    baseUrl: 'https://images.unsplash.com/photo-1503095396549-807759245b35',
    alt: 'Performers silhouetted dramatically in front of glowing crimson theatre curtains',
    disciplineLabel: 'Performing Arts',
    aspectHint: 'landscape',
  },
  danceSpotlight: {
    id: 'dance-spotlight',
    baseUrl: 'https://images.unsplash.com/photo-1524330685423-3e1966445abe',
    alt: 'Contemporary dancer reaching skyward through dramatic white stage light beams',
    disciplineLabel: 'Expression & Movement',
    aspectHint: 'portrait',
  },
  potteryCraft: {
    id: 'pottery-craft',
    baseUrl: 'https://images.unsplash.com/photo-1686472945436-a26c737bd018',
    alt: 'Ceramic artist shaping a stoneware vessel with clay-covered hands on a wheel',
    disciplineLabel: 'Crafts & Interior',
    aspectHint: 'portrait',
  },
  productDesign: {
    id: 'product-design',
    baseUrl: 'https://images.unsplash.com/photo-1587355760421-b9de3226a046',
    alt: 'Product designers mapping wireframes and creative user journeys across sketches',
    disciplineLabel: 'Tech & Product Design',
    aspectHint: 'landscape',
  },
  creativeWorkshop: {
    id: 'creative-workshop',
    baseUrl: 'https://images.unsplash.com/photo-1776039325185-8fd3d46af4e6',
    alt: 'Diverse creative community participants attending a sunlit workshop and seminar',
    disciplineLabel: 'Workshops & Summits',
    aspectHint: 'landscape',
  },
  studioCollaboration: {
    id: 'studio-collaboration',
    baseUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2',
    alt: 'Sunlit creative collective table ready for collaboration and mentoring sessions',
    disciplineLabel: 'Collective Studio',
    aspectHint: 'landscape',
  },
  gucPortrait: {
    id: 'guc-portrait',
    baseUrl: gucPortraitUrl,
    localSrc: gucPortraitUrl,
    alt: 'Nigerian gospel artist Minister GUC portrait in a tailored teal suit',
    disciplineLabel: 'Music & Inspiration',
    aspectHint: 'portrait',
    objectPosition: 'top',
  },
} as const satisfies Record<string, PhotoAsset>;

export interface NavItem {
  label: string;
  to: string;
  shortLabel?: string;
}

export interface CreativeCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  disciplines: string[];
  photo: PhotoAsset;
}

export const SITE_META = {
  name: 'Community of Creatives',
  tagline: 'YOUR CREATIVITY HAS A PLACE HERE!',
  footerMotto: 'Different Talents. One Vision.',
  email: 'communityofcreatives1@gmail.com',
  phoneDisplay: '08137124748',
  phoneHref: 'tel:08137124748',
  whatsappHref: 'https://wa.me/2348137124748',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Creatives', to: '/creatives' },
  { label: 'Training and Empowerment', shortLabel: 'Training', to: '/training' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Events', to: '/events' },
  { label: 'Contact Us', shortLabel: 'Contact', to: '/contact' },
];

export const HERO_COLLAGE_PHOTOS: PhotoAsset[] = [
  CREATIVE_PHOTOS.painterStudio,
  CREATIVE_PHOTOS.fashionDesigner,
  CREATIVE_PHOTOS.photographerCamera,
  CREATIVE_PHOTOS.musicianConcert,
  CREATIVE_PHOTOS.graphicDesigner,
  CREATIVE_PHOTOS.filmmakerOnSet,
];

export const HOME_CONTENT = {
  eyebrow: 'COMMUNITY OF CREATIVES',
  headline: 'YOUR CREATIVITY HAS A PLACE HERE!',
  intro: [
    'Community of Creatives is a platform established to discover, connect, develop and empower creative individuals. We bring creatives together to share ideas, showcase their talents, build meaningful relationships and access opportunities that support their personal and professional growth.',
    'Whether you are an established creative or just starting your journey, there is a place for you here.',
  ],
  whatWeDoHeading: 'What We Do',
  whatWeDoSubheading: 'A COMMUNITY BUILT FOR CREATIVITY, CONNECTION AND GROWTH.',
  whatWeDoItems: [
    {
      title: 'Discover and connect creative talents.',
      detail: 'Bringing emerging and established voices into one welcoming creative collective.',
    },
    {
      title: 'Provide training and empowerment opportunities.',
      detail: 'Equipping members with practical workshops, mentorship, and business acumen.',
    },
    {
      title: 'Promote creative works and talents.',
      detail: 'Giving original art, stories, sound, fashion, and design the visibility they deserve.',
    },
    {
      title: 'Connect members to jobs and career opportunities.',
      detail: 'Bridging creative skill with meaningful freelance, project, and career pathways.',
    },
    {
      title: 'Encourage networking and collaboration.',
      detail: 'Sparking multidisciplinary projects across studios, stages, and digital media.',
    },
    {
      title: 'Organise creative programmes, events and initiatives.',
      detail: 'Hosting exhibitions, conferences, showcases, and community gatherings.',
    },
  ],
  closingCallout: 'Join Our Community and Let Your Creativity Make an Impact!',
  exploreFieldsHeading: 'DIFFERENT TALENTS. ONE COMMUNITY.',
  ourPurposeHeading: 'WE BELIEVE EVERY CREATIVE DESERVES A PLACE TO GROW.',
  ourPurposeText: [
    'Creativity thrives when talented people connect, collaborate, learn and support one another.',
    'We believe that every creative talent has value and that when creative minds come together, they can inspire ideas, create solutions and make meaningful contributions to society.',
  ],
  trainingHeading: "YOUR TALENT HAS POTENTIAL. LET'S DEVELOP IT.",
  trainingSummary:
    'We are committed to creative skills development, practical workshops, digital skills, business and entrepreneurship development, mentorship, and sustainable professional growth.',
  opportunitiesHeading: 'YOUR NEXT OPPORTUNITY COULD START HERE.',
  eventsHeading: 'WHERE CREATIVE MINDS COME TOGETHER.',
  joinBannerHeadline: 'YOUR CREATIVITY HAS A PLACE HERE!',
  joinBannerSupporting:
    'Whether you are an established creative or just starting your journey, Community of Creatives welcomes you. Connect, collaborate, learn, showcase your talents and discover new opportunities.',
} as const;

export const ABOUT_CONTENT = {
  title: 'About Us',
  subtitle: 'Who We Are',
  whoWeAre: [
    'Community of Creatives is a growing community of individuals from different creative backgrounds, united by a shared passion for creativity, innovation, learning and growth.',
    'We provide a platform where creatives can connect, collaborate, develop their abilities, showcase their work and access opportunities that help them thrive.',
    'We believe that every creative talent has value and that when creative minds come together, they can inspire ideas, create solutions and make meaningful contributions to society.',
  ],
  visionTitle: 'Our Vision',
  vision:
    'To build a vibrant and inclusive community of empowered creatives who use their talents, skills and innovation to inspire growth and make a lasting impact in society.',
  missionTitle: 'Our Mission',
  mission:
    'To discover, connect, develop and empower creative talents through training, collaboration, exposure and access to opportunities, building a supportive community where creativity can thrive.',
  coreValuesTitle: 'Our Core Values',
  coreValues: [
    'Creativity and Innovation',
    'Collaboration and Teamwork',
    'Excellence and Professionalism',
    'Growth and Development',
    'Inclusiveness and Community',
    'Integrity and Impact',
  ],
} as const;

export const CREATIVES_CONTENT = {
  title: 'Our Creatives',
  heading: 'Discovering and Connecting Creative Talents',
  listHeading: 'Our creative categories include:',
  intro:
    'Community of Creatives welcomes individuals across different creative fields. We believe that every talent deserves recognition, development and the opportunity to grow.',
  closing: 'Whatever your creative field, you are welcome to be part of our community.',
} as const;

export const CREATIVE_CATEGORIES: CreativeCategory[] = [
  {
    id: 'visual-arts',
    number: '01',
    title: 'Visual Arts',
    shortDescription: 'Traditional and fine-art expression across canvas, sketchbooks, and illustration.',
    description: 'Painters, Sketch Artists and Graphic Artists.',
    disciplines: ['Painters', 'Sketch Artists', 'Graphic Artists'],
    photo: CREATIVE_PHOTOS.painterCanvas,
  },
  {
    id: 'design-digital',
    number: '02',
    title: 'Design and Digital Arts',
    shortDescription: 'Visual identity, 3D worlds, typography, animation, and kinetic storytelling.',
    description: 'Graphic Designers, 3D Artists, Animators and Motion Graphics Designers.',
    disciplines: ['Graphic Designers', '3D Artists', 'Animators', 'Motion Graphics Designers'],
    photo: CREATIVE_PHOTOS.designPortfolio,
  },
  {
    id: 'photography-film',
    number: '03',
    title: 'Photography and Film',
    shortDescription: 'Visual storytelling through stills, cinema cameras, aerial lenses, and editing.',
    description:
      'Photographers, Videographers, Cinematographers, Video Editors, Documentary Creators and Drone Operators.',
    disciplines: [
      'Photographers',
      'Videographers',
      'Cinematographers',
      'Video Editors',
      'Documentary Creators',
      'Drone Operators',
    ],
    photo: CREATIVE_PHOTOS.photographerCamera,
  },
  {
    id: 'writing-literature',
    number: '04',
    title: 'Writing and Literature',
    shortDescription: 'Original prose, screenplays, editorial journalism, essays, and publishing.',
    description: 'Writers, Authors, Scriptwriters, Bloggers, Storytellers, Editors and Publishers.',
    disciplines: [
      'Writers',
      'Authors',
      'Scriptwriters',
      'Bloggers',
      'Storytellers',
      'Editors',
      'Publishers',
    ],
    photo: CREATIVE_PHOTOS.writerDesk,
  },
  {
    id: 'performing-arts',
    number: '05',
    title: 'Performing Arts',
    shortDescription: 'Live expression on stage through poetry, drama, comedy, and public speaking.',
    description:
      'Spoken Word Artists, Performance Poets, Actors, Dramatists, Theatre Practitioners, Comedians and Public Speakers.',
    disciplines: [
      'Spoken Word Artists',
      'Performance Poets',
      'Actors',
      'Dramatists',
      'Theatre Practitioners',
      'Comedians',
      'Public Speakers',
    ],
    photo: CREATIVE_PHOTOS.stageTheatre,
  },
  {
    id: 'music-entertainment',
    number: '06',
    title: 'Music and Entertainment',
    shortDescription: 'Sonic craft, live vocal performance, rhythm production, DJing, and choreography.',
    description:
      'Singers, Vocalists, Songwriters, Composers, Music Producers, Instrumentalists, DJs, Dancers and Choreographers.',
    disciplines: [
      'Singers',
      'Vocalists',
      'Songwriters',
      'Composers',
      'Music Producers',
      'Instrumentalists',
      'DJs',
      'Dancers',
      'Choreographers',
    ],
    photo: CREATIVE_PHOTOS.musicianSpotlight,
  },
  {
    id: 'fashion-beauty',
    number: '07',
    title: 'Fashion and Beauty',
    shortDescription: 'Garment architecture, bespoke tailoring, styling, runway presence, and beauty artistry.',
    description:
      'Fashion Designers, Fashion Illustrators, Stylists, Makeup Artists, Fashion Models and Costume Designers.',
    disciplines: [
      'Fashion Designers',
      'Fashion Illustrators',
      'Stylists',
      'Makeup Artists',
      'Fashion Models',
      'Costume Designers',
    ],
    photo: CREATIVE_PHOTOS.fashionAtelier,
  },
  {
    id: 'content-media',
    number: '08',
    title: 'Content Creation and Media',
    shortDescription: 'Modern broadcasting, digital storytelling, brand voice, and video channels.',
    description:
      'Content Creators, Digital Influencers, Social Media Managers, YouTubers, Broadcasters, Brand Storytellers and Media Professionals.',
    disciplines: [
      'Content Creators',
      'Digital Influencers',
      'Social Media Managers',
      'YouTubers',
      'Broadcasters',
      'Brand Storytellers',
      'Media Professionals',
    ],
    photo: CREATIVE_PHOTOS.contentCreator,
  },
  {
    id: 'crafts-interior',
    number: '09',
    title: 'Crafts and Interior Design',
    shortDescription: 'Tactile craftsmanship, handmade objects, spatial styling, and rhythmic beats.',
    description: 'Beat Makers, Craft Makers, Interior Decorators and Handmade Product Creators.',
    disciplines: [
      'Beat Makers',
      'Craft Makers',
      'Interior Decorators',
      'Handmade Product Creators',
    ],
    photo: CREATIVE_PHOTOS.potteryCraft,
  },
  {
    id: 'tech-product',
    number: '10',
    title: 'Technology and Product Design',
    shortDescription: 'Human-centered digital products, web craft, interactive experiences, and code.',
    description:
      'App and Software Developers, Web Designers, Product Designers and Creative Technologists.',
    disciplines: [
      'App and Software Developers',
      'Web Designers',
      'Product Designers',
      'Creative Technologists',
    ],
    photo: CREATIVE_PHOTOS.productDesign,
  },
];

export const TRAINING_CONTENT = {
  title: 'Training and Empowerment',
  heading: 'Developing Skills. Building Capacity. Empowering Creatives.',
  intro: [
    'At Community of Creatives, we believe that creativity grows through continuous learning, practice and exposure.',
    'Our training and empowerment initiatives are designed to help members improve their skills, discover new possibilities and become more confident and productive in their creative fields.',
  ],
  focusTitle: 'Our areas of focus include:',
  focusAreas: [
    'Creative skills development.',
    'Practical workshops and training.',
    'Digital skills and technology.',
    'Business and entrepreneurship development.',
    'Personal and professional development.',
    'Mentorship and knowledge sharing.',
    'Capacity building and empowerment programmes.',
  ],
  closing:
    'Our goal is to equip creatives with the knowledge, skills and resources they need to turn their talents into meaningful opportunities.',
} as const;

export const OPPORTUNITIES_CONTENT = {
  title: 'Opportunities',
  heading: 'Connecting Talent to Possibilities',
  intro: [
    'We believe that creative individuals deserve access to opportunities where their talents can be recognised, developed and rewarded.',
    'Community of Creatives seeks to connect members to opportunities that support their growth and professional advancement.',
  ],
  categoriesTitle: 'These include:',
  items: [
    {
      title: 'Job and career opportunities.',
      detail: 'Connecting creative professionals with studio, agency, media, and brand roles.',
    },
    {
      title: 'Freelance and contract opportunities.',
      detail: 'Commissioned creative briefs across visual design, film, audio, fashion, and tech.',
    },
    {
      title: 'Creative projects and collaborations.',
      detail: 'Cross-disciplinary collaborations uniting complementary creative talents.',
    },
    {
      title: 'Scholarships and training opportunities.',
      detail: 'Learning grants, fellowships, and skill-building sponsorships for emerging artists.',
    },
    {
      title: 'Competitions and creative showcases.',
      detail: 'Curated platforms where original work earns recognition and exposure.',
    },
    {
      title: 'Mentorship and professional development.',
      detail: 'Guidance from experienced practitioners to sharpen craft and career direction.',
    },
    {
      title: 'Partnerships and business opportunities.',
      detail: 'Brand partnerships, collective ventures, and sustainable creative enterprise support.',
    },
  ],
  closing:
    'We aim to create a network where opportunities can be shared and creatives can support one another in achieving their goals.',
  emptyBoardNote:
    'Live opportunity postings are not yet published on this frontend. Register as a member to receive shared opportunities directly, or reach out via Contact Us if you have a creative role, project, or scholarship to share with the community.',
} as const;

export const EVENTS_CONTENT = {
  title: 'Events',
  heading: 'Bringing Creative Minds Together',
  intro:
    'Community of Creatives organises and supports activities that bring creative individuals together to learn, connect, share ideas and showcase their talents.',
  listTitle: 'Our events and programmes may include:',
  items: [
    {
      title: 'Creative conferences and summits.',
      description: 'Keynotes, panels, and conversations shaping creative culture and industry growth.',
      photo: CREATIVE_PHOTOS.creativeWorkshop,
    },
    {
      title: 'Workshops and masterclasses.',
      description: 'Hands-on practical sessions sharpening technique, production, and creative tools.',
      photo: CREATIVE_PHOTOS.digitalCanvasArtist,
    },
    {
      title: 'Exhibitions and showcases.',
      description: 'Curated stages and galleries elevating painting, film, fashion, music, and performance.',
      photo: CREATIVE_PHOTOS.stageTheatre,
    },
    {
      title: 'Networking and collaboration sessions.',
      description: 'Intentional spaces for creators to meet collaborators and launch joint projects.',
      photo: CREATIVE_PHOTOS.studioCollaboration,
    },
    {
      title: 'Seminars and interactive discussions.',
      description: 'Open forums on creative entrepreneurship, craft sustainability, and innovation.',
      photo: CREATIVE_PHOTOS.writerManuscript,
    },
    {
      title: 'Creative competitions and challenges.',
      description: 'Friendly creative briefs sparking experimentation, courage, and recognition.',
      photo: CREATIVE_PHOTOS.musicianConcert,
    },
    {
      title: 'Community hangouts and social gatherings.',
      description: 'Relaxed cultural meetups built around genuine friendship and shared passion.',
      photo: CREATIVE_PHOTOS.danceSpotlight,
    },
  ],
  closing:
    'Through these activities, we create opportunities for meaningful connections, learning and creative expression.',
  emptyScheduleTitle: 'Upcoming Event Calendar',
  emptyScheduleBody:
    'No specific event dates have been published yet. Complete the membership registration form or contact our team to be notified as soon as upcoming dates and venues are announced.',
} as const;

export const JOIN_CONTENT = {
  title: 'Join Our Community',
  heading: 'Become a Member of Community of Creatives!',
  intro: [
    'Are you passionate about creativity? Do you have a talent, skill or idea you want to develop, share or turn into an opportunity?',
    'Then you belong here!',
    'Community of Creatives welcomes individuals from different creative backgrounds who are willing to learn, grow, connect, collaborate and contribute to a vibrant creative community.',
  ],
  whyJoinTitle: 'Why Join Us?',
  whyJoinItems: [
    'Connect with other creative individuals.',
    'Showcase your talents and creative works.',
    'Access training and empowerment programmes.',
    'Discover jobs and career opportunities.',
    'Build meaningful professional relationships.',
    'Participate in projects, events and collaborations.',
    'Learn, grow and develop your creative potential.',
  ],
  nextStepTitle: 'Take the Next Step',
  nextStepBody:
    'Complete our membership registration form and become part of a community where your creativity is valued.',
} as const;

export const REGISTRATION_FORM_CONTENT = {
  heading: 'Membership Registration Form',
  description:
    'Welcome to Community of Creatives! We are excited to have you join our growing community of creative minds. Please complete this registration form to help us know you, understand your creative interests and connect you with opportunities for growth, collaboration and empowerment.',
  tagline: 'Your creativity has a place here!',
  questions: {
    fullName: '1. What is your full name?',
    phone: '2. What is your phone number/WhatsApp number?',
    email: '3. What is your email address?',
    location: '4. What city and state are you based in?',
    creativeCategory: '5. What is your Creative Category?',
    otherSkills: '6. What other creative skills or areas of interest do you have?',
    connectTopics: '7. What would you like to connect with Community of Creatives about?',
    whyJoin: '8. Why would you like to join Community of Creatives?',
    portfolioLink: '9. Please share a link to your portfolio or social media page, if available.',
    aboutExperience: '10. Briefly tell us about yourself and your creative experience.',
  },
  creativeCategoryOptions: [
    'Painter',
    'Sketch Artist',
    'Graphic Artist',
    'Graphic Designer',
    '3D Artist / Animator',
    'Motion Graphics Designer',
    'Photographer',
    'Videographer',
    'Cinematographer',
    'Video Editor',
    'Documentary Creator',
    'Drone Operator',
    'Writer / Author',
    'Scriptwriter',
    'Blogger',
    'Storyteller',
    'Editor / Publisher',
    'Spoken Word Artist',
    'Actor / Dramatist',
    'Theatre Practitioner',
    'Comedian',
    'Public Speaker',
    'Singer / Vocalist',
    'Songwriter / Composer',
    'Music Producer',
    'Instrumentalist',
    'DJ',
    'Dancer / Choreographer',
    'Fashion Designer',
    'Fashion Illustrator',
    'Stylist',
    'Makeup Artist',
    'Fashion Model',
    'Costume Designer',
    'Content Creator',
    'Digital Influencer',
    'Social Media Manager',
    'YouTuber / Broadcaster',
    'Brand Storyteller',
    'Media Professional',
    'Beat Maker',
    'Craft Maker',
    'Interior Decorator',
    'Handmade Product Creator',
    'App / Software Developer',
    'Web Designer',
    'Product Designer',
    'Other',
  ],
  whyJoinOptions: [
    {
      number: '01',
      title: 'Discover and connect creative talents.',
      description:
        'Bringing emerging and established voices into one welcoming creative collective.',
    },
    {
      number: '02',
      title: 'Provide training and empowerment opportunities.',
      description:
        'Equipping members with practical workshops, mentorship, and business acumen.',
    },
    {
      number: '03',
      title: 'Promote creative works and talents.',
      description:
        'Giving original art, stories, sound, fashion, and design the visibility they deserve.',
    },
    {
      number: '04',
      title: 'Connect members to jobs and career opportunities.',
      description:
        'Bridging creative skill with meaningful freelance, project, and career pathways.',
    },
    {
      number: '05',
      title: 'Encourage networking and collaboration.',
      description:
        'Sparking multidisciplinary projects across studios, stages, and digital media.',
    },
    {
      number: '06',
      title: 'Organise creative programmes, events and initiatives.',
      description:
        'Hosting exhibitions, conferences, showcases, and community gatherings.',
    },
  ],
  connectTopicOptions: [
    'Membership and Registration',
    'Creative Training and Empowerment',
    'Networking and Collaboration',
    'Jobs and Career Opportunities',
    'Creative Projects and Partnerships',
    'Events and Programmes',
    'Mentorship and Professional Development',
    'Showcasing My Creative Work',
    'Sponsorship and Support',
    'General Enquiries',
    'Other',
  ],
  confirmationTitle: 'Thank you for registering with Community of Creatives!',
  confirmationBody:
    'We have received your details and are excited to connect with you. We look forward to building, learning, creating and growing together.',
  confirmationTagline: 'Your creativity has a place here!',
} as const;

export const CONTACT_CONTENT = {
  title: 'Contact Us',
  heading: "Let's Connect!",
  intro: [
    'We would love to hear from you.',
    'Whether you have a question, partnership proposal, opportunity, suggestion or simply want to learn more about Community of Creatives, feel free to reach out to us.',
  ],
  connectTitle: 'Connect With Us',
  connectBody:
    'Community of Creatives is open to collaborations, partnerships, sponsorships and conversations that promote creativity, talent development and empowerment.',
  tagline: 'Your Creativity Has a Place Here!',
} as const;
