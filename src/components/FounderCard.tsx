import React from 'react';
import Link from 'next/link';

export interface FounderCardProps {
  name: string;
  role: string;
  bio: string;
  imageSrc?: string;
  linkedinUrl?: string;
}

export default function FounderCard({ name, role, bio, imageSrc, linkedinUrl }: FounderCardProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="bg-[var(--white)] rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col items-center text-center">
      {/* Photo Placeholder */}
      <div className="w-40 h-40 rounded-full bg-[var(--blue-tint)] border-4 border-[var(--olive-soft)] flex items-center justify-center mb-6 overflow-hidden">
        {imageSrc ? (
          <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-4xl font-serif text-[var(--blue-primary)]">{initials}</span>
        )}
      </div>

      <h3 className="text-2xl font-serif text-[var(--text-primary)] mb-2">{name}</h3>
      <p className="text-[var(--olive)] font-medium mb-4">{role}</p>
      <p className="text-[var(--text-secondary)] leading-relaxed mb-6 flex-grow">{bio}</p>

      {linkedinUrl && (
        <Link
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--blue-primary)] hover:text-[var(--blue-deep)] transition-colors"
          aria-label={`${name}'s LinkedIn profile`}
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      )}
    </div>
  );
}
