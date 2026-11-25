import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ArrowUp, Sparkles, Terminal, Search } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import InteractiveBackground from './components/InteractiveBackground';

// Dedicated Route Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ArchitecturePage from './pages/ArchitecturePage';
import KnowledgePage from './pages/KnowledgePage';
import PlaygroundPage from './pages/PlaygroundPage';
import CodeBroPage from './pages/CodeBroPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';
import GithubPage from './pages/GithubPage';
import NotFoundPage from './pages/NotFoundPage';

// Interactive Global Tools
import CommandPalette from './components/CommandPalette';
import DeveloperTerminal from './components/DeveloperTerminal';
import AIAssistantModal from './components/AIAssistantModal';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = window.scrollY || document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;
      setScrollProgress(progress);

      if (totalScroll > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onOpenPalette = () => setPaletteOpen(true);
    const onOpenTerm = () => setTerminalOpen(true);
    const onOpenAssist = () => setAssistantOpen(true);

    window.addEventListener('open-command-palette', onOpenPalette);
    window.addEventListener('open-dev-terminal', onOpenTerm);
    window.addEventListener('open-ai-assistant', onOpenAssist);

    return () => {
      window.removeEventListener('open-command-palette', onOpenPalette);
      window.removeEventListener('open-dev-terminal', onOpenTerm);
      window.removeEventListener('open-ai-assistant', onOpenAssist);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <BrowserRouter>
      <div className="portfolio-app">
        {/* Interactive Live Background */}
        <InteractiveBackground />

        {/* Scroll Progress Bar at very top */}
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global Scroll-to-top on route change */}
        <ScrollToTop />

        {/* Global Fixed / Sticky Navbar */}
        <Navbar />

        {/* Main Routed Content */}
        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/knowledge" element={<KnowledgePage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/code-bro" element={<CodeBroPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/github" element={<GithubPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global Floating Quick Tools Toolbar (Right edge) */}
        <aside className="global-floating-toolbar no-print" aria-label="Interactive Quick Actions">
          <button
            onClick={() => setAssistantOpen(true)}
            className="float-action-btn assistant-float-btn"
            title="Ask AI Portfolio Assistant"
            aria-label="Ask AI Portfolio Assistant"
          >
            <Sparkles size={18} />
            <span className="float-btn-tip">AI Assistant</span>
          </button>

          <button
            onClick={() => setTerminalOpen(true)}
            className="float-action-btn terminal-float-btn"
            title="Open Developer CLI Terminal"
            aria-label="Open Developer CLI Terminal"
          >
            <Terminal size={18} />
            <span className="float-btn-tip">Terminal</span>
          </button>

          <button
            onClick={() => setPaletteOpen(true)}
            className="float-action-btn palette-float-btn"
            title="Command Palette (Ctrl+K)"
            aria-label="Command Palette"
          >
            <Search size={18} />
            <span className="float-btn-tip">Ctrl+K</span>
          </button>

          {showBackToTop && (
            <button
              className="float-action-btn top-float-btn"
              onClick={scrollToTop}
              aria-label="Back to top of page"
              title="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          )}
        </aside>

        {/* Global Modals */}
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenAssistant={() => setAssistantOpen(true)}
        />

        <DeveloperTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />

        <AIAssistantModal
          isOpen={assistantOpen}
          onClose={() => setAssistantOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
