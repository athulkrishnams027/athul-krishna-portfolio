import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Command, 
  FileText, 
  Terminal, 
  Sparkles, 
  FolderGit2, 
  Cpu, 
  Briefcase, 
  BookOpen, 
  ArrowRight, 
  Moon, 
  Sun, 
  Mail, 
  ExternalLink,
  Code2,
  X
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { knowledgeArticles } from '../data/knowledgeData';
import './CommandPalette.css';

export default function CommandPalette({ isOpen, onClose, onOpenTerminal, onOpenAssistant }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  // Handle global keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        // Prevent default browser search behavior
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open palette
          window.dispatchEvent(new CustomEvent('open-command-palette'));
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const items = useMemo(() => {
    const staticItems = [
      // Pages
      { id: 'p-home', category: 'Pages', title: 'Home', subtitle: 'Developer landing page & interactive code editor', icon: Command, action: () => navigate('/') },
      { id: 'p-about', category: 'Pages', title: 'About Athul', subtitle: 'Background, education & software engineering story', icon: FileText, action: () => navigate('/about') },
      { id: 'p-skills', category: 'Pages', title: 'Interactive Skills Explorer', subtitle: 'Backend, Frontend, Database & Tools breakdown', icon: Cpu, action: () => navigate('/skills') },
      { id: 'p-exp', category: 'Pages', title: 'Experience Timeline', subtitle: 'Keltron ITBG, Kompetenzen & TechMagi', icon: Briefcase, action: () => navigate('/experience') },
      { id: 'p-projects', category: 'Pages', title: 'Projects & Case Studies', subtitle: 'Enterprise government & full-stack systems', icon: FolderGit2, action: () => navigate('/projects') },
      { id: 'p-arch', category: 'Pages', title: 'Interactive Architecture Lab', subtitle: 'Microservices & distributed system topologies', icon: Cpu, action: () => navigate('/architecture') },
      { id: 'p-knowledge', category: 'Pages', title: 'Technical Knowledge Base', subtitle: 'Deep dives on Java, Spring Boot & Databases', icon: BookOpen, action: () => navigate('/knowledge') },
      { id: 'p-play', category: 'Pages', title: 'Java Playground & Code Lab', subtitle: 'Deterministic sandbox for algorithms & Streams', icon: Code2, action: () => navigate('/playground') },
      { id: 'p-codebro', category: 'Pages', title: 'CODE BRO Freelance Platform', subtitle: 'Pricing calculator, web development packages & services', icon: Sparkles, action: () => navigate('/code-bro') },
      { id: 'p-resume', category: 'Pages', title: 'Online Resume & Printable CV', subtitle: 'Verified qualifications, skills & experience', icon: FileText, action: () => navigate('/resume') },
      { id: 'p-contact', category: 'Pages', title: 'Contact & Enquiries', subtitle: 'Direct message form, email & social links', icon: Mail, action: () => navigate('/contact') },
      { id: 'p-github', category: 'Pages', title: 'GitHub Developer Activity', subtitle: 'Public repositories, commits & code stats', icon: FolderGit2, action: () => navigate('/github') },

      // Projects
      { id: 'pr-animal', category: 'Projects', title: 'Animal Husbandry Management System', subtitle: 'Kerala Govt microservices, Pet shop & breeder registration', icon: FolderGit2, action: () => navigate('/projects/animal-husbandry') },
      { id: 'pr-lab', category: 'Projects', title: 'Analytical Laboratory System', subtitle: 'Chemical inventory & testing procurement pipeline', icon: FolderGit2, action: () => navigate('/projects/analytical-laboratory') },
      { id: 'pr-student', category: 'Projects', title: 'Student Tracker System', subtitle: 'Academic records, role-based security & attendance', icon: FolderGit2, action: () => navigate('/projects/student-tracker') },

      // Quick Actions & Utilities
      { id: 'act-theme', category: 'Actions', title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, subtitle: 'Toggle website visual appearance', icon: theme === 'dark' ? Sun : Moon, action: () => toggleTheme() },
      { id: 'act-terminal', category: 'Actions', title: 'Open Developer Terminal', subtitle: 'Web CLI with interactive portfolio commands', icon: Terminal, action: () => { onClose(); onOpenTerminal?.(); } },
      { id: 'act-ai', category: 'Actions', title: 'Ask AI Portfolio Assistant', subtitle: 'Conversational assistant with verified answers', icon: Sparkles, action: () => { onClose(); onOpenAssistant?.(); } },
      { id: 'act-email', category: 'Actions', title: 'Copy Email Address', subtitle: 'athulkrishnams027@gmail.com', icon: Mail, action: () => { navigator.clipboard.writeText('athulkrishnams027@gmail.com'); alert('Copied athulkrishnams027@gmail.com to clipboard'); } }
    ];

    // Articles from knowledgeData
    const articleItems = knowledgeArticles.map((art) => ({
      id: `art-${art.id}`,
      category: 'Articles',
      title: art.title,
      subtitle: `${art.categoryLabel} • ${art.readTime}`,
      icon: BookOpen,
      action: () => navigate(`/knowledge?article=${art.id}`)
    }));

    return [...staticItems, ...articleItems];
  }, [theme, toggleTheme, navigate, onClose, onOpenTerminal, onOpenAssistant]);

  // Filter items
  const filteredItems = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Adjust selectedIndex on filter change
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredItems]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="command-palette-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="command-palette-modal" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="palette-input-bar">
          <Search size={18} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search pages, projects, articles (e.g. Java, Spring, Resume)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="palette-search-input"
            aria-label="Command search"
          />
          <button onClick={onClose} className="palette-close-btn" aria-label="Close command palette">
            <kbd>ESC</kbd>
          </button>
        </div>

        {/* Results List */}
        <div className="palette-results-list" ref={listRef}>
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => {
              const IconComp = item.icon;
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  className={`palette-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div className="item-icon-box">
                    <IconComp size={16} />
                  </div>
                  <div className="item-text-box">
                    <div className="item-title-row">
                      <span className="item-title">{item.title}</span>
                      <span className="item-cat-tag">{item.category}</span>
                    </div>
                    <span className="item-subtitle">{item.subtitle}</span>
                  </div>
                  <ArrowRight size={14} className="item-arrow" />
                </div>
              );
            })
          ) : (
            <div className="palette-empty-state">
              <Search size={32} className="empty-icon" />
              <p>No results found for "{query}"</p>
              <span>Try searching for "Projects", "Spring Boot", "Resume", or "CODE BRO"</span>
            </div>
          )}
        </div>

        {/* Keyboard Helper Footer */}
        <div className="palette-footer">
          <div className="footer-keys">
            <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
            <span><kbd>↵</kbd> Select</span>
            <span><kbd>ESC</kbd> Close</span>
          </div>
          <span className="footer-brand">Athul Krishna Platform 4.0</span>
        </div>
      </div>
    </div>
  );
}
