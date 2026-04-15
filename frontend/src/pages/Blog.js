import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Blog = () => {
  const { lang, t } = useLang();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get(`${API}/blog`).then(r => setPosts(r.data)).catch(() => {});
  }, []);

  const getField = (post, field) => post[`${field}_${lang}`] || post[`${field}_en`];

  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="blog-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">{t.blog.overline}</p>
          <h1 className="text-5xl sm:text-6xl font-['Playfair_Display',serif] font-light tracking-tight text-[#0A0A0A]">{t.blog.title}</h1>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white" data-testid="blog-posts">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map(post => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white border border-black/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300"
                data-testid={`blog-card-${post.slug}`}
              >
                <div className="aspect-video overflow-hidden">
                  <img src={post.image} alt={getField(post, 'title')} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-['Outfit',sans-serif] uppercase tracking-wider text-[#C19B76]">{post.category}</span>
                    <span className="flex items-center gap-1 text-xs text-[#A1A1AA]">
                      <Clock className="w-3 h-3" strokeWidth={1.5} />
                      {post.read_time} {t.blog.min}
                    </span>
                  </div>
                  <h3 className="text-xl font-['Playfair_Display',serif] font-medium text-[#0A0A0A] mb-2 group-hover:text-[#C19B76] transition-colors">{getField(post, 'title')}</h3>
                  <p className="text-sm font-light text-[#52525B] font-['Manrope',sans-serif] line-clamp-3">{getField(post, 'excerpt')}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-['Outfit',sans-serif] font-medium text-[#0A0A0A] group-hover:text-[#C19B76] transition-colors">
                    {t.blog.read} <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
