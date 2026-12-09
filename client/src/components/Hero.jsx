import React, { useState } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Code2,
} from "lucide-react";

export default function Hero() {
  const [imgSrc, setImgSrc] = useState("/profile.jpg");

  return (
    <section
      id="hero"
      className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-brand-50/50 via-white to-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold text-brand-700 bg-brand-50/80 border border-brand-200/60 rounded-full shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Available for Full-time Roles & High-Impact Projects
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15] mb-6">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600">
                Tadese
              </span>
              .<br />
              Building Scalable, Resilient Software.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Full Stack Software Engineer building end-to-end web applications
              (MERN &amp; NestJS), machine learning &amp; deep learning systems,
              and mobile apps.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-medium text-white bg-brand-600 rounded-xl hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-500/25 transition duration-200 shadow-sm"
              >
                Explore Projects <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="px-6 py-3.5 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition duration-200 shadow-sm"
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-6 text-gray-400 pt-2 border-t border-gray-100">
              <span className="text-xs font-medium text-gray-500">
                Connect:
              </span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gray-900 transition"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gray-900 transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:contact@tadese.dev"
                className="hover:text-gray-900 transition"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Column: Visually Attractive Showcase Profile Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
              {/* 1. Ambient Dynamic Gradient Glow */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-brand-600 via-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 transition duration-700"></div>

              {/* 2. Glassmorphism Gradient Border Frame */}
              <div className="relative p-2 rounded-3xl bg-gradient-to-b from-white/90 via-indigo-50/50 to-purple-50/30 border border-white/60 shadow-2xl backdrop-blur-sm">
                {/* 3. Image Container with Aspect Ratio */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-b from-indigo-100 to-slate-200 shadow-inner">
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc("/avatar.svg")}
                    alt="Tadese - Software Engineer"
                    className="w-full h-400 object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient vignette overlay at bottom of photo for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent pointer-events-none"></div>

                  {/* Micro caption over photo bottom */}
                  <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
                    <p className="font-bold text-lg leading-tight tracking-tight drop-shadow-md">
                      Tadese
                    </p>
                    <p className="text-xs text-indigo-200 font-medium drop-shadow-sm">
                      Full Stack Software Engineer
                    </p>
                  </div>
                </div>

                {/* 4. Floating Glass Badge (Top Right) */}
                <div className="absolute -top-4 -right-4 sm:-right-6 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/80 shadow-lg shadow-indigo-500/10 flex items-center gap-2 transform group-hover:-translate-y-1 transition duration-300">
                  <div className="p-1.5 rounded-lg bg-brand-50 text-brand-600">
                    <Code2 size={16} />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Expertise
                    </div>
                    <div className="text-xs font-bold text-gray-900">
                      Full Stack Dev
                    </div>
                  </div>
                </div>

                {/* 5. Floating Glass Badge (Bottom Left) */}
                <div className="absolute -bottom-4 -left-4 sm:-left-6 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/80 shadow-lg shadow-indigo-500/10 flex items-center gap-2.5 transform group-hover:translate-y-1 transition duration-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Status
                    </div>
                    <div className="text-xs font-bold text-emerald-700">
                      Open to Work
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Tech Stack Dots below card */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <span className="px-3 py-1 text-[11px] font-mono font-medium text-gray-600 bg-white/80 backdrop-blur border border-gray-200/80 rounded-full shadow-2xs">
                  React
                </span>
                <span className="px-3 py-1 text-[11px] font-mono font-medium text-gray-600 bg-white/80 backdrop-blur border border-gray-200/80 rounded-full shadow-2xs">
                  Node.js
                </span>
                <span className="px-3 py-1 text-[11px] font-mono font-medium text-gray-600 bg-white/80 backdrop-blur border border-gray-200/80 rounded-full shadow-2xs">
                  NestJS
                </span>
                <span className="px-3 py-1 text-[11px] font-mono font-medium text-gray-600 bg-white/80 backdrop-blur border border-gray-200/80 rounded-full shadow-2xs">
                  Python / AI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
