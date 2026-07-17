import React, { useState } from 'react';
import { TabType, BlogPost } from '../types';
import { BLOG_POSTS } from '../data';
import { Calendar, Tag, Clock, ArrowRight, X, ChevronRight, BookOpen, ShieldAlert } from 'lucide-react';

export default function BlogView() {
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories = ['todos', 'Corrupción', 'Penal Empresarial', 'Crimen Organizado'];

  const filteredPosts = activeCategory === 'todos'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  return (
    <div className="animate-in fade-in duration-500 bg-brand-bg pb-16">
      
      {/* Page title */}
      <section className="bg-brand-primary text-white py-16 border-b border-brand-primary-light paper-grain relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e2c4a_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-widest text-brand-accent uppercase">
            BLOG & ANÁLISIS JURÍDICO
          </h1>
          <p className="font-sans text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed text-center">
            Doctrina, jurisprudencia y análisis de alta especialidad sobre el sistema procesal penal redactado por los especialistas de nuestra firma.
          </p>
          <div className="w-16 h-0.5 bg-brand-accent mx-auto mt-4" />
        </div>
      </section>

      {/* Categories select & grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Category bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-gray-200 pb-6 mb-10">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand-primary text-brand-accent shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat === 'todos' ? 'Todos los artículos' : cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-gray-200/80 rounded-lg overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-gray-300 transition-all duration-300 group"
            >
              {/* Header card info */}
              <div className="p-6 space-y-4">
                
                {/* Meta block */}
                <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#755b18]">
                    <Tag className="w-3.5 h-3.5" />
                    {post.category}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-brand-primary line-clamp-2 leading-tight group-hover:text-[#755b18] transition-colors">
                  {post.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

              </div>

              {/* Card Footer with reader button */}
              <div className="px-6 py-5 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
                <span className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>

                <button
                  onClick={() => setSelectedArticle(post)}
                  className="inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-wider text-brand-primary group-hover:text-brand-accent-hover group-hover:translate-x-1 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Leer análisis</span>
                  <ChevronRight className="w-4 h-4 text-brand-accent" />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Reader Modal Overlay */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-brand-primary-dark/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative bg-white text-gray-800 w-full max-w-3xl rounded-lg shadow-2xl border-t-8 border-brand-accent max-h-[85vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center z-10">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-primary/10 px-3 py-1 rounded">
                Articulo Oficial — Magla & Asociados
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="text-gray-400 hover:text-brand-primary p-1.5 hover:bg-gray-100 rounded-full transition-all cursor-pointer focus:outline-none"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-6">
              
              {/* Category & Date badge */}
              <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase tracking-widest border-b border-gray-100 pb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {selectedArticle.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[#755b18]">
                  <Tag className="w-4 h-4" />
                  {selectedArticle.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedArticle.readTime}
                </span>
              </div>

              {/* Main Headline */}
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-brand-primary leading-tight">
                {selectedArticle.title}
              </h2>

              {/* Excerpt panel */}
              <div className="bg-gray-50 border-l-4 border-brand-accent p-4 italic text-sm text-gray-600 leading-relaxed">
                "{selectedArticle.excerpt}"
              </div>

              {/* Full copy */}
              <div className="font-sans text-sm sm:text-base text-gray-700 leading-relaxed space-y-4 text-justify">
                {selectedArticle.content.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Confidentiality notice bottom */}
              <div className="bg-brand-primary/5 p-4 rounded border border-brand-primary-light/10 flex items-start gap-3 mt-8">
                <ShieldAlert className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                <div className="text-xs text-gray-500">
                  <span className="font-bold text-brand-primary block uppercase tracking-wider mb-1">
                    Exención de Responsabilidad Legal
                  </span>
                  La información divulgada en este blog técnico tiene fines netamente didácticos e ilustrativos sobre la doctrina procesal penal peruana. No sustituye ni constituye asesoramiento jurídico directo. Para una opinión aplicable a su caso concreto, formule una consulta formal en la sección correspondiente.
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 border-t border-gray-100 px-6 py-4 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="bg-brand-primary hover:bg-brand-primary-light text-brand-accent font-display text-xs font-bold uppercase tracking-widest px-6 py-3 cursor-pointer"
              >
                Cerrar Lectura
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
