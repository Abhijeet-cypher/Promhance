import { getPostBySlug, getAllPosts } from "@/lib/markdown";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

import { Calendar, User, ArrowLeft, Zap } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import Footer from "@/components/Footer";
import AdSlot from "@/components/ads/AdSlot";
import { adSlotId } from "@/lib/ads";
import rehypeMidArticleAd from "@/lib/rehype-mid-article-ad";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);
  
  if (!post) {
    return { title: { absolute: 'Post Not Found | Promhance' } };
  }

  return {
    title: { absolute: `${post.seoTitle || post.title} | Promhance Blog` },
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `https://www.promhance.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.description,
      type: "article",
      url: `https://www.promhance.com/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: post.image
        ? [{ url: post.image, width: 1200, height: 630, alt: post.title }]
        : [{ url: "/og", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || post.title,
      description: post.description,
      images: post.image ? [post.image] : ["/og"],
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const plainText = post.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.promhance.com/blog/${post.slug}`,
    },
    headline: post.title,
    description: post.description,
    keywords: post.tags?.join(', '),
    // JSON-LD needs an absolute URL; local images are stored as "/blog/…".
    image: post.image
      ? [post.image.startsWith("/") ? `https://www.promhance.com${post.image}` : post.image]
      : [],
    datePublished: post.date,
    dateModified: post.updated || post.date,
    wordCount,
    articleSection: post.tags?.[0],
    about: (post.tags || []).map((tag) => ({ '@type': 'Thing', name: tag })),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['article h1', '.prose p'],
    },
    author: [{
      '@type': 'Organization',
      name: post.author,
      url: 'https://www.promhance.com',
    }],
    publisher: {
      '@type': 'Organization',
      name: 'Promhance',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.promhance.com/logo.svg',
      },
    },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.promhance.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://www.promhance.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.promhance.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
    />
    {post.faqSchema && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(post.faqSchema) }}
      />
    )}
    {post.howToSchema && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(post.howToSchema) }}
      />
    )}

    {/* Smooth scroll for TOC anchor links */}
    <style>{`html { scroll-behavior: smooth; } html * { scroll-margin-top: 100px; }`}</style>

    <main className="relative min-h-screen flex flex-col items-center overflow-hidden bg-[#0a0a0a] text-[#f5f5f5] pt-28 pb-24 selection:bg-white/20">
      
      {/* Monochrome grid overlay */}
      <div className="fixed inset-0 bg-grid-overlay pointer-events-none z-0" />

      <article className="relative z-10 w-[92%] max-w-[1000px] mx-auto">
        
        {/* Back Button */}
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#a1a1a1] hover:text-white transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>
        
        {/* Post Header */}
        <header className="mb-10 text-center">
          {post.tags && post.tags.length > 0 && (
            <div className="flex gap-2 flex-wrap justify-center mb-6">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs font-semibold px-3 py-1 bg-white/5 border border-white/10 text-[#a1a1a1] rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-[#a1a1a1] text-base sm:text-lg leading-relaxed mb-6">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#8c8c8c] border-t border-[#2a2a2a] pt-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.date}>
                {post.date && !isNaN(new Date(post.date).getTime())
                  ? new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                  : (post.date || 'Unknown date')}
              </time>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        {post.image && (
          <div className="relative w-full h-56 sm:h-[450px] rounded-2xl overflow-hidden border border-[#2a2a2a] shadow-xl mb-12">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 640px) 92vw, 1000px"
              className="object-cover"
            />
          </div>
        )}

        {/* Markdown Content */}
        <div 
          className="
            prose prose-invert max-w-none
            prose-p:text-[#a1a1a1] prose-p:leading-relaxed prose-p:text-base
            prose-headings:text-white prose-headings:font-bold
            prose-h1:text-3xl prose-h1:mt-12 prose-h1:mb-6
            prose-h2:text-2xl prose-h2:mt-14 prose-h2:mb-5 prose-h2:border-b prose-h2:border-[#2a2a2a] prose-h2:pb-3
            prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-3
            prose-a:text-white prose-a:no-underline prose-a:opacity-80 hover:prose-a:opacity-100
            prose-strong:text-white
            prose-blockquote:border-l-2 prose-blockquote:border-l-white/20 prose-blockquote:bg-[#111111] prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-xl prose-blockquote:text-[#a1a1a1] prose-blockquote:not-italic prose-blockquote:text-sm prose-blockquote:leading-relaxed prose-blockquote:my-4
            prose-code:text-white prose-code:bg-[#1a1a1a] prose-code:border prose-code:border-[#2a2a2a] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
            prose-img:rounded-2xl prose-img:border prose-img:border-[#2a2a2a] prose-img:shadow-lg prose-img:w-full prose-img:object-cover prose-img:my-8
            prose-hr:border-[#2a2a2a] prose-hr:my-10
            prose-ul:text-[#a1a1a1] prose-ol:text-[#a1a1a1]
            prose-em:text-[#d4d4d4]
            prose-table:w-full prose-table:border-collapse prose-table:text-sm
            prose-thead:border-b prose-thead:border-[#3a3a3a]
            prose-th:text-white prose-th:font-semibold prose-th:text-left prose-th:py-3 prose-th:px-4 prose-th:bg-[#161616]
            prose-td:text-[#a1a1a1] prose-td:py-3 prose-td:px-4 prose-td:border-b prose-td:border-[#1f1f1f]
            prose-tr:transition-colors
          "
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={
              adSlotId("blogMiddle") ? [rehypeSlug, rehypeMidArticleAd] : [rehypeSlug]
            }
            components={{
              aside: () => <AdSlot placement="blogMiddle" className="my-12" />,
              table: ({ node, ...props }) => {
                void node;
                return (
                  <div className="prose-table-wrap">
                    <table {...props} />
                  </div>
                );
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <AdSlot placement="blogEnd" className="mt-16" />

        {/* ─── CTA Banner ─── */}
        <div className="mt-16 rounded-2xl border border-[#2a2a2a] bg-gradient-to-br from-[#111111] via-[#0f1724] to-[#111111] p-8 sm:p-10 text-center shadow-xl relative overflow-hidden">
          {/* Subtle blue glow */}
          <div className="absolute inset-0 bg-glow-blue pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.25)] text-[#60a5fa] mb-4">
              <Zap className="w-3 h-3" />
              Free · No account needed
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
              Stop rewriting. Start engineering.
            </h2>
            <p className="text-[#a1a1a1] text-base max-w-xl mx-auto mb-6">
              Transform any rough idea into a perfectly structured prompt for ChatGPT, Claude, Gemini, or Midjourney — instantly, for free.
            </p>
            <a
              href="https://www.promhance.com/chatgpt-prompt-enhancer"
              className="btn-cta inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#f5f5f5] transition-colors shadow-lg no-underline"
              style={{ textDecoration: 'none' }}
            >
              <Zap className="w-4 h-4" />
              Try Promhance Free →
            </a>
          </div>
        </div>
        
      </article>
    </main>
    <Footer />
    </>
  );
}
