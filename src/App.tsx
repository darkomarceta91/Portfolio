/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [modalState, setModalState] = useState<{
    project: ProjectItem | null;
    mode: 'preview' | 'interactive';
  }>({ project: null, mode: 'preview' });

  const openProjectModal = (
    project: ProjectItem,
    mode: 'preview' | 'interactive' = 'preview'
  ) => {
    setModalState({ project, mode });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onSelectProject={(project) => openProjectModal(project, 'interactive')} />
        <About />
        <Projects onOpenProject={openProjectModal} />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={modalState.project}
        initialMode={modalState.mode}
        onClose={() => setModalState({ project: null, mode: 'preview' })}
      />
    </div>
  );
}
