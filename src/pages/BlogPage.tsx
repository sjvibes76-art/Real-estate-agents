import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { BLOG_POSTS } from '../data/realEstateData';
import type { BlogPost } from '../types/realEstate';

interface BlogPageProps {
  selectedPost: BlogPost | null;
  onSelectPost: (post: BlogPost | null) => void;
}

const CATEGORIES: ('All' | BlogPost['category'])[] = [
  'All',
  'Market Updates',
  'Buying Tips',
  'Selling Tips',
  'Investment Guides',
];

export function BlogPage({ selectedPost, onSelectPost }: BlogPageProps) {
  const [category, setCategory] = useState<'All' | BlogPost['category']>('All');
  const [query, setQuery] = useState('');

  if (selectedPost) {
    return (
      <div className="bg-[#FFFDF9] pb-20">
        <div className="bg-[#F1F5F9] border-b border-slate-200 py-4">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onSelectPost(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C5C] hover:text-[#FF6B4A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              Back to Market Journal
            </button>
          </div>
        </div>

        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-3">
            {selectedPost.category} · {selectedPost.publishedDate} · {selectedPost.readTimeMinutes} min read
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A] text-balance leading-tight tracking-tight">
            {selectedPost.title}
          </h1>
          <p className="mt-4 text-sm text-[#64748B]">
            By <strong className="text-[#0F172A]">{selectedPost.author}</strong> — {selectedPost.authorTitle}
          </p>

          <div className="mt-8 aspect-[16/9] rounded-2xl overflow-hidden bg-[#F1F5F9] shadow-sm">
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-8">
              <p className="text-lg text-[#0F172A] leading-relaxed font-medium">{selectedPost.excerpt}</p>

              <div className="bg-[#F1F5F9] border border-slate-200/80 rounded-2xl p-6">
                <h2 className="font-serif text-xl font-semibold text-[#0F172A] mb-3">Key Takeaways</h2>
                <ul className="space-y-2.5">
                  {selectedPost.keyTakeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                      <Check className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedPost.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2.5">
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">{sec.heading}</h2>
                  <p className="text-base text-[#64748B] leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-[#F1F5F9] border border-slate-200/80 rounded-2xl p-6">
              <LeadCaptureForm
                title="Discuss This Strategy"
                subtitle="Request bespoke advisory tailored to your neighborhood or asset."
                submitLabel="Ask an Advisor"
                compact
              />
            </aside>
          </div>
        </article>
      </div>
    );
  }

  const filteredPosts = BLOG_POSTS.filter((post) => {
    if (category !== 'All' && post.category !== category) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="bg-[#FFFDF9] min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-3">
              Editorial &amp; Research
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-tight">
              Journal &amp; Market Resources
            </h1>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides, market notes..."
              className="w-full px-4 py-2.5 text-sm rounded-full border border-slate-300 bg-[#FFFDF9] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#0F4C5C]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#0F4C5C] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#D9F0F1] hover:text-[#0F4C5C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-0.5 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-[#64748B]">
                      {post.publishedDate} · {post.readTimeMinutes} min read
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A] leading-snug mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#64748B] leading-relaxed">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C5C] hover:text-[#FF6B4A] transition-colors cursor-pointer"
                >
                  Read Full Guide
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
