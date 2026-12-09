import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      period: '2023 — Present',
      role: 'Full Stack & AI Software Engineer',
      company: 'Web, Mobile & Machine Learning Projects',
      description:
        'Designed and built end-to-end applications including FoodDelivery, QuickShow, HouseRent, and BunaLens—combining React, Node.js, Express, NestJS, TypeScript, PostgreSQL, and Python machine learning / deep learning models.',
      highlights: ['MERN Stack & NestJS', 'PostgreSQL & SQL', 'Machine Learning & Deep Learning'],
    },
    {
      period: '2021 — 2023',
      role: 'Software Developer',
      company: 'Core Programming & Web Foundations',
      description:
        'Built foundational software and responsive web interfaces using C++, Java, HTML, CSS, JavaScript, and SQL, while expanding into full-stack backend APIs and mobile app development.',
      highlights: ['C++ & Java', 'HTML, CSS & JavaScript', 'Mobile App Development'],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50/70 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-brand-600 uppercase mb-2">
            <Briefcase size={14} /> Journey & Focus
          </div>
          <h3 className="text-3xl font-bold text-gray-900 tracking-tight">Experience & Milestones</h3>
        </div>

        <div className="relative border-l border-gray-200 pl-6 ml-4 space-y-12">
          {experiences.map((exp) => (
            <div key={exp.role} className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-brand-600 rounded-full border-4 border-white group-hover:scale-125 transition"></div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 tracking-wide uppercase mb-1">
                <Calendar size={13} /> {exp.period}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mt-1">{exp.role}</h4>
              <p className="text-sm font-medium text-gray-500 mb-3">{exp.company}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 bg-white border border-gray-200 text-gray-700 rounded-md shadow-2xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
