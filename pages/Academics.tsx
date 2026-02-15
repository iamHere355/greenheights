
import React from 'react';
import { BookOpen, Monitor, Atom, Globe, Palette, Languages, Heart, Users, Plus } from 'lucide-react';

const Academics: React.FC = () => {
  const subjects = [
    { name: 'English Language', icon: <Languages size={24} />, color: 'bg-blue-100 text-blue-700' },
    { name: 'Mathematics', icon: <BookOpen size={24} />, color: 'bg-indigo-100 text-indigo-700' },
    { name: 'Science', icon: <Atom size={24} />, color: 'bg-cyan-100 text-cyan-700' },
    { name: 'Social Studies', icon: <Globe size={24} />, color: 'bg-emerald-100 text-emerald-700' },
    { name: 'ICT', icon: <Monitor size={24} />, color: 'bg-slate-100 text-slate-700' },
    { name: 'Creative Arts', icon: <Palette size={24} />, color: 'bg-pink-100 text-pink-700' },
    { name: 'Religious & Moral Ed.', icon: <Heart size={24} />, color: 'bg-red-100 text-red-700' },
    { name: 'Ghanaian Language', icon: <Users size={24} />, color: 'bg-orange-100 text-orange-700' },
  ];

  return (
    <div className="bg-white pb-32">
      {/* Dynamic Header Wallpaper */}
      <section className="bg-emerald-950 text-white py-32 relative overflow-hidden noise-bg">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=2000" 
            alt="Academic background" 
            className="w-full h-full object-cover opacity-10 grayscale"
          />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/mathematics.png')] opacity-10 pointer-events-none"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 tracking-tight">Academic Excellence</h1>
          <p className="text-emerald-200 text-2xl max-w-3xl mx-auto font-light leading-relaxed">
            A high-standard curriculum designed to prepare learners for BECE success and global challenges.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Intro Section with Patterned Background */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-1/4 left-0 p-20 opacity-[0.03] pointer-events-none">
           <Plus size={400} className="text-emerald-900" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24">
              <span className="text-emerald-600 font-black tracking-[0.3em] uppercase text-xs mb-6 block">Our Standards</span>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-emerald-950 mb-10">Standardized Curriculum</h2>
              <p className="text-slate-500 text-2xl leading-relaxed max-w-4xl mx-auto font-light">
                Our curriculum strictly adheres to <span className="text-emerald-700 font-bold italic">Ghana Education Service (GES)</span> standards while integrating advanced ICT and creative arts.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-32">
              {subjects.map((sub, idx) => (
                <div key={idx} className="group flex flex-col items-center text-center p-10 rounded-[2.5rem] glass hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform ${sub.color}`}>
                    {sub.icon}
                  </div>
                  <h3 className="font-bold text-slate-800 tracking-wider text-sm uppercase">{sub.name}</h3>
                </div>
              ))}
            </div>

            {/* Specialized JHS Prep with Wallpaper Box */}
            <div className="bg-emerald-900 rounded-[5rem] p-12 md:p-24 border border-emerald-800 shadow-3xl overflow-hidden relative noise-bg">
              {/* Wallpaper Layer */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-[0.05] pointer-events-none"></div>
              
              <div className="flex flex-col lg:flex-row gap-20 items-center relative z-10">
                <div className="lg:w-1/2">
                  <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                    Success Track
                  </div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-10 leading-tight">Junior High School Prep</h3>
                  <p className="text-emerald-100/70 text-xl leading-relaxed mb-12 font-light">
                    Our JHS learners receive intensive, world-class preparation for the <span className="font-bold text-white border-b-2 border-emerald-500 pb-1">BECE Examination</span>.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      'Regular Mock Exams',
                      'Assessment Tracking',
                      'Academic Mentoring',
                      'Intensive Revision'
                    ].map((item, i) => (
                      <li key={i} className="flex gap-5 items-center group">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-lg font-bold border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                          ✓
                        </div>
                        <span className="text-white font-bold tracking-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:w-1/2 relative group">
                  <div className="rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] bg-emerald-800 border-8 border-emerald-800/30">
                    <img 
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200" 
                      alt="Student Studying" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                  </div>
                  {/* Decorative Glow */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-400/10 rounded-full blur-[80px]"></div>
                </div>
              </div>
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(52,211,153,0.1),transparent_50%)]"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
