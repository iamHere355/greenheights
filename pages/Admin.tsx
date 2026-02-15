
import React, { useState, useEffect } from 'react';
import { NEWS_ITEMS, GALLERY_ITEMS } from '../constants';
import { NewsItem, GalleryItem } from '../types';
import { 
  Lock, LayoutDashboard, Newspaper, Image as ImageIcon, 
  Plus, Trash2, Save, Download, LogOut, CheckCircle, Copy 
} from 'lucide-react';

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'news' | 'gallery'>('news');
  const [loginError, setLoginError] = useState('');

  // Local state for editing
  const [news, setNews] = useState<NewsItem[]>(NEWS_ITEMS);
  const [gallery, setGallery] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [showCopyModal, setShowCopyModal] = useState(false);

  // Form states
  const [newNews, setNewNews] = useState<Omit<NewsItem, 'id'>>({
    title: '', date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
    category: 'Academic', summary: ''
  });
  const [newPhoto, setNewPhoto] = useState<GalleryItem>({
    url: '', caption: '', category: 'learning'
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'GHEI-2026') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Incorrect Access Code. Please check with the administrator.');
    }
  };

  const addNews = () => {
    if (!newNews.title || !newNews.summary) return;
    const item: NewsItem = { ...newNews, id: Date.now().toString() };
    setNews([item, ...news]);
    setNewNews({ ...newNews, title: '', summary: '' });
  };

  const deleteNews = (id: string) => {
    setNews(news.filter(n => n.id !== id));
  };

  const addPhoto = () => {
    if (!newPhoto.url || !newPhoto.caption) return;
    setGallery([newPhoto, ...gallery]);
    setNewPhoto({ url: '', caption: '', category: 'learning' });
  };

  const deletePhoto = (index: number) => {
    setGallery(gallery.filter((_, i) => i !== index));
  };

  const generateCode = () => {
    const newsCode = JSON.stringify(news, null, 2);
    const galleryCode = JSON.stringify(gallery, null, 2);
    
    return `/**
 * UPDATED SITE CONFIGURATION
 * Copy all the text below and replace the content of 'constants.tsx'
 */

import { NavItem, AcademicLevel, CoreValue, NewsItem, GalleryItem } from './types';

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
  { title: 'Creche', description: 'A nurturing and safe environment where toddlers begin their journey...', icon: '👶', color: 'bg-rose-100 text-rose-700' },
  { title: 'Nursery', description: 'Focusing on early literacy, phonics, and creative play...', icon: '✨', color: 'bg-amber-100 text-amber-700' },
  { title: 'Kindergarten', description: 'Transitioning to structured learning with emphasis on numeracy...', icon: '🌱', color: 'bg-emerald-100 text-emerald-700' },
  { title: 'Primary School', description: 'Comprehensive GES curriculum covering Core Subjects...', icon: '📚', color: 'bg-blue-100 text-blue-700' },
  { title: 'Junior High School', description: 'Rigorous preparation for the BECE with specialized teachers...', icon: '🎓', color: 'bg-indigo-100 text-indigo-700' },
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

export const NEWS_ITEMS: NewsItem[] = ${newsCode};

export const GALLERY_ITEMS: GalleryItem[] = ${galleryCode};
`;
  };

  const copyToClipboard = () => {
    const code = generateCode();
    navigator.clipboard.writeText(code);
    alert('Code copied! Now go to GitHub, open constants.tsx, and paste this in.');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[3rem] p-10 md:p-16 shadow-2xl text-center">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Lock size={40} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-2">School Admin</h1>
          <p className="text-slate-500 mb-8">Enter access code to manage school content.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Access Code" 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none text-center text-lg font-bold tracking-widest"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {loginError && <p className="text-red-500 text-sm font-bold">{loginError}</p>}
            <button className="w-full py-4 bg-emerald-700 text-white font-bold rounded-2xl shadow-xl hover:bg-emerald-800 transition-all">
              Login to Dashboard
            </button>
          </form>
          <p className="mt-8 text-[10px] text-slate-400 uppercase tracking-widest">Green Heights Educational Institute</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 bg-emerald-950 text-white flex flex-col shrink-0">
        <div className="p-6 mb-10 hidden md:block">
          <h2 className="text-xl font-serif font-bold tracking-tight">GHEI Admin</h2>
          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Management Suite</p>
        </div>
        
        <nav className="flex-grow">
          <button 
            onClick={() => setActiveTab('news')}
            className={`w-full p-6 flex items-center gap-4 transition-colors ${activeTab === 'news' ? 'bg-emerald-800 text-emerald-300' : 'hover:bg-emerald-900/50 text-emerald-100/50'}`}
          >
            <Newspaper size={24} />
            <span className="hidden md:block font-bold">News & Events</span>
          </button>
          <button 
            onClick={() => setActiveTab('gallery')}
            className={`w-full p-6 flex items-center gap-4 transition-colors ${activeTab === 'gallery' ? 'bg-emerald-800 text-emerald-300' : 'hover:bg-emerald-900/50 text-emerald-100/50'}`}
          >
            <ImageIcon size={24} />
            <span className="hidden md:block font-bold">Photo Gallery</span>
          </button>
        </nav>

        <button 
          onClick={() => setIsAuthenticated(false)}
          className="p-6 flex items-center gap-4 text-emerald-100/30 hover:text-white transition-colors"
        >
          <LogOut size={24} />
          <span className="hidden md:block font-bold">Logout</span>
        </button>
      </aside>

      {/* Content Area */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto max-h-screen">
        <div className="max-w-5xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-serif font-bold text-emerald-950">
                {activeTab === 'news' ? 'Manage News' : 'Manage Gallery'}
              </h1>
              <p className="text-slate-500">Update the website content effortlessly.</p>
            </div>
            
            <button 
              onClick={() => setShowCopyModal(true)}
              className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl hover:bg-emerald-500 transition-all active:scale-95"
            >
              <Save size={20} /> Publish Changes
            </button>
          </header>

          {activeTab === 'news' ? (
            <div className="space-y-8">
              {/* Add News Form */}
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Plus className="text-emerald-600" /> New Announcement
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Headline</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Annual Sports Day 2026"
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                      value={newNews.title}
                      onChange={(e) => setNewNews({...newNews, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</label>
                    <select 
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                      value={newNews.category}
                      onChange={(e) => setNewNews({...newNews, category: e.target.value})}
                    >
                      <option>Academic</option>
                      <option>Events</option>
                      <option>Infrastructure</option>
                      <option>Community</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Summary / Details</label>
                  <textarea 
                    rows={3}
                    placeholder="Briefly describe the event or news..."
                    className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                    value={newNews.summary}
                    onChange={(e) => setNewNews({...newNews, summary: e.target.value})}
                  />
                </div>
                <button 
                  onClick={addNews}
                  className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition-colors"
                >
                  Add News Item
                </button>
              </div>

              {/* News List */}
              <div className="grid grid-cols-1 gap-4">
                {news.map(item => (
                  <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex justify-between items-center group">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
                        <Newspaper size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-950">{item.title}</h4>
                        <p className="text-xs text-slate-400 uppercase tracking-widest">{item.date} • {item.category}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteNews(item.id)}
                      className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Add Photo Form */}
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Plus className="text-emerald-600" /> Upload New Memory
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Image URL</label>
                    <input 
                      type="text" 
                      placeholder="Paste image link here..."
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                      value={newPhoto.url}
                      onChange={(e) => setNewPhoto({...newPhoto, url: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</label>
                    <select 
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                      value={newPhoto.category}
                      onChange={(e) => setNewPhoto({...newPhoto, category: e.target.value as any})}
                    >
                      <option value="learning">Learning</option>
                      <option value="events">Events</option>
                      <option value="sports">Sports</option>
                      <option value="culture">Culture</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Description / Caption</label>
                  <input 
                    type="text" 
                    placeholder="Describe the photo..."
                    className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                    value={newPhoto.caption}
                    onChange={(e) => setNewPhoto({...newPhoto, caption: e.target.value})}
                  />
                </div>
                <button 
                  onClick={addPhoto}
                  className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition-colors"
                >
                  Add Photo to Gallery
                </button>
              </div>

              {/* Photo Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {gallery.map((item, idx) => (
                  <div key={idx} className="relative group rounded-3xl overflow-hidden aspect-square shadow-sm border border-slate-100">
                    <img src={item.url} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                      <button 
                        onClick={() => deletePhoto(idx)}
                        className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Sync Modal */}
      {showCopyModal && (
        <div className="fixed inset-0 z-[100] bg-emerald-950/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] p-10 md:p-16 shadow-2xl relative">
            <button 
              onClick={() => setShowCopyModal(false)}
              className="absolute top-8 right-8 text-slate-400 hover:text-emerald-950"
            >
              <LogOut size={24} />
            </button>
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} />
              </div>
              <h2 className="text-3xl font-serif font-bold text-emerald-950 mb-2">Ready to Publish</h2>
              <p className="text-slate-500">Follow these 3 simple steps to update your website.</p>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-emerald-900 text-white rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                <p className="text-slate-600">Click the <b>"Copy System Code"</b> button below.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-emerald-900 text-white rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                <p className="text-slate-600">Open your <b>GitHub</b> project and find the file named <b>constants.tsx</b>.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-emerald-900 text-white rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                <p className="text-slate-600">Delete everything in that file, <b>Paste</b> what you copied, and save!</p>
              </div>
            </div>

            <button 
              onClick={copyToClipboard}
              className="w-full py-5 bg-emerald-700 text-white font-bold rounded-2xl shadow-xl hover:bg-emerald-800 transition-all flex items-center justify-center gap-2"
            >
              <Copy size={20} /> Copy System Code
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
