
import React from 'react';
import { CORE_VALUES } from '../constants';
import { Target, Eye, Quote, History, Plus } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Page Header with Wallpaper */}
      <section className="bg-emerald-950 text-white py-32 relative overflow-hidden noise-bg">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=2000" 
            alt="Students background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">Our Story & Mission</h1>
          <p className="text-emerald-200 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Founded in 2019 to nurture academically excellent and morally upright citizens in Kasoa.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-emerald-950/50 to-emerald-950"></div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Plus Pattern */}
        <div className="absolute top-1/4 left-0 p-10 opacity-[0.03] pointer-events-none">
          <Plus size={400} className="text-emerald-900" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-6">
                <History size={16} /> The GHEI Journey
              </div>
              <h2 className="text-5xl font-serif font-bold text-emerald-950 mb-8 leading-tight">A Vision for Holistic Excellence.</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed font-light">
                <div className="flex items-center gap-6 mb-10 p-8 bg-emerald-50/80 backdrop-blur-sm rounded-[2.5rem] border border-emerald-100/50 shadow-sm">
                  <div>
                    <p className="text-emerald-900 font-bold text-2xl">Established 2019</p>
                    <p className="text-emerald-600 font-serif italic text-xl">"We Learn To Serve"</p>
                  </div>
                </div>
                <p>
                  Green Heights Educational Institute was established in <span className="font-bold text-emerald-700">2019</span> with a clear mission: to provide quality, affordable and holistic education to children in Apra, Kasoa and surrounding communities.
                </p>
                <p>
                  From humble beginnings, we have grown into a respected institution known for discipline, strong academics and nurturing care. We understood that the community needed a school that didn't just teach for grades, but for character.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="rounded-[3rem] overflow-hidden shadow-[0_50px_80px_-20px_rgba(0,0,0,0.2)] bg-emerald-50 group border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1577891729319-810fd932165e?auto=format&fit=crop&q=80&w=1200" 
                  alt="GHEI Students Learning" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-emerald-900/95 backdrop-blur-md text-white p-10 rounded-[2.5rem] shadow-2xl max-w-sm hidden md:block border border-emerald-800">
                <Quote className="text-emerald-400 mb-4" size={40} />
                <p className="italic text-xl font-serif leading-relaxed">"We strive to be more than a school; we are a second home for our learners."</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-8 h-0.5 bg-emerald-500"></div>
                  <p className="font-bold text-sm uppercase tracking-widest text-emerald-400">Head of School</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission with Textured background */}
      <section className="py-32 bg-slate-100/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-[0.05] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="glass p-12 md:p-16 rounded-[3rem] shadow-sm border border-white flex flex-col items-center text-center group hover:shadow-2xl transition-all duration-500">
              <div className="w-24 h-24 bg-emerald-100 text-emerald-700 rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                <Eye size={48} />
              </div>
              <h2 className="text-4xl font-serif font-bold text-emerald-950 mb-8">Our Vision</h2>
              <p className="text-slate-500 text-2xl leading-relaxed italic font-light">
                "To be a leading educational institution in Kasoa that produces academically excellent, morally upright and socially responsible citizens."
              </p>
            </div>
            
            <div className="glass p-12 md:p-16 rounded-[3rem] shadow-sm border border-white flex flex-col items-center text-center group hover:shadow-2xl transition-all duration-500">
              <div className="w-24 h-24 bg-emerald-900 text-white rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
                <Target size={48} />
              </div>
              <h2 className="text-4xl font-serif font-bold text-emerald-950 mb-8">Our Mission</h2>
              <p className="text-slate-500 text-2xl leading-relaxed font-light">
                "To provide quality education in a disciplined and caring environment that nurtures intellectual growth, leadership skills and character development."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
