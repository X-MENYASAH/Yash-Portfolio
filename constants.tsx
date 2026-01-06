
import React from 'react';
import { Project, Skill } from './types';
import { 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Layout, 
  MessageSquare, 
  Rocket, 
  Shield, 
  Zap,
  Briefcase
} from 'lucide-react';

export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  description: string;
  associatedProjects: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    year: '2023 - Present',
    role: 'Senior Freelance Web Architect',
    company: 'Nagpure Digital Solutions',
    description: 'Specializing in high-performance React architectures and AI-driven web apps. Led the development of NovaCommerce and AI Studio X.',
    associatedProjects: ['1', '3', '7']
  },
  {
    year: '2021 - 2023',
    role: 'Full Stack Developer',
    company: 'TechFlow Systems',
    description: 'Focused on enterprise SaaS and real-time data visualization. Architected the Nexus Flow dashboard and HealthSync Portal.',
    associatedProjects: ['2', '4', '9']
  },
  {
    year: '2019 - 2021',
    role: 'Frontend Specialist',
    company: 'WebCraft Agency',
    description: 'Pioneered creative UI designs and high-conversion landing pages. Developed the Vivid Agency portfolio and DefiPulse.',
    associatedProjects: ['5', '6', '8', '10']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'NovaCommerce Pro',
    description: 'Next-generation headless e-commerce platform with multi-tenant support.',
    longDescription: 'A comprehensive e-commerce solution built with Next.js 14 and Shopify API. Features real-time inventory management, dynamic pricing algorithms, and a custom-built checkout flow that increased conversion by 24%. It handles 50k+ concurrent users with sub-100ms response times.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Stripe'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Uptime', value: '99.99%' },
      { label: 'Speed', value: '98/100' }
    ]
  },
  {
    id: '2',
    title: 'Nexus Flow',
    description: 'Enterprise-grade SaaS dashboard for real-time logistics tracking.',
    longDescription: 'A complex dashboard designed for international freight management. Integrated with IoT devices for live GPS tracking and D3.js for predictive delay analysis using historical weather and traffic data.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL', 'Socket.io'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Clients', value: '50+' },
      { label: 'Data Points', value: '1M/Day' }
    ]
  },
  {
    id: '3',
    title: 'AI Studio X',
    description: 'AI-powered image generation and editing suite.',
    longDescription: 'Leveraging Gemini API and diffusion models to provide a web-based creative suite. Users can generate assets, edit with natural language, and manage creative pipelines with high-speed processing.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Gemini API', 'Python', 'FastAPI', 'Framer Motion'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Gen Time', value: '< 2s' },
      { label: 'Users', value: '10k+' }
    ]
  },
  {
    id: '4',
    title: 'HealthSync Portal',
    description: 'Secure, HIPAA-compliant patient management system.',
    longDescription: 'A high-security healthcare platform allowing patients to book appointments, view records, and message doctors via encrypted channels. Built with strict adherence to data privacy regulations.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    tags: ['TypeScript', 'React', 'AWS', 'DynamoDB', 'Auth0'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Security', value: 'SOC2' },
      { label: 'Compliance', value: 'HIPAA' }
    ]
  },
  {
    id: '5',
    title: 'DefiPulse Dashboard',
    description: 'Real-time cryptocurrency analytics and yield farming tracker.',
    longDescription: 'Integrated with various blockchain protocols to fetch live data. Features advanced charting, risk assessment tools, and wallet integration for real-time asset tracking across chains.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800',
    tags: ['Web3', 'React', 'ethers.js', 'Chart.js', 'Solidity'],
    link: '#',
    github: '#',
    stats: [
      { label: 'TVL Tracked', value: '$2B+' },
      { label: 'Latency', value: '100ms' }
    ]
  },
  {
    id: '6',
    title: 'EduSpark LMS',
    description: 'Interactive learning management system with live streaming.',
    longDescription: 'A custom-built education platform featuring live interactive whiteboards, automated grading, and peer-to-peer discussion rooms. Optimized for low-bandwidth video delivery.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'WebRTC', 'Firebase', 'Express', 'Vimeo API'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Courses', value: '500+' },
      { label: 'Retention', value: '85%' }
    ]
  },
  {
    id: '7',
    title: 'Vivid Agency',
    description: 'Award-winning creative portfolio for a global branding agency.',
    longDescription: 'Focus on high-fidelity animations and storytelling. Built with GSAP and custom WebGL shaders for a unique visual experience that captured multiple design awards.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'GSAP', 'Three.js', 'Tailwind', 'Contentful'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Awards', value: '3x AWWWARDS' },
      { label: 'Load Time', value: '0.8s' }
    ]
  },
  {
    id: '8',
    title: 'StreamLine CRM',
    description: 'Lightweight CRM designed specifically for freelance developers.',
    longDescription: 'Automates invoicing, client communication, and project milestones. Includes a built-in time tracker and revenue forecasting with automated tax calculations.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Supabase', 'Resend', 'Zustand', 'Radix UI'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Efficiency', value: '+40%' },
      { label: 'Revenue', value: 'Tracked' }
    ]
  },
  {
    id: '9',
    title: 'SocialPulse Analytics',
    description: 'Social media sentiment analysis and trend tracking tool.',
    longDescription: 'Uses machine learning to analyze social media trends and provides actionable insights for marketing teams. Processes millions of posts per day for real-time trend detection.',
    image: 'image.png',
    tags: ['React', 'Python', 'ML', 'Redis', 'Docker'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Accuracy', value: '92%' },
      { label: 'Volume', value: '10k msg/m' }
    ]
  },
  {
    id: '10',
    title: 'CyberSafe VPN UI',
    description: 'Modern desktop interface for a high-speed VPN service.',
    longDescription: 'Electron-based application with a focus on ease of use. Features world map connectivity, kill-switch toggle, and protocol selection with military-grade encryption.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    tags: ['Electron', 'React', 'Tailwind', 'Rust', 'Native Bridges'],
    link: '#',
    github: '#',
    stats: [
      { label: 'Ping', value: '< 20ms' },
      { label: 'Nodes', value: '3000+' }
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'Node.js / Express', level: 85, category: 'Backend' },
  { name: 'PostgreSQL / MongoDB', level: 80, category: 'Backend' },
  { name: 'Gemini AI Integration', level: 90, category: 'AI/ML' },
  { name: 'Docker / Kubernetes', level: 75, category: 'Tools' },
  { name: 'CI/CD Pipelines', level: 80, category: 'Tools' }
];

export const CATEGORIES = [
  { name: 'Frontend', icon: <Layout className="w-5 h-5" /> },
  { name: 'Backend', icon: <Database className="w-5 h-5" /> },
  { name: 'AI/ML', icon: <Cpu className="w-5 h-5" /> },
  { name: 'Tools', icon: <Code2 className="w-5 h-5" /> }
];
