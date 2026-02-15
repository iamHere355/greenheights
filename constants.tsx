
import { NavItem, AcademicLevel, CoreValue, NewsItem, GalleryItem } from './types';

/** 
 * NAVIGATION LINKS
 * To change a link name, edit the 'label'.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About GHEI', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'News', path: '/news' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const ACADEMIC_LEVELS: AcademicLevel[] = [
  { 
    title: 'Creche', 
    description: 'A nurturing and safe environment where toddlers begin their journey of exploration and social interaction.', 
    icon: '👶',
    color: 'bg-rose-100 text-rose-700'
  },
  { 
    title: 'Nursery', 
    description: 'Focusing on early literacy, phonics, and creative play to build a strong foundational love for learning.', 
    icon: '✨',
    color: 'bg-amber-100 text-amber-700'
  },
  { 
    title: 'Kindergarten', 
    description: 'Transitioning to structured learning with emphasis on numeracy, environmental studies, and social skills.', 
    icon: '🌱',
    color: 'bg-emerald-100 text-emerald-700'
  },
  { 
    title: 'Primary School', 
    description: 'Comprehensive GES curriculum covering Core Subjects, ICT, and Creative Arts from Basic 1 to 6.', 
    icon: '📚',
    color: 'bg-blue-100 text-blue-700'
  },
  { 
    title: 'Junior High School', 
    description: 'Rigorous preparation for the BECE with specialized teachers and leadership development programs.', 
    icon: '🎓',
    color: 'bg-indigo-100 text-indigo-700'
  },
];

export const CORE_VALUES: CoreValue[] = [
  { title: 'Excellence', description: 'We push our learners to achieve their maximum potential.' },
  { title: 'Discipline', description: 'Self-control is the cornerstone of our school.' },
  { title: 'Integrity', description: 'We teach the value of being honest.' },
  { title: 'Respect', description: 'Fostering a culture of mutual respect.' },
  { title: 'Service', description: 'We learn so that we may better serve others.' },
  { title: 'Responsibility', description: 'Encouraging students to take ownership.' },
];

export const SCHOOL_STATS = [
  { label: 'Years of Excellence', value: '5+' },
  { label: 'Enrolled Students', value: '450+' },
  { label: 'Dedicated Staff', value: '45+' },
  { label: 'BECE Pass Rate', value: '100%' },
];

/**
 * NEWS & ANNOUNCEMENTS SECTION
 * --- EDIT HERE TO ADD NEW NEWS ---
 * 1. Copy an existing block (from { to },)
 * 2. Paste it above the first one.
 * 3. Update the text inside the quotes.
 */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '3',
    title: 'New Sports Complex Upgrade',
    date: 'March 01, 2026',
    category: 'Infrastructure',
    summary: 'We are expanding our sports facilities to include a multi-purpose court for basketball and volleyball.'
  },
  {
    id: '2',
    title: 'Inaugural Science & ICT Fair',
    date: 'February 15, 2026',
    category: 'Events',
    summary: 'Our students will showcase innovative projects in technology and engineering.'
  },
  {
    id: '1',
    title: 'Term 2 Academic Calendar Released',
    date: 'January 10, 2026',
    category: 'Academic',
    summary: 'Important dates for the upcoming term, including midterm breaks and schedules.'
  }
];

/**
 * PHOTO GALLERY SECTION
 * --- EDIT HERE TO ADD NEW PHOTOS ---
 * You can use links from Unsplash, Google Photos (Direct Link), or your own hosting.
 * Categories: 'learning', 'events', 'sports', 'culture'
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200', caption: 'Focused Science Exploration', category: 'learning' },
  { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200', caption: 'Creative Play & Discovery', category: 'learning' },
  { url: 'https://images.unsplash.com/photo-1491433594434-911a5404b46c?auto=format&fit=crop&q=80&w=1200', caption: 'Annual Cultural Festival', category: 'culture' },
  { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200', caption: 'Library Reading Hour', category: 'learning' },
  { url: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80&w=1200', caption: 'Inter-House Sports Meet', category: 'sports' },
  { url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200', caption: 'ICT & Robotics Laboratory', category: 'learning' },
];
