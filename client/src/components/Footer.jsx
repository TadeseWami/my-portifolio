import React from "react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight">
              Tadese<span className="text-brand-500">.dev</span>
            </span>
            <span className="text-gray-500 text-sm">
              | Full Stack Software Engineer
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition flex items-center gap-1.5"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition flex items-center gap-1.5"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href="mailto:contact@tadese.dev"
              className="hover:text-white transition flex items-center gap-1.5"
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Tadese. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            Built with React, Node.js Express, Tailwind CSS & Canva UI
            inspirations.
          </p>
        </div>
      </div>
    </footer>
  );
}
