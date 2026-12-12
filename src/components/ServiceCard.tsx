import React from 'react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 motion-safe:hover:-translate-y-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blue-primary)] flex flex-col items-start h-full">
      <div className="w-14 h-14 rounded-full bg-[var(--blue-tint)] flex items-center justify-center text-[var(--blue-primary)] mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-fraunces font-semibold text-[var(--text-primary)] mb-3">
        {title}
      </h3>
      <p className="text-[var(--text-secondary)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
