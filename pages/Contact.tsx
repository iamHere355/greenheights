
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const CONTACT_INFO = {
    phone: '+233 (0) 24-478-8829',
    email: 'greenheights.edu.gh@gmail.com'
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // NOTE: Replace 'mqaebrda' with your actual Formspree ID from formspree.io
      const response = await fetch('https://formspree.io/f/mqaebrda', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 8000);
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (err) {
      setError('Something went wrong. Please try again or call us directly.');
      console.error('Contact Form Error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-emerald-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Get in Touch</h1>
          <p className="text-emerald-200 text-lg max-w-2xl mx-auto">
            We'd love to hear from you. Reach out for any inquiries about admissions or school activities.
          </p>
        </div>
      </section>

      {/* Main Info */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-serif font-bold text-emerald-950 mb-10">Contact Details</h2>
              
              <div className="space-y-10">
                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-emerald-100 text-emerald-700 rounded-2xl">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-1">Our Location</h4>
                    <p className="text-slate-600">Apra, Kasoa – Ghana</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-emerald-100 text-emerald-700 rounded-2xl">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-1">Phone</h4>
                    <p className="text-slate-600">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-emerald-100 text-emerald-700 rounded-2xl">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-1">Email</h4>
                    <p className="text-slate-600">{CONTACT_INFO.email}</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-emerald-100 text-emerald-700 rounded-2xl">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-emerald-900 mb-1">Office Hours</h4>
                    <p className="text-slate-600">Mon – Fri: 7:30am – 4:00pm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="bg-slate-50 p-10 md:p-16 rounded-[3rem] border border-slate-100">
                <h3 className="text-3xl font-serif font-bold text-emerald-950 mb-8">Send us a Message</h3>
                
                {submitted ? (
                  <div className="bg-emerald-100 text-emerald-800 p-8 rounded-2xl text-center flex flex-col items-center animate-fade-in">
                    <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mb-4">
                      <Send size={24} />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                    <p>Thank you for reaching out. Our team will respond to you shortly via email.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                        {error}
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-700">Full Name</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="Your Name"
                          className="p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          disabled={isSubmitting}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-700">Email Address</label>
                        <input 
                          type="email" 
                          required 
                          placeholder="your@email.com"
                          className="p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-700">Subject</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Inquiry Topic"
                        className="p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-700">Message</label>
                      <textarea 
                        rows={5} 
                        required 
                        placeholder="How can we help you?"
                        className="p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        disabled={isSubmitting}
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full py-5 bg-emerald-700 text-white font-bold rounded-2xl shadow-lg hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>Sending Message <Loader2 size={20} className="animate-spin" /></>
                      ) : (
                        <>Send Message <Send size={20} /></>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Mockup */}
      <section className="container mx-auto px-4">
        <div className="h-96 w-full rounded-[3rem] bg-slate-200 overflow-hidden relative shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <MapPin size={48} className="mx-auto mb-4 opacity-50" />
              <p className="font-bold">Interactive Map Component</p>
              <p className="text-sm">Apra, Kasoa – Ghana</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
