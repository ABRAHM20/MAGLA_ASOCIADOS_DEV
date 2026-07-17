export type TabType = 'inicio' | 'la-firma' | 'servicios' | 'sedes' | 'talento' | 'blog' | 'contacto';

export interface Lawyer {
  id: string;
  name: string;
  role: string;
  image: string;
  description: string;
}

export interface ServiceArea {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  cases: string[];
  pericias: string[];
}

export interface ConsultationForm {
  fullName: string;
  phone: string;
  city: string;
  caseType: string;
  processStage: string;
  isDetained: 'si' | 'no' | '';
  hasDocuments: 'si' | 'no' | '';
  message: string;
}

export interface QuickContactForm {
  fullName: string;
  phone: string;
  shortDesc: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  readTime: string;
  imageUrl?: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  area: string;
  type: string;
  description: string;
  requirements: string[];
}
