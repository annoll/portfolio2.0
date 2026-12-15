// src/data/techStack.ts
import { TechCategory } from '@/app/types/index';

export const techCategories: TechCategory[] = [
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    skills: [
      { name: 'TypeScript', iconName: 'typescript' },
      { name: 'JavaScript', iconName: 'javascript' },
      { name: 'HTML5', iconName: 'html5' },
      { name: 'CSS3', iconName: 'css3' },
      { name: 'React Native', iconName: 'react' },
      { name: 'Expo', iconName: 'expo' },
      { name: 'Next.js (App Router)', iconName: 'nextjs' },
      { name: 'Tailwind CSS', iconName: 'tailwind' },
      { name: 'NativeWind', iconName: 'nativewind' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    skills: [
      { name: 'PHP', iconName: 'php' },
      { name: 'Laravel', iconName: 'laravel' },
      { name: 'SQLite', iconName: 'sqlite' },
      { name: 'Dexie.js', iconName: 'dexie' },
      { name: 'MySQL', iconName: 'mysql' },
      
    ],
  },
  {
    id: 'tools-ecosystem',
    title: 'Tools & Ecosystem',
    skills: [
      { name: 'Git', iconName: 'git' },
      { name: 'GitHub', iconName: 'githubBrand' },
      { name: 'Python', iconName: 'python' },
      { name: 'Canva', iconName: 'canva' },
      { name: 'Vercel', iconName: 'vercel' },
      { name: 'Leaflet.js', iconName: 'leaflet' },
    ],
  },
];