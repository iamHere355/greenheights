
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { Menu, X, MapPin, Phone, Mail, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';
import GeminiAssistant from './GeminiAssistant';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location]);

  const CONTACT_INFO = {
    phone: '+233 (0) 24-478-8829',
    rawPhone: '+233244788829',
    email: 'greenheights.edu.gh@gmail.com'
  };

  const SOCIAL_LINKS = {
    facebook: 'https://facebook.com/GreenHeightsInstitute',
    instagram: 'https://instagram.com/greenheights_edu',
    twitter: 'https://twitter.com/greenheights_gh'
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Utility Bar */}
      <div className="bg-emerald-950 text-emerald-100 py-3 px-4 text-xs font-semibold hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-emerald-400" /> Apra, Kasoa – Ghana</span>
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-emerald-400" /> 
              <a href={`tel:${CONTACT_INFO.rawPhone}`} className="hover:text-emerald-400 transition-colors">{CONTACT_INFO.phone}</a>
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-emerald-400" /> 
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-emerald-400 transition-colors">{CONTACT_INFO.email}</a>
            </span>
          </div>
          <div className="flex items-center gap-4 italic font-serif">
            "We Learn To Serve"
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-[60] border-b border-slate-100">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div>
              <h1 className="text-emerald-900 font-serif font-bold text-xl md:text-2xl leading-none tracking-tight uppercase">GREEN HEIGHTS</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-600 font-bold mt-1">Educational Institute</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all hover:bg-emerald-50 ${
                  location.pathname === item.path ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 hover:text-emerald-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/admissions" className="ml-4 bg-emerald-900 text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-900/20 active:scale-95">
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-3 text-emerald-900 bg-emerald-50 rounded-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div className={`lg:hidden fixed inset-0 bg-white z-[70] transition-all duration-500 ease-in-out ${isMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'}`}>
           <div className="p-4 flex flex-col h-full">
              <div className="flex justify-between items-center mb-12">
                <Link to="/" className="flex items-center gap-3">
                  <span className="font-serif font-bold text-emerald-900 text-2xl">GREEN HEIGHTS</span>
                </Link>
                <button className="p-3 bg-slate-100 rounded-full" onClick={() => setIsMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col space-y-2">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`py-4 px-6 rounded-2xl text-xl font-bold transition-colors ${
                      location.pathname === item.path ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-auto pb-10">
                <Link to="/admissions" className="block w-full bg-emerald-900 text-white text-center py-5 rounded-3xl font-bold text-lg shadow-2xl">
                  Start Your Admission
                </Link>
              </div>
           </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Professional Footer */}
      <footer className="bg-emerald-950 text-slate-300 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <h2 className="text-white font-serif text-3xl font-bold">GHEI</h2>
              </div>
              <p className="text-emerald-100/60 leading-relaxed mb-8 text-sm">
                Nurturing excellence from Creche to Junior High. Our mission is to produce morally upright and academically sound citizens who serve their communities.
              </p>
              <div className="flex space-x-3">
                <SocialLink href={SOCIAL_LINKS.facebook} icon={<Facebook size={18} />} />
                <SocialLink href={SOCIAL_LINKS.instagram} icon={<Instagram size={18} />} />
                <SocialLink href={SOCIAL_LINKS.twitter} icon={<Twitter size={18} />} />
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs">Navigation</h3>
              <ul className="grid grid-cols-1 gap-4">
                {NAV_ITEMS.map(item => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-emerald-100/70 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 bg-emerald-800 rounded-full group-hover:bg-emerald-400 transition-colors"></span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs">Our Spirit</h3>
              <div className="p-6 rounded-3xl bg-emerald-900/50 border border-emerald-800">
                <p className="font-serif italic text-2xl text-emerald-300 mb-4 leading-snug">"We Learn To Serve"</p>
                <p className="text-xs text-emerald-100/40 uppercase tracking-widest font-bold">The GHEI Motto</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs">Contact Information</h3>
              <ul className="space-y-6 text-sm">
                <li className="flex gap-4">
                  <MapPin className="text-emerald-400 shrink-0" size={20} />
                  <span className="text-emerald-100/70">Apra, Kasoa – Central Region, Ghana</span>
                </li>
                <li className="flex gap-4">
                  <Phone className="text-emerald-400 shrink-0" size={20} />
                  <span className="text-emerald-100/70">
                    <a href={`tel:${CONTACT_INFO.rawPhone}`} className="hover:text-emerald-400 transition-colors">{CONTACT_INFO.phone}</a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Mail className="text-emerald-400 shrink-0" size={20} />
                  <span className="text-emerald-100/70">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-emerald-400 transition-colors">{CONTACT_INFO.email}</a>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-emerald-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <p className="text-xs text-emerald-100/30 uppercase tracking-[0.2em] font-bold">
                &copy; {new Date().getFullYear()} Green Heights Educational Institute.
              </p>
              <Link to="/admin" className="text-emerald-100/10 hover:text-emerald-400/30 transition-colors">
                <ShieldCheck size={14} />
              </Link>
            </div>
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-emerald-100/30">
              <a href="#" className="hover:text-emerald-400">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400">Admissions Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <GeminiAssistant />
    </div>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-emerald-900/50 border border-emerald-800 rounded-xl flex items-center justify-center hover:bg-emerald-600 transition-all text-emerald-200 hover:text-white shadow-lg">
    {icon}
  </a>
);

export default Layout;
