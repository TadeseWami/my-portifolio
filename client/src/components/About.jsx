import React, { useState } from "react";
import {
  Layers,
  BrainCircuit,
  Sparkles,
  Play,
  RotateCcw,
  Terminal,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { majorProjects } from "../data/projects";

export default function About({ onSelectProject }) {
  const [execState, setExecState] = useState("idle"); // 'idle' | 'running' | 'done'
  const [lastCommand, setLastCommand] = useState("");

  const handleRunAll = () => {
    setExecState("running");
    setLastCommand("node engineer.json --list-projects");
    setTimeout(() => {
      setExecState("done");
    }, 350);
  };

  const handleLaunchProject = (project) => {
    setExecState("done");
    setLastCommand(`open --project ${project.title}`);
    if (onSelectProject) {
      onSelectProject(project.id);
    }
  };

  return (
    <section id="about" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-brand-600 uppercase mb-2">
              <Sparkles size={14} /> About Me
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
              Engineering with precision, clarity, and purpose.
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              I am a software engineer focused on building full-stack web
              platforms, intelligent AI/ML applications, and cross-platform
              mobile experiences.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From end-to-end web products like{" "}
              <strong className="text-gray-900">FoodDelivery</strong>,{" "}
              <strong className="text-gray-900">QuickShow</strong>, and{" "}
              <strong className="text-gray-900">HouseRent</strong> to AI-driven
              computer vision systems like{" "}
              <strong className="text-gray-900">BunaLens</strong>, I prioritize
              clean code, solid database design, and practical user impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-brand-50 text-brand-600 mt-1 shrink-0">
                  <Layers size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    Full Stack & Mobile
                  </div>
                  <div className="text-xs text-gray-500 leading-relaxed">
                    MERN Stack, React, Node.js, Express, NestJS, TypeScript,
                    HTML/CSS, Mobile Apps
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 mt-1 shrink-0">
                  <BrainCircuit size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    AI, ML & Data
                  </div>
                  <div className="text-xs text-gray-500 leading-relaxed">
                    Python, Machine Learning, Deep Learning, PostgreSQL, SQL,
                    Java, C++
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Executable Interactive JSON Card */}
          <div className="bg-gray-900 rounded-2xl p-5 sm:p-6 shadow-xl border border-gray-800 relative">
            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                <span className="ml-2 font-mono text-xs text-gray-400">
                  engineer.json
                </span>
              </div>

              <button
                type="button"
                onClick={handleRunAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-emerald-500 hover:bg-emerald-400 text-gray-950 transition shadow-sm cursor-pointer"
              >
                {execState === "done" ? (
                  <>
                    <RotateCcw size={13} /> Re-run
                  </>
                ) : (
                  <>
                    <Play size={13} fill="currentColor" /> Run
                  </>
                )}
              </button>
            </div>

            {/* Interactive JSON Content */}
            <div className="font-mono text-xs leading-relaxed text-gray-300 overflow-x-auto">
              <div>{"{"}</div>
              <div className="pl-4">
                <span className="text-indigo-300">"name"</span>:{" "}
                <span className="text-emerald-300">"Tadese"</span>,
              </div>
              <div className="pl-4">
                <span className="text-indigo-300">"title"</span>:{" "}
                <span className="text-emerald-300">"Software Engineer"</span>,
              </div>
              <div className="pl-4">
                <span className="text-indigo-300">"coreExpertise"</span>: [
                <div className="pl-4 text-emerald-300">
                  "Full Stack Web (MERN & NestJS)",
                </div>
                <div className="pl-4 text-emerald-300">
                  "Machine Learning & Deep Learning",
                </div>
                <div className="pl-4 text-emerald-300">
                  "Mobile App Development"
                </div>
                ],
              </div>
              <div className="pl-4">
                <span className="text-indigo-300">"stack"</span>:{" "}
                <span className="text-gray-400">
                  ["C++", "Java", "Python", "JS", "TS", "React", "Node",
                  "Express", "NestJS", "PostgreSQL", "SQL"]
                </span>
                ,
              </div>

              {/* Clickable Major Projects Array */}
              <div className="pl-4 mt-1">
                <span className="text-indigo-300">"majorProjects"</span>: [
                <div className="pl-4 my-1.5 flex flex-wrap gap-2">
                  {majorProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleLaunchProject(project)}
                      title={`Jump to ${project.title}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-600/20 hover:bg-brand-600 text-indigo-200 hover:text-white border border-brand-500/40 transition cursor-pointer"
                    >
                      <span>"{project.title}"</span>
                      <ArrowUpRight size={12} />
                    </button>
                  ))}
                </div>
                ]
              </div>
              <div>{"}"}</div>
            </div>

            {/* Executable Output Console */}
            <div className="mt-5 pt-4 border-t border-gray-800">
              {execState === "idle" && (
                <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Terminal size={13} className="text-emerald-400" />
                    Click <strong className="text-emerald-400">Run</strong> or any project button above
                  </span>
                </div>
              )}

              {execState === "running" && (
                <div className="font-mono text-xs text-amber-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                  $ {lastCommand} ...
                </div>
              )}

              {execState === "done" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-gray-400">$ {lastCommand}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 size={12} /> 4 projects ready
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {majorProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => handleLaunchProject(project)}
                        className="text-left p-2.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700 hover:border-brand-500 transition group cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-white group-hover:text-indigo-300">
                            {project.title}
                          </span>
                          <ArrowUpRight
                            size={13}
                            className="text-gray-500 group-hover:text-indigo-300 transition"
                          />
                        </div>
                        <div className="text-[10px] text-gray-400 truncate mt-0.5">
                          {project.tags.slice(0, 3).join(" · ")}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
