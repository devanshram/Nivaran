import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { getPostBySlug, getAllPosts, getPostsByCategory } from '@/lib/blog';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  return {
    title: `${post.title} | Nivaran Blog`,
    description: post.description,
    keywords: post.keywords,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Get related posts
  const relatedPosts = getPostsByCategory(post.category)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    datePublished: post.date,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://nivaran.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://nivaran.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://nivaran.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--off-white)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      
      <Header />

      <main className="flex-grow pt-24 pb-20">
        <article className="px-4 md:px-8 max-w-3xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex text-sm text-[var(--text-secondary)] mb-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-[var(--blue-primary)] transition-colors">Home</Link>
              </li>
              <li><span className="mx-2">›</span></li>
              <li>
                <Link href="/blog" className="hover:text-[var(--blue-primary)] transition-colors">Blog</Link>
              </li>
              <li><span className="mx-2">›</span></li>
              <li className="text-[var(--text-primary)] truncate max-w-[200px] md:max-w-none" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span className="inline-block bg-[var(--olive-soft)] text-[var(--olive-dark)] px-3 py-1 rounded-full text-sm font-semibold tracking-wide mb-6">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif text-[var(--text-primary)] mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)] border-b border-gray-200 pb-8">
              <span>By {post.author}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          {/* Table of Contents Placeholder */}
          {/* [PLACEHOLDER] Auto-generate TOC from headings here if needed */}
          
          {/* Content */}
          <div 
            className="prose prose-lg prose-blue max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Inline CTA */}
          <div className="bg-[var(--blue-tint)] rounded-2xl p-8 mb-12 text-center">
            <h3 className="text-2xl font-serif text-[var(--text-primary)] mb-3">
              Dealing with a claim issue? Let Nivaran help.
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Our experts can review your case. Registration is just ₹2,499 (all costs are including GST).
            </p>
            <Link
              href="/#contact"
              className="inline-block bg-[var(--blue-primary)] text-[var(--white)] px-6 py-3 rounded-xl font-medium hover:bg-[var(--blue-deep)] transition-colors"
            >
              Submit Your Case
            </Link>
          </div>

          {/* Share Buttons */}
          <div className="border-t border-gray-200 pt-8 mb-16">
            <p className="text-sm font-medium text-[var(--text-primary)] mb-4 uppercase tracking-wider">Share this article</p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-[var(--white)] border border-gray-200 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--blue-primary)] hover:border-[var(--blue-primary)] transition-all shadow-sm">
                {/* WhatsApp Icon */}
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 21.082c-1.895 0-3.754-.486-5.408-1.408l-5.617 1.48 1.503-5.503A11.91 11.91 0 0 1 .843 12.03c0-6.602 5.378-11.976 11.988-11.976 3.197 0 6.202 1.25 8.455 3.518 2.253 2.269 3.498 5.286 3.498 8.473 0 6.603-5.38 11.98-11.984 11.98h-.033zm.006-20.218C6.343.864 1.737 5.485 1.737 11.19c0 1.83.483 3.619 1.405 5.203L1.92 20.94l4.685-1.236a10.224 10.224 0 0 0 5.432 1.542h.027c5.69 0 10.297-4.62 10.297-10.323 0-2.775-1.077-5.385-3.036-7.348-1.956-1.96-4.56-3.042-7.33-3.042h-.03z"/></svg>
              </button>
              <button className="w-10 h-10 rounded-full bg-[var(--white)] border border-gray-200 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--blue-primary)] hover:border-[var(--blue-primary)] transition-all shadow-sm">
                {/* Twitter Icon */}
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z"/></svg>
              </button>
              <button className="w-10 h-10 rounded-full bg-[var(--white)] border border-gray-200 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--blue-primary)] hover:border-[var(--blue-primary)] transition-all shadow-sm">
                {/* Link Icon */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
              </button>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="px-4 md:px-8 max-w-5xl mx-auto border-t border-gray-200 pt-16">
            <h2 className="text-3xl font-serif text-[var(--text-primary)] mb-8 text-center">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
