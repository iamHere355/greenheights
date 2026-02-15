
import React, { useState, useEffect } from 'react';
import { NEWS_ITEMS } from '../constants';
import { Calendar, Tag, ArrowRight, Plus, Loader2 } from 'lucide-react';
import { NewsItem } from '../types';

const News: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>(NEWS_ITEMS);
  const [loading, setLoading] = useState(false);

  // This effect is "future-proof". If you host a file named 'news.json' in your public folder,
  // the site can be set to load that automatically.
  useEffect(() => {
    // Logic for remote fetching could go here in the future.
    // For now, it uses the high-quality constants we've set up.
    setNews(NEWS_ITEMS);
  }, []);

  const newsImages = [
    'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800'
  ];

  return (
    <div className="bg-slate-50 pb-24 relative overflow-hidden">
      {/* Background Dots */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.1] pointer-events-none"></div>

      {/* Header */}
      <section className="bg-emerald-900 text-white py-24 relative overflow-hidden noise-bg">
        <div className="absolute inset-0 opacity-10 pointer-events-none grayscale">
          <img 
            src="https://images.unsplash.com/photo-1504173010664-32509aeebb62?auto=format&fit=crop&q=80&w=2000" 
            alt="Announcements" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 tracking-tight">News & Events</h1>
          <p className="text-emerald-200 text-xl max-w-2xl mx-auto font-light">
            The latest updates and upcoming highlights from our campus.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* News Grid */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex flex-col items-center py-20">
              <Loader2 className="animate-spin text-emerald-600 mb-4" size={48} />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading latest updates...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {news.map((item, idx) => (
                <article key={item.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all group flex flex-col border border-slate-100">
                  <div className="h-64 bg-emerald-50 relative overflow-hidden">
                    <img 
                      src={newsImages[idx % newsImages.length]} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-emerald-800 flex items-center gap-1 shadow-lg uppercase tracking-widest border border-emerald-100">
                      <Tag size={12} /> {item.category}
                    </div>
                  </div>
                  <div className="p-8 flex-grow">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
                      <Calendar size={14} className="text-emerald-500" /> {item.date}
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-emerald-950 mb-4 leading-tight group-hover:text-emerald-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-8 line-clamp-3 font-light">
                      {item.summary}
                    </p>
                    <button className="text-emerald-700 font-bold flex items-center gap-2 mt-auto group-hover:gap-4 transition-all uppercase text-[10px] tracking-[0.2em] border-b-2 border-emerald-700/20 pb-1">
                      Read More <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
          
          <div className="mt-20 p-12 md:p-20 bg-emerald-900 rounded-[4rem] text-center border border-emerald-800 shadow-3xl text-white relative overflow-hidden noise-bg">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <Plus size={400} className="text-white rotate-45 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="relative z-10">
              <h3 className="text-4xl font-serif font-bold mb-4">Stay Informed</h3>
              <p className="text-emerald-100/70 mb-10 max-w-xl mx-auto font-light">Follow our official pages for real-time announcements.</p>
              <div className="flex justify-center gap-6 flex-wrap">
                <a href="#" className="bg-white text-emerald-900 px-10 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform">Facebook</a>
                <a href="#" className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform border border-emerald-500">Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
