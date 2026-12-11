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
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectItem } from './data/portfolioData';

function PortfolioShell() {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];

  const [modalState, setModalState] = useState<{
    projectId: string | null;
    mode: 'preview' | 'interactive';
  }>({ projectId: null, mode: 'preview' });

  const activeProject =
    modalState.projectId
      ? content.projects.find((p) => p.id === modalState.projectId) || null
      : null;

  const openProjectModal = (
    project: ProjectItem,
    mode: 'preview' | 'interactive' = 'preview'
  ) => {
    setModalState({ projectId: project.id, mode });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {content.nav.skipToContent}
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
        project={activeProject}
        initialMode={modalState.mode}
        onClose={() => setModalState({ projectId: null, mode: 'preview' })}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
