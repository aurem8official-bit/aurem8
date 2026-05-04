import { useState } from 'react';
import { Mail, MapPin, Instagram, ArrowUpRight, Send } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Contact = () => {
  const { lang, t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contact`, { ...form, language: lang });
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">{t.contact.overline}</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A] mb-6">{t.contact.title1}<br /><span className="italic">{t.contact.title2}</span></h1>
          <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] max-w-xl mx-auto">{t.contact.desc}</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white" data-testid="contact-cards">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <a href="https://www.google.com/maps/search/71-75%20Shelton%20Street%20Covent%20Garden,%20London,%20England,%20WC2H%209JQ,,%20United%20Kingdom" target="_blank" rel="noopener noreferrer" className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block" data-testid="office-card">
              <div className="flex items-center justify-between mb-4"><MapPin className="w-8 h-8 text-[#C19B76]" strokeWidth={1.5} /><ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} /></div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">{t.contact.office}</h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">{t.contact.office_desc}</p>
            </a>
            <a href="https://www.instagram.com/aurem8.digital/" target="_blank" rel="noopener noreferrer" className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block" data-testid="instagram-card">
              <div className="flex items-center justify-between mb-4"><Instagram className="w-8 h-8 text-[#C19B76]" strokeWidth={1.5} /><ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} /></div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">{t.contact.follow}</h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">{t.contact.follow_desc}</p>
            </a>
            <a href="mailto:info@aurem8.com" className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block" data-testid="email-card">
              <div className="flex items-center justify-between mb-4"><Mail className="w-8 h-8 text-[#C19B76]" strokeWidth={1.5} /><ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} /></div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">{t.contact.email}</h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">{t.contact.email_desc}</p>
            </a>

            {/* Pinterest */}
            <a href="https://tr.pinterest.com/aurem8official/" target="_blank" rel="noopener noreferrer" className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block" data-testid="pinterest-card">
              <div className="flex items-center justify-between mb-4">
                <svg className="w-8 h-8 text-[#C19B76]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">Pinterest</h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">@aurem8official</p>
            </a>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 md:p-12" data-testid="contact-form">
            <h3 className="text-2xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-6">{t.contact.form_title}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={t.contact.form_name} className="w-full px-5 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] font-['Manrope',sans-serif] text-sm focus:outline-none focus:border-[#C19B76]" required data-testid="contact-name" />
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder={t.contact.form_email} className="w-full px-5 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] font-['Manrope',sans-serif] text-sm focus:outline-none focus:border-[#C19B76]" required data-testid="contact-email" />
              <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder={t.contact.form_message} rows={5} className="w-full px-5 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] font-['Manrope',sans-serif] text-sm focus:outline-none focus:border-[#C19B76] resize-none" required data-testid="contact-message" />
              <button type="submit" className="bg-[#0A0A0A] text-white rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors text-sm flex items-center gap-2" data-testid="contact-submit"><Send className="w-4 h-4" strokeWidth={1.5} />{t.contact.form_send}</button>
              {sent && <p className="text-sm text-[#C19B76] font-['Manrope',sans-serif]" data-testid="contact-success">{t.contact.form_success}</p>}
            </form>
          </div>

          {/* Company Info */}
          <div className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 md:p-12 mt-8" data-testid="company-info">
            <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">Registered Office</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-lg font-medium text-[#0A0A0A] font-['Manrope',sans-serif] mb-2">AUREM8 LTD</p>
                <p className="text-sm font-light text-[#52525B] font-['Manrope',sans-serif] leading-relaxed">71-75 Shelton Street, Covent Garden,<br />London, WC2H 9JQ,<br />United Kingdom</p>
              </div>
              <div>
                <p className="text-lg font-medium text-[#0A0A0A] font-['Manrope',sans-serif] mb-2">Company Details</p>
                <p className="text-sm font-light text-[#52525B] font-['Manrope',sans-serif] leading-relaxed">Company No: 17045301<br />Director: Nihal Yayla</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
