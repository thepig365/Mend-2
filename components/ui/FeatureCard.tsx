'use client';

import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  gradient?: string;
  delay?: number;
}

export default function FeatureCard({
  icon,
  title,
  description,
  gradient = 'from-blue-100 to-blue-50',
  delay = 0,
}: FeatureCardProps) {
  return (
    <div
      className="modern-card p-8 md:p-10 group cursor-pointer h-full animate-scale-in"
      style={{ animationDelay: `${delay * 100}ms` }}
    >
      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
        <div className="text-4xl">{icon}</div>
      </div>
      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-tiffany-blue transition-colors">
        {title}
      </h3>
      <p className="text-gray-300 leading-relaxed text-lg">
        {description}
      </p>
    </div>
  );
}

