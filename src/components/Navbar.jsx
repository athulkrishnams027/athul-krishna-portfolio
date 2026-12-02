import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  FileDown,
  Terminal,
  Sparkles,
  Briefcase,
  Github,
  Send,
  Sun,
  Moon,
  Search,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  FileText
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/downloadResume';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Desktop primary navigation links
  const primaryNavLinks = [
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Experience', path: '/experience' },
    { name: 'Architecture', path: '/architecture' },
    { name: 'Knowledge', path: '/knowledge' },
    { name: 'Playground', path: '/playground' },
    { name: 'CODE BRO', path: '/code-bro', isCodeBro: true }
  ];

  // Mobile navigation comprehensive list
  const mobileNavLinks = [
    { name: 'Home', path: '/', icon: Terminal },
    { name: 'About Athul', path: '/about', icon: FileText },
    { name: 'Projects & Systems', path: '/projects', icon: Layers },
    { name: 'Skills & Tools', path: '/skills', icon: Cpu },
    { name: 'Experience Timeline', path: '/experience', icon: Briefcase },
    { name: 'Architecture Lab', path: '/architecture', icon: Cpu },
    { name: 'Technical Knowledge', path: '/knowledge', icon: BookOpen },
    { name: 'Java Playground', path: '/playground', icon: Code2 },
    { name: 'CODE BRO Freelance', path: '/code-bro', isCodeBro: true, icon: Sparkles },
    { name: 'Online Resume', path: '/resume', icon: FileDown },
    { name: 'Contact & Hire', path: '/contact', icon: Send },
    { name: 'GitHub Activity', path: '/github', icon: Github }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu whenever location changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body and html scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const openCommandPalette = () => {
    closeMenu();
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const openTerminal = () => {
    closeMenu();
    window.dispatchEvent(new CustomEvent('open-dev-terminal'));
  };

  const openAssistant = () => {
    closeMenu();
    window.dispatchEvent(new CustomEvent('open-ai-assistant'));
  };

  // Render Mobile Menu Portal to document.body so it is never trapped
  const mobileMenuPortal = typeof document !== 'undefined' && isOpen
    ? createPortal(
        <div
          className={`mobile-nav-overlay open ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          {/* Header with Brand, Theme Toggle & Close Button */}
          <div className="mobile-nav-header">
            <Link to="/" className="navbar-logo" onClick={closeMenu} aria-label="Athul Krishna Home">
              <div className="logo-icon-box">
                <Terminal size={18} className="logo-icon" />
              </div>
              <div className="logo-text">
                <span className="logo-name">Athul Krishna</span>
                <span className="logo-tag">.java</span>
              </div>
            </Link>

            <div className="mobile-header-actions">
              <button
                className="theme-toggle-btn mobile-theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? (
                  <Sun size={20} className="theme-icon sun-icon" />
                ) : (
                  <Moon size={20} className="theme-icon moon-icon" />
                )}
              </button>

              <button
                className="mobile-close-btn"
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Quick Tools Bar in Mobile Menu */}
          <div className="mobile-tools-bar">
            <button onClick={openCommandPalette} className="mobile-tool-btn">
              <Search size={15} />
              <span>Command Palette</span>
              <kbd>⌘K</kbd>
            </button>
            <button onClick={openTerminal} className="mobile-tool-btn">
              <Terminal size={15} />
              <span>CLI Terminal</span>
            </button>
            <button onClick={openAssistant} className="mobile-tool-btn">
              <Sparkles size={15} />
              <span>AI Assistant</span>
            </button>
          </div>

          {/* Navigation Links Scroll Container */}
          <div className="mobile-nav-content">
            <nav className="mobile-nav-body" aria-label="Mobile Main Navigation">
              <ul className="mobile-nav-list">
                {mobileNavLinks.map((link) => {
                  const IconComp = link.icon;
                  return (
                    <li key={link.name} className="mobile-nav-item">
                      <NavLink
                        to={link.path}
                        end={link.path === '/'}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `mobile-nav-link ${isActive ? 'active' : ''} ${link.isCodeBro ? 'code-bro-link' : ''}`
                        }
                      >
                        <span className="mobile-link-icon-wrap">
                          <IconComp size={16} />
                        </span>
                        <span className="mobile-link-text">{link.name}</span>
                        {link.isCodeBro && (
                          <span className="mobile-code-bro-badge">
                            <Sparkles size={12} />
                            <span>Services</span>
                          </span>
                        )}
                        <span className="mobile-link-indicator" aria-hidden="true" />
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Mobile Actions: Resume & Socials */}
            <div className="mobile-nav-footer">
              <a
                href={personalInfo.resumePath}
                download="Athul_Krishna_Resume.pdf"
                className="btn btn-primary mobile-resume-btn"
                onClick={(e) => {
                  closeMenu();
                  handleResumeDownload(e, personalInfo.resumePath);
                }}
                title="Download Athul Krishna's Resume (PDF)"
              >
                <FileDown size={18} />
                <span>Download Resume (PDF)</span>
              </a>

              <div className="mobile-footer-meta">
                <span className="mobile-meta-location">{personalInfo.title} • {personalInfo.location}</span>
                <div className="mobile-socials-row">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-social-icon"
                    aria-label="GitHub Profile"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={personalInfo.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-social-icon"
                    aria-label="LinkedIn Profile"
                  >
                    <Briefcase size={18} />
                  </a>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className="mobile-social-icon"
                    aria-label="Contact Athul"
                  >
                    <Send size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          {/* Brand Logo */}
          <Link to="/" className="navbar-logo" onClick={closeMenu} aria-label="Athul Krishna Home">
            <div className="logo-icon-box">
              <Terminal size={18} className="logo-icon" />
            </div>
            <div className="logo-text">
              <span className="logo-name">Athul Krishna</span>
              <span className="logo-tag">.java</span>
            </div>
          </Link>

          {/* Desktop Navigation (Centered) */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              {primaryNavLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''} ${link.isCodeBro ? 'code-bro-link' : ''}`
                    }
                  >
                    {link.isCodeBro && <Sparkles size={13} className="code-bro-sparkle" />}
                    <span>{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions (Right: Command Palette, Terminal, Theme Toggle & Resume Button) */}
          <div className="desktop-actions">
            {/* Quick Command Palette Button */}
            <button
              onClick={openCommandPalette}
              className="nav-cmd-btn"
              title="Quick Search & Command Palette (Ctrl+K / Cmd+K)"
              aria-label="Search and command palette"
            >
              <Search size={14} className="nav-cmd-search-icon" />
              <span className="nav-cmd-label">Search</span>
              <kbd className="nav-cmd-kbd">⌘K</kbd>
            </button>

            {/* Developer Terminal Toggle */}
            <button
              onClick={openTerminal}
              className="theme-toggle-btn nav-terminal-icon-btn"
              title="Open Developer Terminal"
              aria-label="Open Developer Terminal"
            >
              <Terminal size={16} />
            </button>

            {/* Theme Toggle */}
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun size={18} className="theme-icon sun-icon" />
              ) : (
                <Moon size={18} className="theme-icon moon-icon" />
              )}
            </button>

            {/* Direct Resume PDF Download */}
            <a
              href={personalInfo.resumePath}
              download="Athul_Krishna_Resume.pdf"
              onClick={(e) => handleResumeDownload(e, personalInfo.resumePath)}
              className="btn btn-primary btn-sm nav-resume-btn"
              title="Download Athul Krishna's Verified Resume (PDF)"
            >
              <FileDown size={14} />
              <span className="resume-label">Resume</span>
            </a>
          </div>

          {/* Mobile Right Controls: Search, Theme Toggle + Hamburger Toggle Button */}
          <div className="mobile-header-controls">
            <button
              onClick={openCommandPalette}
              className="theme-toggle-btn"
              aria-label="Open Search Palette"
              title="Search"
            >
              <Search size={18} />
            </button>

            <button
              className="theme-toggle-btn mobile-header-theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun size={19} className="theme-icon sun-icon" />
              ) : (
                <Moon size={19} className="theme-icon moon-icon" />
              )}
            </button>

            <button
              className="mobile-toggle-btn"
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Render Mobile Portal Directly on Document Body */}
      {mobileMenuPortal}
    </>
  );
}
