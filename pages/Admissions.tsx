
import React from 'react';
import { ClipboardList, FileText, CheckCircle, UserPlus, Calendar, Phone, Plus } from 'lucide-react';

const Admissions: React.FC = () => {
  const steps = [
    { title: 'Complete Form', desc: 'Fill out the school application form at our office.', icon: <ClipboardList size={32} /> },
    { title: 'Submit Documents', desc: 'Provide necessary documentation (Birth Cert, reports).', icon: <FileText size={32} /> },
    { title: 'Entrance Assessment', desc: 'Prospective students undergo an evaluation.', icon: <CheckCircle size={32} /> },
    { title: 'Interview', desc: 'A short meeting with parents and the student.', icon: <UserPlus size={32} /> },
    { title: 'Confirmation', desc: 'Finalizing admission and fee payment.', icon: <Calendar size={32} /> },
  ];

  const CONTACT_INFO = {
    phone: '+233 (0) 24-478-8829',
    rawPhone: '+233244788829'
  };

  return (
    <div className="bg-white pb-32">
      {/* Header Wallpaper */}
      <section className="bg-emerald-950 text-white py-32 relative overflow-hidden noise-bg">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1523050335392-9bc567547bb3?auto=format&fit=crop&q=80&w=2400" 
            alt="Admissions Backdrop" 
            className="w-full h-full object-cover opacity-10 grayscale"
          />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-20"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 tracking-tight">Join Our Family</h1>
          <p className="text-emerald-200 text-2xl max-w-3xl mx-auto font-light leading-relaxed">
            We welcome applications for all classes from Creche to JHS 3. Start your child's success story today.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Process Section with Blueprint Wallpaper */}
      <section className="py-24 relative overflow-hidden bg-slate-50/50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-[0.03] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <span className="text-emerald-600 font-black tracking-[0.3em] uppercase text-xs mb-6 block">The Journey Begins</span>
            <h2 className="text-5xl font-serif font-bold text-emerald-950">Admission Process</h2>
          </div>
          
          <div className="relative max-w-6xl mx-auto">
            {/* Connection Line Wallpaper Effect */}
            <div className="absolute top-[40%] left-0 w-full h-1 bg-emerald-100/50 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
              {steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 bg-emerald-900 text-emerald-400 rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:bg-emerald-800 group-hover:scale-110 group-hover:text-white transition-all duration-500">
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-2xl text-emerald-950 mb-4 tracking-tight">{step.title}</h3>
                  <p className="text-slate-500 text-base leading-relaxed font-light">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements & Contact - Paper Texture Effect */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2 glass p-16 rounded-[4rem] shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-20 pointer-events-none"></div>
              
              <h2 className="text-4xl font-serif font-bold text-emerald-950 mb-12 relative z-10">Required Documents</h2>
              <ul className="space-y-10 relative z-10">
                <li className="flex items-start gap-6">
                  <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600 shadow-sm shrink-0">
                    <CheckCircle size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-2">Birth Certificate</h4>
                    <p className="text-slate-500 font-light text-lg">Official proof of birth and age.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600 shadow-sm shrink-0">
                    <CheckCircle size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-2">Academic Reports</h4>
                    <p className="text-slate-500 font-light text-lg">Academic records from the last school attended.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600 shadow-sm shrink-0">
                    <CheckCircle size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-2">Passport Photos</h4>
                    <p className="text-slate-500 font-light text-lg">Recent color passport-sized photos of the student.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="lg:w-1/2 bg-emerald-900 text-white p-16 rounded-[4rem] shadow-3xl flex flex-col justify-center relative overflow-hidden noise-bg">
              {/* Background Wallpaper for Contact Box */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
              
              <h2 className="text-4xl font-serif font-bold mb-8 relative z-10 leading-tight">Book a Campus Tour</h2>
              <p className="text-emerald-100/70 text-xl mb-12 leading-relaxed font-light relative z-10">
                We encourage parents to visit our campus to experience our environment first-hand and meet our dedicated staff.
              </p>
              
              <div className="space-y-10 relative z-10">
                <a href={`tel:${CONTACT_INFO.rawPhone}`} className="flex items-center gap-6 group max-w-fit">
                  <div className="p-5 bg-emerald-800 rounded-[2rem] group-hover:bg-emerald-600 transition-all shadow-xl">
                    <Phone size={32} />
                  </div>
                  <div>
                    <p className="text-emerald-400 text-xs font-black uppercase tracking-[0.3em] mb-1">Call Us Directly</p>
                    <p className="font-bold text-3xl group-hover:text-emerald-300 transition-colors">{CONTACT_INFO.phone}</p>
                  </div>
                </a>
                
                <div className="p-10 glass rounded-[3rem] border border-white/10">
                  <div className="flex items-center gap-4 mb-3">
                    <Plus className="text-emerald-400" size={20} />
                    <p className="font-black uppercase tracking-[0.2em] text-xs">Office Hours:</p>
                  </div>
                  <p className="text-2xl font-serif text-emerald-50">Monday – Friday</p>
                  <p className="text-emerald-300/80 font-light">7:30am – 4:00pm</p>
                </div>
              </div>

              {/* Decorative Accent */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-400/5 rounded-full blur-[100px]"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
