import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/lib/blog';

export interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="block h-full">
      <div className="bg-[var(--white)] rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col h-full border border-gray-100">
        <div className="mb-4">
          <span className="inline-block bg-[var(--olive-soft)] text-[var(--olive-dark)] px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
            {post.category}
          </span>
        </div>
        
        <h3 className="text-xl font-serif text-[var(--text-primary)] mb-3 line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-[var(--text-secondary)] mb-6 line-clamp-2 flex-grow">
          {post.description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-[var(--text-secondary)] border-t border-gray-100 pt-4 mt-auto">
          <span>{post.author}</span>
          <div className="flex items-center gap-3">
            <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>{post.readingTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
