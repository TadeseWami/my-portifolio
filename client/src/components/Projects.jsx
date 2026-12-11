import React from "react";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import { majorProjects } from "../data/projects";

export default function Projects({ highlightedProjectId }) {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-brand-600 uppercase mb-2">
              <Sparkles size={14} /> Featured Work
            </div>
            <h3 className="text-3xl font-bold text-gray-900 tracking-tight">
              Major Projects
            </h3>
          </div>
          <a
            href="https://github.com/TadeseWami"
            target="_blank"
            rel="noreferrer"
            className="mt-4 md:mt-0 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 transition"
          >
            View More on GitHub <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {majorProjects.map((project) => {
            const isHighlighted = highlightedProjectId === project.id;

            return (
              <div
                key={project.id}
                id={`project-${project.id}`}
                className={`group rounded-2xl overflow-hidden transition duration-300 flex flex-col justify-between border ${
                  isHighlighted
                    ? "border-brand-500 ring-4 ring-brand-500/20 shadow-2xl scale-[1.01]"
                    : "border-gray-200/90 hover:border-gray-300 hover:shadow-xl"
                }`}
              >
                <div>
                  {/* Visual Banner */}
                  <div
                    className={`h-44 bg-gradient-to-tr ${project.gradient} p-6 flex flex-col justify-between relative`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                        {project.category}
                      </span>
                      {isHighlighted && (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-sm">
                          Selected
                        </span>
                      )}
                    </div>
                    <span className="text-white font-bold text-2xl tracking-tight leading-snug">
                      {project.title}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2 py-0.5 bg-brand-50 text-brand-700 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Action Links */}
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-medium">
                  <a
                    href={project.liveUrl}
                    className="inline-flex items-center gap-1 text-brand-600 hover:underline"
                  >
                    Live Demo <ExternalLink size={13} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-900 transition"
                  >
                    <Github size={13} /> Source Code
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
