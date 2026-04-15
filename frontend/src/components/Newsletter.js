import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Newsletter = () => {
  const { lang, t } = useLang();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await axios.post(`${API}/newsletter`, { email, language: lang });
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus(''), 4000);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="newsletter-section">
      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
        <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">Newsletter</p>
        <h2 className="text-3xl sm:text-4xl font-['Playfair_Display',serif] font-light tracking-tight text-[#0A0A0A] mb-4">{t.newsletter.title}</h2>
        <p className="text-base font-light text-[#52525B] font-['Manrope',sans-serif] mb-8">{t.newsletter.desc}</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder={t.newsletter.placeholder}
            className="flex-1 px-5 py-3.5 rounded-full border border-black/10 bg-white text-[#0A0A0A] font-['Manrope',sans-serif] text-sm focus:outline-none focus:border-[#C19B76] transition-colors"
            data-testid="newsletter-email"
            required
          />
          <button
            type="submit"
            className="bg-[#0A0A0A] text-white rounded-full px-6 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors text-sm flex items-center justify-center gap-2"
            data-testid="newsletter-submit"
          >
            {t.newsletter.cta}
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </form>
        
        {status === 'success' && (
          <p className="text-sm text-[#C19B76] font-['Manrope',sans-serif] mt-4" data-testid="newsletter-success">{t.newsletter.success}</p>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
