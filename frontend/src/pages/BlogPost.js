import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const BlogPost = () => {
  const { slug } = useParams();
  const { lang, t } = useLang();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.get(`${API}/blog/${slug}`).then(r => setPost(r.data)).catch(() => {});
  }, [slug]);

  if (!post) return <div className="min-h-screen bg-white pt-40 text-center text-[#A1A1AA]">Loading...</div>;

  const getField = (field) => post[`${field}_${lang}`] || post[`${field}_en`];

  return (
    <div className="min-h-screen bg-white pt-24">
      <article className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-['Outfit',sans-serif] text-[#C19B76] hover:text-[#A6825B] transition-colors mb-8" data-testid="back-to-blog">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> {t.blog.back}
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-['Outfit',sans-serif] uppercase tracking-wider text-[#C19B76]">{post.category}</span>
            <span className="flex items-center gap-1 text-xs text-[#A1A1AA]"><Clock className="w-3 h-3" strokeWidth={1.5} /> {post.read_time} {t.blog.min}</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-['Playfair_Display',serif] font-light tracking-tight text-[#0A0A0A] mb-8" data-testid="blog-post-title">{getField('title')}</h1>
          
          <img src={post.image} alt={getField('title')} className="w-full rounded-2xl mb-12 aspect-video object-cover" />
          
          <div className="prose max-w-none">
            {getField('content').split('\n\n').map((p, i) => (
              <p key={i} className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">{p}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
