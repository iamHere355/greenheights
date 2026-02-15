
export interface NavItem {
  label: string;
  path: string;
}

export interface AcademicLevel {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
}

export interface GalleryItem {
  url: string;
  caption: string;
  category: 'learning' | 'events' | 'sports' | 'culture';
}
