
import React from 'react';
import { Link } from 'react-router-dom';
import { ACADEMIC_LEVELS, SCHOOL_STATS } from '../constants';
import { ChevronRight, ShieldCheck, Award, Sparkles, BookOpen, Plus, Compass, Pencil } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section with Rich Layered Wallpaper */}
      <section className="relative min-h-[95vh] flex items-center pt-16 noise-bg overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2400" 
            alt="School Campus" 
            className="w-full h-full object-cover brightness-[0.25] scale-105"
          />
          {/* Wallpaper Layer: Geometric Mesh */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.15] mix-blend-overlay"></div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950 via-emerald-900/40 to-transparent"></div>
          
          {/* Animated Glows */}
          <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-emerald-400/5 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500/15 backdrop-blur-2xl border border-emerald-400/20 rounded-full text-emerald-300 text-[10px] font-bold tracking-[0.3em] uppercase mb-8 animate-fade-in">
              <Sparkles size={14} /> Shaping Tomorrow's Leaders
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-8 leading-[1.05] drop-shadow-2xl">
              Excellence <br/><span className="italic text-emerald-400">In Every</span> Step.
            </h1>
            <p className="text-xl md:text-2xl text-emerald-50/80 mb-12 max-w-2xl leading-relaxed font-light">
              Providing a holistic education rooted in discipline and moral integrity in the heart of Apra, Kasoa.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/admissions" className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-[0_20px_50px_rgba(5,150,105,0.4)] hover:shadow-emerald-500/50 transition-all text-center group flex items-center justify-center gap-3">
                Enroll Your Child <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg transition-all text-center">
                Our History
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Icons Background Layer */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
           <Compass className="absolute top-[20%] right-[15%] text-white animate-float" size={120} />
           <Pencil className="absolute bottom-[20%] left-[5%] text-white animate-float" style={{ animationDelay: '2s' }} size={80} />
        </div>
      </section>

      {/* Stats Counter - Floating Wallpaper Box */}
      <section className="relative z-20 -mt-24 pb-24">
        <div className="container mx-auto px-4">
          <div className="glass rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] p-12 md:p-20 grid grid-cols-2 lg:grid-cols-4 gap-12 border border-white/40">
            {SCHOOL_STATS.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <p className="text-5xl md:text-6xl font-serif font-bold text-emerald-900 mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</p>
                <p className="text-emerald-700/50 font-bold uppercase tracking-[0.2em] text-[9px]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome Section with ghosted background wallpaper */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Background Decorative Wallpaper */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none">
           <Plus size={800} className="text-emerald-900 rotate-12" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/5] bg-emerald-50 border-[12px] border-white group">
                <img 
                  src="principal.png" 
                  alt="Principal GHEI" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=1200';
                  }}
                />
              </div>
              {/* Dynamic Glow Wallpaper Effect */}
              <div className="absolute -top-16 -right-16 w-80 h-80 bg-emerald-100 rounded-full -z-0 blur-[100px] opacity-40"></div>
              
              <div className="absolute -bottom-10 -left-10 glass p-10 rounded-[3rem] shadow-2xl z-20 hidden md:block max-w-[320px] border border-white">
                <p className="text-emerald-900 font-serif italic text-xl leading-relaxed">
                  "At GHEI, we don't just teach subjects; we nurture the souls and minds of the next generation."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-1 bg-emerald-500 rounded-full"></div>
                  <p className="text-emerald-600 text-xs font-black uppercase tracking-[0.2em]">Principal's Vision</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-emerald-600 font-black tracking-[0.3em] uppercase text-xs mb-6 block">Legacy of Excellence</span>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-emerald-950 mb-10 leading-tight">Nurturing Leaders Who Serve with Integrity.</h2>
              <p className="text-slate-600 text-xl mb-8 leading-relaxed font-light">
                Located in the serene area of <span className="font-bold text-emerald-700 underline decoration-emerald-200 underline-offset-4">Apra, Kasoa</span>, Green Heights Educational Institute is a beacon of quality education.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-16">
                <div className="flex items-center gap-5 p-6 bg-emerald-50/50 backdrop-blur-sm rounded-[2rem] border border-emerald-100/30 hover:bg-emerald-50 transition-all cursor-default">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg">
                    <ShieldCheck size={28} />
                  </div>
                  <span className="font-bold text-emerald-900 tracking-tight">Safe Environment</span>
                </div>
                <div className="flex items-center gap-5 p-6 bg-emerald-50/50 backdrop-blur-sm rounded-[2rem] border border-emerald-100/30 hover:bg-emerald-50 transition-all cursor-default">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg">
                    <Award size={28} />
                  </div>
                  <span className="font-bold text-emerald-900 tracking-tight">100% BECE Record</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Pathway with Blueprint Wallpaper */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        {/* Background Texture Wallpaper */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-[0.05] pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-emerald-50/50 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-5xl font-serif font-bold text-emerald-950 mb-6">Our Academic Pathway</h2>
            <p className="text-slate-500 text-lg font-light leading-relaxed">
              Tailored learning experiences designed for every developmental stage of your child's growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ACADEMIC_LEVELS.map((level, idx) => (
              <div key={idx} className="glass p-12 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all group hover:-translate-y-3 border border-white flex flex-col h-full overflow-hidden relative">
                {/* Subtle ghosted icon in the background of each card */}
                <div className="absolute -bottom-6 -right-6 text-emerald-900/5 group-hover:text-emerald-900/10 transition-colors pointer-events-none">
                  <BookOpen size={160} />
                </div>

                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-10 ${level.color} shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                  {level.icon}
                </div>
                <h3 className="text-emerald-950 text-2xl font-bold mb-4">{level.title}</h3>
                <p className="text-slate-500 mb-10 leading-relaxed flex-grow font-light">{level.description}</p>
                <Link to="/academics" className="text-emerald-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all tracking-tight">
                  Explore Curriculum <ChevronRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motto Section with Immersive Wallpaper Backdrop */}
      <section className="py-40 bg-emerald-950 text-white relative overflow-hidden noise-bg">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=2000" 
            alt="Library Backdrop" 
            className="w-full h-full object-cover mix-blend-overlay opacity-30"
           />
           {/* Wallpaper Texture overlay */}
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-10"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mb-12 inline-block p-6 rounded-full bg-emerald-400/10 backdrop-blur-3xl border border-emerald-400/20 animate-float">
             <BookOpen className="text-emerald-400" size={60} />
          </div>
          <h2 className="text-6xl md:text-9xl font-serif italic font-bold mb-12 max-w-6xl mx-auto leading-[1] tracking-tight drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            "We Learn To Serve."
          </h2>
          <p className="text-emerald-100/60 text-2xl max-w-3xl mx-auto font-light leading-relaxed tracking-wide">
            Our motto is the heartbeat of Green Heights, guiding every lesson and every interaction.
          </p>
        </div>
        
        {/* Abstract Background Wallpaper Lights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-emerald-600 rounded-full blur-[200px]"></div>
          <div className="absolute bottom-0 left-0 w-[1000px] h-[1000px] bg-emerald-400 rounded-full blur-[200px]"></div>
        </div>
      </section>

      {/* CTA Section with Blueprint Wallpaper Container */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="bg-slate-950 rounded-[5rem] p-16 md:p-32 relative overflow-hidden shadow-[0_80px_100px_-30px_rgba(6,78,59,0.3)] text-center md:text-left noise-bg">
            {/* Themed Wallpaper Background for CTA */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2000" 
                alt="Collaboration" 
                className="w-full h-full object-cover grayscale brightness-50"
              />
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/blueprint.png')] opacity-20"></div>
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
              <div className="lg:w-2/3">
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-10 leading-[1.1]">Give Your Child the <br/><span className="text-emerald-400">GHEI Advantage.</span></h2>
                <p className="text-slate-400 text-2xl mb-0 max-w-xl font-light leading-relaxed">
                  Admissions are currently open for the 2026/2027 academic year. 
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
                <Link to="/admissions" className="bg-emerald-600 hover:bg-emerald-500 text-white px-12 py-6 rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-emerald-900/40 hover:-translate-y-1 active:scale-95 text-center">
                  Apply Now
                </Link>
                <Link to="/contact" className="bg-white/5 hover:bg-white/10 text-white border border-white/20 px-12 py-6 rounded-2xl font-bold text-xl transition-all backdrop-blur-xl text-center">
                  Contact Us
                </Link>
              </div>
            </div>
            {/* Focal Glow */}
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_50%,rgba(52,211,153,0.15),transparent_60%)]"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
