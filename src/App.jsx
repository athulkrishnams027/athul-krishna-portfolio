import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ArrowUp, Sparkles, Terminal, Search } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import InteractiveBackground from './components/InteractiveBackground';
import HomePage from './pages/HomePage';

// Lazy-loaded route pages for faster initial bundle delivery
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ArchitecturePage = lazy(() => import('./pages/ArchitecturePage'));
const KnowledgePage = lazy(() => import('./pages/KnowledgePage'));
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage'));
const CodeBroPage = lazy(() => import('./pages/CodeBroPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const GithubPage = lazy(() => import('./pages/GithubPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Lazy-loaded interactive global modals (loaded only on demand)
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const DeveloperTerminal = lazy(() => import('./components/DeveloperTerminal'));
const AIAssistantModal = lazy(() => import('./components/AIAssistantModal'));

function RouteLoadingFallback() {
  return (
    <div className="route-loading-fallback" role="status" aria-live="polite">
      <span className="route-loading-spinner" aria-hidden="true" />
      <span>Loading view...</span>
    </div>
  );
}

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const progressBarRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollMetrics = () => {
      rafId = null;
      const totalScroll = window.scrollY || document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress}%`;
      }

      const shouldShow = totalScroll > 400;
      setShowBackToTop((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollMetrics);
      }
    };

    updateScrollMetrics();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onOpenPalette = () => setPaletteOpen(true);
    const onOpenTerm = () => setTerminalOpen(true);
    const onOpenAssist = () => setAssistantOpen(true);
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('open-command-palette', onOpenPalette);
    window.addEventListener('open-dev-terminal', onOpenTerm);
    window.addEventListener('open-ai-assistant', onOpenAssist);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('open-command-palette', onOpenPalette);
      window.removeEventListener('open-dev-terminal', onOpenTerm);
      window.removeEventListener('open-ai-assistant', onOpenAssist);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <BrowserRouter>
      <div className="portfolio-app">
        {/* Interactive Live Background */}
        <InteractiveBackground />

        {/* Scroll Progress Bar (rAF-driven without React re-renders) */}
        <div
          ref={progressBarRef}
          className="scroll-progress-bar"
          style={{ width: '0%' }}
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
          <Suspense fallback={<RouteLoadingFallback />}>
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
          </Suspense>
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

        {/* Global Lazy Modals */}
        <Suspense fallback={null}>
          {paletteOpen && (
            <CommandPalette
              isOpen={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onOpenTerminal={() => setTerminalOpen(true)}
              onOpenAssistant={() => setAssistantOpen(true)}
            />
          )}

          {terminalOpen && (
            <DeveloperTerminal
              isOpen={terminalOpen}
              onClose={() => setTerminalOpen(false)}
            />
          )}

          {assistantOpen && (
            <AIAssistantModal
              isOpen={assistantOpen}
              onClose={() => setAssistantOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </BrowserRouter>
  );
}
