import React, { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [highlightedProjectId, setHighlightedProjectId] = useState(null);
  const highlightTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleSelectProject = (projectId) => {
    setHighlightedProjectId(projectId);

    const target = document.getElementById(`project-${projectId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedProjectId(null);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <Navbar />
      <main>
        <Hero />
        <About onSelectProject={handleSelectProject} />
        <Skills />
        <Projects highlightedProjectId={highlightedProjectId} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
