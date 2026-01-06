
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Tools' | 'AI/ML';
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
