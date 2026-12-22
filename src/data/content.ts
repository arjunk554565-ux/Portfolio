import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Braces,
  Code2,
  Database,
  Gem,
  LayoutTemplate,
  LifeBuoy,
  Lightbulb,
  Megaphone,
  Monitor,
  Palette,
  PenTool,
  Rocket,
  Smartphone,
  Sparkles,
  Terminal,
  Layers,
} from 'lucide-react';

export const WHATSAPP_URL =
  'https://wa.me/919580367662?text=Hi%20Arjun,%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.';

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_MARQUEE = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'C++',
  'SQL',
  'UI Design',
  'Graphic Design',
];

export const STATS = [
  { value: 7, suffix: '+', label: 'Projects' },
  { value: 5, suffix: '+', label: 'Services' },
  { value: 100, suffix: '%', label: 'Dedication to Learning' },
];

export const ABOUT_CARDS: { title: string; text: string; icon: LucideIcon; index: string }[] = [
  {
    index: '01',
    title: 'Creativity with Purpose',
    text: 'Every visual and interaction starts with a clear reason to exist.',
    icon: Lightbulb,
  },
  {
    index: '02',
    title: 'Learning by Doing',
    text: 'I grow by building, testing and improving real projects.',
    icon: BookOpen,
  },
  {
    index: '03',
    title: 'Quality over Quantity',
    text: 'Fewer things, finished with more care and attention to detail.',
    icon: Gem,
  },
];

export const APPROACH_ITEMS = [
  'Creativity with purpose',
  'Learning through practical experience',
  'Quality over quantity',
  'Continuous improvement',
  'Turning ideas into reality',
  'Building solutions that create value',
];

export const EDUCATION = [
  {
    degree: 'B.Tech - Computer Science & Engineering',
    institute: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    meta: '2nd Year',
    status: 'Currently Pursuing',
    current: true,
  },
  {
    degree: 'Diploma - Computer Science & Engineering',
    institute: 'Government Polytechnic, Chapan, Sonbhadra, Uttar Pradesh',
    meta: 'Diploma',
    status: 'Completed 2026',
    current: false,
  },
];

export type SkillCategory =
  | 'Web Development'
  | 'Programming & Database'
  | 'Creative & Design'
  | 'Other';

export const SKILL_CATEGORIES: { key: 'All' | SkillCategory; label: string }[] = [
  { key: 'All', label: 'All Skills' },
  { key: 'Web Development', label: 'Web Development' },
  { key: 'Programming & Database', label: 'Programming & Database' },
  { key: 'Creative & Design', label: 'Creative & Design' },
  { key: 'Other', label: 'Other' },
];

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
  icon: LucideIcon;
  note?: string;
}

export const SKILLS: Skill[] = [
  { name: 'HTML5', level: 90, category: 'Web Development', icon: Code2 },
  { name: 'CSS3', level: 86, category: 'Web Development', icon: Palette },
  { name: 'JavaScript', level: 64, category: 'Web Development', icon: Braces, note: 'Beginner' },
  { name: 'C++', level: 76, category: 'Programming & Database', icon: Terminal },
  { name: 'SQL', level: 72, category: 'Programming & Database', icon: Database },
  { name: 'Website Design', level: 90, category: 'Creative & Design', icon: LayoutTemplate },
  { name: 'Responsive Web Design', level: 86, category: 'Creative & Design', icon: Smartphone },
  { name: 'UI Design', level: 84, category: 'Creative & Design', icon: Layers },
  { name: 'Graphic Design', level: 82, category: 'Creative & Design', icon: PenTool },
  { name: 'Visual Creativity', level: 88, category: 'Creative & Design', icon: Sparkles },
  { name: 'Content Creation', level: 80, category: 'Creative & Design', icon: Megaphone },
  { name: 'Creative Problem Solving', level: 86, category: 'Other', icon: Lightbulb },
  { name: 'Technical Support', level: 82, category: 'Other', icon: LifeBuoy },
  { name: 'Research & Learning', level: 88, category: 'Other', icon: BookOpen },
  { name: 'Project Development', level: 78, category: 'Other', icon: Rocket },
];

export interface Service {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  span: string;
  featured?: boolean;
}

export const SERVICES: Service[] = [
  {
    number: '01',
    title: 'Web Design & Development',
    description: 'Creating modern, responsive, and user-friendly websites.',
    icon: Code2,
    span: 'md:col-span-7',
    featured: true,
  },
  {
    number: '02',
    title: 'Frontend Development',
    description: 'Building interactive and visually engaging web interfaces.',
    icon: Monitor,
    span: 'md:col-span-5',
    featured: true,
  },
  {
    number: '03',
    title: 'Graphic Design',
    description: 'Creating creative visual designs and digital branding materials.',
    icon: PenTool,
    span: 'md:col-span-4',
  },
  {
    number: '04',
    title: 'Content Creation',
    description: 'Developing engaging digital content for online platforms.',
    icon: Megaphone,
    span: 'md:col-span-4',
  },
  {
    number: '05',
    title: 'Technical Support',
    description: 'Helping individuals and businesses with technology-related solutions.',
    icon: LifeBuoy,
    span: 'md:col-span-4',
  },
];

export const INTERESTS = [
  'Modern Web Technologies',
  'Artificial Intelligence',
  'Software Development',
  'Creative Digital Experiences',
  'Entrepreneurship',
  'Innovative Technology Solutions',
];

