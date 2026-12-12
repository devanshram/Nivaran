'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { getAllPosts, BlogCategory } from '@/lib/blog';

const CATEGORIES = ['All', 'Claim Rejection', 'Health Insurance', 'Mis-selling', 'Motor Insurance', 'Know Your Rights'];

export default function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const allPosts = getAllPosts();
  
  const filteredPosts = selectedCategory === 'All' 
    ? allPosts 
    : allPosts.filter(post => post.category === selectedCategory);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--off-white)]">
      <Header />

      <main className="flex-grow pt-24 pb-20">
        {/* Hero */}
        <section className="px-4 md:px-8 max-w-6xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--text-primary)] mb-6">
            Nivaran Blog
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
            Insights, guides and rights — helping you navigate insurance claims with confidence.
          </p>
        </section>

        {/* Category Filter */}
        <section className="px-4 md:px-8 max-w-6xl mx-auto mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-[var(--blue-primary)] text-[var(--white)]'
                    : 'bg-[var(--white)] text-[var(--text-secondary)] hover:bg-[var(--blue-tint)] hover:text-[var(--blue-deep)] shadow-sm'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="px-4 md:px-8 max-w-6xl mx-auto mb-16">
            <div className="bg-[var(--white)] rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row group border border-[#EEF0E3]">
              <div className="md:w-1/2 relative h-64 md:h-auto min-h-[280px] overflow-hidden bg-[#FAFBF7]">
                <Image
                  src="/images/insurance_advocacy.jpg"
                  alt={featuredPost.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:hidden" />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <span className="inline-block bg-[var(--olive-soft)] text-[var(--olive-dark)] px-3 py-1 rounded-full text-xs font-semibold tracking-wide w-max mb-4">
                  {featuredPost.category}
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-[var(--text-primary)] mb-4 group-hover:text-[var(--blue-primary)] transition-colors">
                  <a href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</a>
                </h2>
                <p className="text-lg text-[var(--text-secondary)] mb-8 line-clamp-3">
                  {featuredPost.description}
                </p>
                <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)] mt-auto">
                  <span>{featuredPost.author}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span>{new Date(featuredPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span>{featuredPost.readingTime}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Grid of Remaining Posts */}
        <section className="px-4 md:px-8 max-w-6xl mx-auto">
          {remainingPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {remainingPosts.map(post => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-[var(--text-secondary)]">
              No posts found in this category.
            </div>
          )}
          
          {/* Pagination Placeholder */}
          {/* [PLACEHOLDER] Add pagination controls here when post volume increases */}
        </section>
      </main>

      <Footer />
    </div>
  );
}
