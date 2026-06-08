import { Project, Service, FAQItem } from './types';

export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfpYUlPhm70rIa6xT3Xq10dDYld-cHvaI3XJa-4ff4DjCln5bwXglW_r4Poz_tEvtKnGJHBUbJBEZjU6OMFlAu5LNEd5yXrsyJ2bf_kw3QTxca7oyhK41Xbc_r3dds0qixzFgvPC0fFduacXiBKqoMdXoRlCYuwtUVireqSTZbsYeSTpNSwOGQq65pu-vKyTzFPQ0Fev46auxdCMHFi2T54zZMCcFvfA5GbNEBgBNX8ipHs5Dj9oev6zzx1Fl65RaetG3sAJDShPgY';

export const SERVICES: Service[] = [
  {
    id: 'arch-design',
    num: '01',
    title: 'Arch Design',
    shortDesc: 'Conceptual exploration and detailed schematics creating timeless architectural statements.',
    longDesc: 'From standard site layouts to avant-garde organic facades, our architectural design department integrates environmental ergonomics, cutting-edge parametric design, and custom building details to create structures that endure for generations.',
    features: ['Parametric Facade Optimization', 'Structural Feasibility Modeling', 'Sustainable Green Building Certificates', 'Acoustic & Daylight Simulation'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXu_Xuwe2pI1sDewfSptTATe5fHcBxEUJZwNEggl0S6ylx0kZPNf3YEHrLPjKQJYVbADyndjI-GJceq-hQciT7fJBOFT7cU8Y4M-V-hOmSRbXQPcccYVCQCZNwo8h01H2Cm2sK39YLkoVxSGNDt8asQUEDFyyvPtrkXGBInvokrLaCgfE-fOq3J0KeuZuwUpudfc-gC4REyCmQT4Y_rfgzK1BOLP-KC4GUK4vNRp_cC3SaJvYczGufu7QvJdkLqoGInxaIDU5e7-w7Kc'
  },
  {
    id: 'interior-design',
    num: '02',
    title: 'Interior Design',
    shortDesc: 'Cohesive, luxurious client-focused interiors representing quiet luxury and comfort.',
    longDesc: 'We design bespoke interior environments combining rare stone, detailed custom millwork, ambient architectural light layouts, and exquisite custom furniture curation. We believe spaces should feel highly personal, silent, and wonderfully comfortable.',
    features: ['Custom Millwork & Joinery Design', 'Bespoke Lighting Layout & Controls', 'Premium Material Curation (Marble/Oak/Basalt)', 'Acoustic Ceiling Treatment'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArQDun_IzetaaNNyLuGoHqZwBeJwzht0wNohytE6SvngyVOWbsfDTuZ8axAliC42I3GAW4xcMxTZs7aymQze0pD3eH6hNLRbgHEo913P5mE5Ti3dOQdbemUU3wTUqLME3ee7KfHSkbxjU3hM6yfBgQqZub68WhX7MhAjEN_839LRGR_QzOvyXlgaudwEL7Mc1verE0jdVEWfwoeff4BuG-dU37b6AXBdh946-vQRWwphFoF2Xq9v3bLlqPaSXDLFjK-i7Oi4nQpO8_'
  },
  {
    id: 'urban-planning',
    num: '03',
    title: 'Urban Planning',
    shortDesc: 'Meticulously designed urban centers, outdoor courtyards, and communal landscapes.',
    longDesc: 'Our urban specialists craft beautiful public spaces, structural green zones, dynamic community parks, and master-planned layouts that balance modern city density with native botany, inviting pedestrian circulation, and beautiful sensory experiences.',
    features: ['Pedestrian-First Flow Mapping', 'Native Flora & Biodiverse Microclimates', 'Communal Smart Spaces & Light Design', 'Civic Zoning & Impact Studies'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDq0XgBw7Ty2CfEQxHd09D8WUKrRZhvhQD4E8x1vdD7EATDX_4iu6rr6uu6dDOwD4cFUoGQc98j0I2uU4EOvSh0wMvCr8cWKq62jCDMrQWgci8va5-yxFeuOeEBSZpSlo1HFYDvvTSP9SRRV-FvtnK2A7JnE2E9kxdcDUV6CH7GJ-x67sfb0OFXGDkl497Kaq-7GiNJ_79bv-uPrXdQphyg7mZkwRFvswZbWuAuh7nOOmIoc2cmTgpxMeZ151r7GieR5-FxnhEWtxY4'
  },
  {
    id: 'project-manage',
    num: '04',
    title: 'Project Manage',
    shortDesc: 'End-to-end administration, strict physical inspections, quality controls, and tracking.',
    longDesc: 'We take project concepts and materialize them flawlessly. Through precise coordinate matching, strict supplier audits, schedule verification, and daily structural reports, we ensure the building is completed exactly as modeled with zero material compromise.',
    features: ['General Contractor Pre-qualification', 'BIM Schedule Coordinate Control', 'Bi-Weekly On-Site Drone Laser Audits', 'Transparent Financial Ledger Tracking'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMl52ae1P6DTGkfK9iFmulbuILxMlkAbtZApDytwgSbPZZj4JKNj6AmdyWuYslpMebI0B1_JzhHG-PT4y6Bhom_HmGu7NctZCC0nLJSoWHRxhLM5hA8mo8IhDEzUf_q7zAAQEN-foEWQFNaAS8EKJauZg6W33dKnleV1itl-7kbqx0LLrNYtKVqAfwyUYvJVmT_C3t6BcFt7-pp-cTsZ1h5r3gAC3oEKirKMsPNdinLcti5wWQLK6C6e_bYBu8by9cRbZUKdEues_n'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'new-york-office',
    title: 'New York Office',
    category: 'Workspace',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4b2gF9w-9jaEBqTUUnE8fDXJhefmWFivnylXhr85AV0A2Q9B9HR3yGTApC1aUtxSCd41SpuPTmLMjmVt7FCraZDwnYHjcNJo_hjCRq8WZak1fHTeINGqX-gBVNO3RqgPFtcqVS85yVP56NouvhHWPByMhfkoXvoEGsyfEb7WeB4MwcP9st4MJKS9ZLmK4yGAjm4Vz4CpPz4GccJqCTbdFH9hi9N3qDXzqAatrzpOunJkkocEdSwIHWkqSLNslp0JgrrfXMh8SRRo5',
    year: '2024',
    location: 'Manhattan, NY',
    client: 'Vanguard Group Holdings',
    description: 'An open-concept corporate headquarters featuring high-strength acoustic basalt pillars, white oil-finished oak timber floors, and expansive panoramic windows capturing the New York skyline. Intelligently engineered to foster collaboration.',
    squareFeet: '45,000 sq ft',
    materials: ['Acoustic Basalt', 'Belgian Oak', 'Low-E Triple-Glazed Glass', 'Satin-Finished Steel'],
    highlights: ['Adaptive LED skylights syncing with natural circadian rhythms', 'Private acoustic huddle capsules', 'Lush interior plant-walls with self-watering greywater recycling']
  },
  {
    id: 'commercial-restaurant',
    title: 'Commercial Restaurant',
    category: 'Hospitality',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQtIzBgaVHm9pttn1hdFZR4FhrZB8-RkxQnJF6ZxbGm3Ue_fWbpk7VP1hmHIH8feJY8Mzy7lvBKc_9N0reKhaHqCpW2Wp-XrgmTnHVprneQfVyL8XE1YVKxmhTjmXkYhLJ1oPGjEzQwrmW81n1HmawjG6viA9WbVorfV0qJCCXZdIt9WnLIaU4481YPiIP7mcsj2WqUlONcbHFFDIiYktVzw8cIjwpqCvERHOL6rq1TvGSPok_if1HHfKJUoKsWPeITWIQae5EUSnp',
    year: '2025',
    location: 'London, UK',
    client: 'Gilded Table Group',
    description: 'An intimate, high-luxury dining destination utilizing custom backlit amber marble stones, deep fluted velvet seating pods, and dark brass joinery. Tailored to provide dramatic sensory shifts and warm geometric layouts.',
    squareFeet: '8,200 sq ft',
    materials: ['Backlit Amber Marble', 'Brushed Antique Brass', 'Deep Charcoal Velvet', 'Fumed Larch Wood'],
    highlights: ['Sound-isolating plush booths', 'Integrated micro-lighting highlighting culinary presentation', 'Exposed kitchen glass partition with temperature-regulating climate shields']
  },
  {
    id: 'private-house',
    title: 'Private House',
    category: 'Residential',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmUG7bhLnDt6mjIMcfUbQQsiJulisKHyYIbHwjwcoE-15DnGTlJX9dr6glAWAQqgcBdp8JbumQhoQ1uoCVfNOtF1-yjIxLAWBztM-NaZc-X2fv1Wg9SU-047pjSqwjuFZe5CAPLWzgHnigtKFHP89isZmGJS3xKajUxY_XOICIM1GB8xxPHsJR3DYAt085TEl6D5uQM31-VlbpQzmKqUzDfg9PFwjDmMXenSxqR4--RZ9bZSc0X4pLZUk_hn2F9kUH5LmObClqpY99',
    year: '2023',
    location: 'Lake Tahoe, CA',
    client: 'The Miller Family Trust',
    description: 'An idyllic architectural retreat balancing massive concrete floor slabs, cedar siding, and high-performance glass walls. It overlooks the serene national forest with a turquoise infinity swimming pool reflecting the starlit sky.',
    squareFeet: '6,400 sq ft',
    materials: ['Cast-In-Place Charcoal Concrete', 'Western Red Cedar', 'Thermal-Broken Structural Aluminum', 'Ocean Granite'],
    highlights: ['Cantilevered sunset observation deck', 'Floor-recessed radiant hydronic floor heating throughout', 'In-ground zero-edge pool reflecting native pinewood structures']
  },
  {
    id: 'hotel-rooms',
    title: 'Hotel Rooms',
    category: 'Luxury Stay',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOOGatgH234YAYyDy9bzWtRospSPtCvRWKeGQ95M8wQlGjVtqvkNTud_9tMCfokMt2iNtLBKo-xz6bVOVEZNQC8KEoZccXPUo1hmtq78tDmW-gqlW-ora5tX964xNx3a1b9Z14R7RBLY1-NLL3UXOn8izKVeKBZGolrtXooTVVynyq1IWwk_Ba9w5-VfldjcOrMfU2kPc37vDXqFfL8hJ8Dx3pWJTLT6SVMl635hM1cqo7XOE6FytUhq4ryU6wWeLce2nJoTAJF8G2',
    year: '2024',
    location: 'Kyoto, Japan',
    client: 'Haneda Kyoto Resort Co.',
    description: 'Ultra-luxurious sanctuary rooms utilizing custom textured charcoal headboards, fumed cypress screens, and soft sandstone textures. The design establishes absolute silent comfort with custom spatial partitions.',
    squareFeet: '18,000 sq ft (Entire Wing)',
    materials: ['Hinoki Cypress Wood', 'Sandstone Wall Texture', 'Nara Oak Wood', 'Raw Linen and Cotton Panelings'],
    highlights: ['Micro-acoustic silent climate ventilation', 'Soaking onsen-inspired hinoki hand-carved bathtubs', 'Automated soft-roll woven blackout screens with smart voice triggers']
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you offer international architectural services?",
    answer: "Yes. From our offices across major global hubs, our specialists work worldwide, adapting designs to local zoning regulations and geological properties while maintaining our core design standards."
  },
  {
    question: "What is your typical project timeline?",
    answer: "Timeline depends on size and complexity. Generally, Schematic Design and Permitting take 3 to 6 months, while high-end residential or commercial construction phases range from 12 to 24 months, thoroughly overseen by our project management team."
  },
  {
    question: "How do you integrate sustainability into your projects?",
    answer: "Sustainability is fundamentally embedded in our materials, energy harvesting, natural light strategies, greywater reclamation, and low-embodied carbon construction standards. We target gold and platinum building certifications as a minimum standard."
  },
  {
    question: "Can we request custom furniture and interior curation?",
    answer: "Absolutely. Our Interior Design division offers full custom millwork fabrication, material matching, bespoke product sourcing, and artistic lighting design to ensure complete visual uniformity."
  }
];
