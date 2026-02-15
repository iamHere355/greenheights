
import React, { useState, useEffect } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { GalleryItem } from '../types';
import { Loader2, Camera } from 'lucide-react';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [filter, setFilter] = useState<'all' | 'learning' | 'events' | 'sports' | 'culture'>('all');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // In the future, you could fetch these from a JSON file in your 'public' folder.
    setItems(GALLERY_ITEMS);
  }, []);

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.category === filter);

  return (
    <div className="bg-white pb-24">
      {/* Header with Background Pattern */}
      <section className="bg-emerald-900 text-white py-24 relative overflow-hidden noise-bg">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10 pointer-events-none"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-emerald-500/30">
            <Camera className="text-emerald-300" size={32} />
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 tracking-tight">Our Gallery</h1>
          <p className="text-emerald-200 text-xl max-w-2xl mx-auto font-light">
            Visual highlights of our students' journey through academic and social excellence.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-12 bg-slate-50 sticky top-[72px] md:top-[88px] z-40 border-b border-slate-200 backdrop-blur-md bg-white/80">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {['all', 'learning', 'events', 'sports', 'culture'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-8 py-3 rounded-2xl font-bold capitalize transition-all text-sm tracking-widest ${
                  filter === cat 
                    ? 'bg-emerald-900 text-white shadow-xl shadow-emerald-900/20' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:bg-emerald-50 hover:border-emerald-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex flex-col items-center py-40">
              <Loader2 className="animate-spin text-emerald-600 mb-4" size={48} />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Developing snapshots...</p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {filteredItems.map((item, idx) => (
                <div 
                  key={idx} 
                  className="relative group overflow-hidden rounded-[3rem] shadow-sm hover:shadow-2xl transition-all cursor-pointer border border-slate-100 bg-slate-50"
                >
                  <img 
                    src={item.url} 
                    alt={item.caption}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-10">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-3">{item.category}</p>
                      <h3 className="text-white text-2xl font-serif font-bold leading-tight">{item.caption}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredItems.length === 0 && !loading && (
            <div className="text-center py-40 bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200">
              <Camera size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500 font-serif italic text-xl">No photos found in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