export const CONTACT = {
  email: 'Arjunk840095@gmail.com',
  phoneDisplay: '+91 95803 67662',
  phoneHref: 'tel:+919580367662',
  whatsapp: WHATSAPP_URL,
  github: 'https://github.com/arjunkumar20-kd/',
  githubLabel: 'github.com/arjunkumar20-kd/',
  linkedin: 'https://www.linkedin.com/in/arjun-kumar-05055930b',
  linkedinLabel: 'linkedin.com/in/arjun-kumar-05055930b',
  instagram: 'https://www.instagram.com/your_arjun_7x._/',
  instagramLabel: 'instagram.com/your_arjun_7x._/',
  location: 'Mirzapur, Uttar Pradesh, India',
};

const GITHUB_PROFILE = CONTACT.github;

export type ProjectArtwork =
  | 'portfolio'
  | 'beyond'
  | 'gtg'
  | 'resume'
  | 'vayu'
  | 'landing'
  | 'js';

export type ProjectSize = 'feature' | 'wide' | 'tall' | 'medium' | 'small';

export interface Project {
  number: string;
  title: string;
  category: string;
  summary: string;
  story: string;
  tech: string[];
  viewUrl: string;
  githubUrl: string;
  size: ProjectSize;
  span: string;
  artwork: ProjectArtwork;
}

export const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'Personal Portfolio',
    category: 'Identity · Web Design',
    summary: 'Personal digital portfolio showcasing identity, skills, services and creative work.',
    story:
      'A digital home built to introduce who I am, what I do and how I think. Every section is designed to turn a quick visit into a real conversation.',
    tech: ['React', 'Tailwind CSS', 'GSAP', 'Lenis'],
    viewUrl: 'https://github.com/arjunkumar20-kd/Portfolio',
    githubUrl: 'https://github.com/arjunkumar20-kd/Portfolio',
    size: 'feature',
    span: 'lg:col-span-7 lg:row-span-2',
    artwork: 'portfolio',
  },
  {
    number: '02',
    title: 'BEYOND THE SCREEN',
    category: 'Experimental · Motion',
    summary:
      'Experimental web experience focused on immersive visual design, animations and modern frontend technologies.',
    story:
      'An experimental playground for motion, depth and visual storytelling — exploring how far the browser can go when design meets imagination.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    viewUrl: GITHUB_PROFILE,
    githubUrl: GITHUB_PROFILE,
    size: 'wide',
    span: 'lg:col-span-5',
    artwork: 'beyond',
  },
  {
    number: '03',
    title: 'GET TO GROW (GtoG)',
    category: 'Technology · Growth',
    summary: 'Technology-oriented project exploring digital solutions for personal and professional growth.',
    story:
      'A concept built around one idea: technology should help people move forward. GtoG explores digital tools for learning and growth.',
    tech: ['Web Design', 'UI Design', 'JavaScript', 'Product Thinking'],
    viewUrl: GITHUB_PROFILE,
    githubUrl: GITHUB_PROFILE,
    size: 'wide',
    span: 'lg:col-span-5',
    artwork: 'gtg',
  },
  {
    number: '04',
    title: 'ResumeRadar',
    category: 'AI Concept · Career',
    summary: 'AI-oriented resume and ATS optimization platform concept to help job seekers improve resumes.',
    story:
      'A concept for job seekers who want their resume to be read, not filtered out. ResumeRadar explores AI-assisted resume feedback and ATS-friendly improvements.',
    tech: ['AI Concepts', 'UI/UX Design', 'Web Development', 'ATS Logic'],
    viewUrl: GITHUB_PROFILE,
    githubUrl: GITHUB_PROFILE,
    size: 'tall',
    span: 'lg:col-span-5 lg:row-span-2',
    artwork: 'resume',
  },
  {
    number: '05',
    title: 'VayuPulse',
    category: 'Experimental · Digital Experience',
    summary: 'Experimental technology project exploring modern digital experiences.',
    story:
      'An experimental concept inspired by flow and movement, exploring modern visuals, rhythm and interaction.',
    tech: ['Creative Development', 'Animation', 'UI Design', 'JavaScript'],
    viewUrl: GITHUB_PROFILE,
    githubUrl: GITHUB_PROFILE,
    size: 'medium',
    span: 'lg:col-span-4',
    artwork: 'vayu',
  },
  {
    number: '06',
    title: 'Responsive Landing Pages',
    category: 'Web Design · Responsive',
    summary: 'Creative and responsive website landing page designs.',
    story:
      'A collection of landing page designs built to look sharp on every screen. Each pairs clear hierarchy with motion and a clear message.',
    tech: ['HTML5', 'CSS3', 'Responsive Design', 'UI Design'],
    viewUrl: GITHUB_PROFILE,
    githubUrl: GITHUB_PROFILE,
    size: 'small',
    span: 'lg:col-span-3',
    artwork: 'landing',
  },
  {
    number: '07',
    title: 'JavaScript Mini Projects',
    category: 'JavaScript · Practice',
    summary: 'Small projects developed while learning and practicing JavaScript.',
    story:
      'Small builds, real lessons. A growing set of JavaScript experiments made to practice logic, DOM interaction and clean front-end thinking.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'DOM'],
    viewUrl: 'https://github.com/arjunkumar20-kd/All_js_Project',
    githubUrl: 'https://github.com/arjunkumar20-kd/All_js_Project',
    size: 'medium',
    span: 'lg:col-span-7',
    artwork: 'js',
  },
];
