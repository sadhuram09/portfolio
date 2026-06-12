export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  github: string;
  live: string;
  tags: string[];
  features: string[];
}

export interface TechItem {
  name: string;
  icon: string;
  category: 'languages' | 'ai_ml' | 'frontend' | 'backend_cloud';
}
