export interface Project {
  id: string;
  title: string;
  category: 'Workspace' | 'Hospitality' | 'Residential' | 'Luxury Stay';
  image: string;
  year: string;
  location: string;
  client: string;
  description: string;
  squareFeet: string;
  materials: string[];
  highlights: string[];
}

export interface Service {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  image: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  date: string;
  time: string;
  serviceType: string;
  spaceType: string;
  estimatedBudget: string;
  notes: string;
  timestamp: string;
  styleRecommendation?: {
    concept: string;
    colors: string[];
    materials: string[];
    estimateTimeline: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}
