import React from 'react';
import { Layout, Server, BrainCircuit, Database } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend & Mobile',
      icon: <Layout className="text-brand-600" size={20} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Mobile App Dev'],
    },
    {
      title: 'Backend & Frameworks',
      icon: <Server className="text-emerald-600" size={20} />,
      skills: ['Node.js', 'Express', 'NestJS', 'MERN Stack', 'REST APIs'],
    },
    {
      title: 'AI & Core Languages',
      icon: <BrainCircuit className="text-blue-600" size={20} />,
      skills: ['Python', 'Machine Learning', 'Deep Learning', 'C++', 'Java'],
    },
    {
      title: 'Databases',
      icon: <Database className="text-amber-600" size={20} />,
      skills: ['PostgreSQL', 'SQL', 'MongoDB'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50/70">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-brand-600 uppercase mb-2">Technical Proficiency</h2>
          <h3 className="text-3xl font-bold text-gray-900 tracking-tight">Languages, Frameworks & Domains</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:border-brand-200 hover:shadow-md transition duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                    {category.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{category.title}</h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-md hover:bg-brand-50 hover:text-brand-700 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
