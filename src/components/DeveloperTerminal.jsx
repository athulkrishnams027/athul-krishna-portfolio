import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Terminal as TerminalIcon, 
  X, 
  Minus, 
  Maximize2, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo, experiences, skills, projects } from '../data/portfolioData';
import './DeveloperTerminal.css';

export default function DeveloperTerminal({ isOpen, onClose }) {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: `Athul Krishna M S — Interactive Developer Terminal [Version 4.0.0]\nType 'help' for available commands. Try 'about', 'skills', 'projects', or 'experience'.`
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyPointer, setHistoryPointer] = useState(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const inputRef = useRef(null);
  const terminalBodyRef = useRef(null);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    const parts = cmd.split(' ');
    const mainCmd = parts[0];

    // Add to command history
    if (cmd) {
      setCmdHistory((prev) => [...prev, cmd]);
      setHistoryPointer(-1);
    }

    const newEntries = [{ type: 'input', text: `$ ${rawCmd}` }];

    switch (mainCmd) {
      case 'help':
        newEntries.push({
          type: 'output',
          text: `AVAILABLE COMMANDS:
  help        - Display this reference manual
  about       - Overview of Athul Krishna M S
  skills      - Technical skills matrix (Java, Spring, SQL, React)
  experience  - Professional engineering timeline & roles
  projects    - Enterprise & full-stack software systems
  codebro     - Freelance web development business packages
  resume      - Navigate to printable online resume
  github      - Public GitHub profile & repository links
  contact     - Communication channels & location
  theme       - Toggle light / dark mode
  clear       - Clear terminal console screen
  exit        - Close developer terminal`
        });
        break;

      case 'about':
        newEntries.push({
          type: 'output',
          text: `NAME: Athul Krishna M S
ROLE: Java Full Stack Developer
LOCATION: Trivandrum, Kerala, India
FOCUS: Java 17, Spring Boot, Spring Security, REST APIs, Microservices, PostgreSQL, React.
SUMMARY: Currently contributing to Kerala Government enterprise platforms at Keltron ITBG. Specializing in high-throughput backend services and secure database transaction engineering.`
        });
        break;

      case 'skills':
        newEntries.push({
          type: 'output',
          text: `TECHNICAL SKILLS:
• Backend:  Java 17/21, Spring Boot, Spring Security, Hibernate, Spring Data JPA, REST APIs, Microservices
• Frontend: React, JavaScript (ES6+), HTML5, CSS3, Modern UI/UX
• Database: PostgreSQL, MySQL, Relational Schema Design, Indexing
• Tools:    Git, GitHub, Docker, Maven, Postman, IntelliJ IDEA, VS Code, Vercel`
        });
        break;

      case 'experience':
        newEntries.push({
          type: 'output',
          text: experiences.map(e => `[${e.period}] ${e.role} @ ${e.company}\n  ${e.description}`).join('\n\n')
        });
        break;

      case 'projects':
        newEntries.push({
          type: 'output',
          text: projects.map(p => `• ${p.title} ${p.isGovernment ? '(Kerala Govt)' : ''}\n  Stack: ${p.technologies.slice(0, 4).join(', ')}\n  Link: /projects/${p.id}`).join('\n\n')
        });
        break;

      case 'codebro':
        newEntries.push({
          type: 'output',
          text: `CODE BRO — Build. Innovate. Elevate.
Freelance Web Development by Athul Krishna:
• Starter Website: ₹7,999 (3-5 days delivery)
• Professional Website: ₹17,999 (7-10 days delivery)
• Premium Web Application: ₹34,999+ (14-21 days delivery)
Visit /code-bro to configure the interactive Quotation Calculator!`
        });
        break;

      case 'resume':
        newEntries.push({
          type: 'output',
          text: `Navigating to /resume...`
        });
        navigate('/resume');
        break;

      case 'github':
        newEntries.push({
          type: 'output',
          text: `GitHub: https://github.com/athulkrishnams027\nRepositories: Animal-Husbandry-System, Analytical-Lab-System, Student-Tracker, Portfolio-2.0`
        });
        break;

      case 'contact':
        newEntries.push({
          type: 'output',
          text: `Email:    ${personalInfo.email}\nPhone:    +91 92075 91476\nLinkedIn: ${personalInfo.linkedIn}\nWhatsApp: https://wa.me/919207591476`
        });
        break;

      case 'theme':
        toggleTheme();
        newEntries.push({
          type: 'output',
          text: `Theme toggled successfully.`
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      case '':
        break;

      default:
        newEntries.push({
          type: 'error',
          text: `command not found: ${rawCmd}. Type 'help' for a list of valid commands.`
        });
        break;
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextPtr = historyPointer === -1 ? cmdHistory.length - 1 : Math.max(0, historyPointer - 1);
        setHistoryPointer(nextPtr);
        setInputVal(cmdHistory[nextPtr] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyPointer !== -1) {
        const nextPtr = historyPointer + 1;
        if (nextPtr < cmdHistory.length) {
          setHistoryPointer(nextPtr);
          setInputVal(cmdHistory[nextPtr]);
        } else {
          setHistoryPointer(-1);
          setInputVal('');
        }
      }
    }
  };

  return (
    <div className="dev-terminal-backdrop" onClick={onClose}>
      <div 
        className={`dev-terminal-window ${isMaximized ? 'maximized' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Title Bar */}
        <div className="dev-terminal-titlebar">
          <div className="titlebar-left">
            <span className="window-dot dot-close" onClick={onClose} title="Close"></span>
            <span className="window-dot dot-min" onClick={onClose} title="Minimize"></span>
            <span 
              className="window-dot dot-max" 
              onClick={() => setIsMaximized(!isMaximized)} 
              title="Maximize"
            ></span>
            <span className="terminal-title-text">
              <TerminalIcon size={14} /> athul@portfolio-terminal:~
            </span>
          </div>

          <div className="titlebar-right">
            <button 
              onClick={() => setHistory([])} 
              className="titlebar-action-btn"
              title="Clear Terminal"
            >
              <RotateCcw size={13} />
            </button>
            <button 
              onClick={() => setIsMaximized(!isMaximized)} 
              className="titlebar-action-btn"
              title={isMaximized ? "Restore" : "Maximize"}
            >
              <Maximize2 size={13} />
            </button>
            <button 
              onClick={onClose} 
              className="titlebar-action-btn close-btn"
              title="Close"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div 
          className="dev-terminal-body" 
          ref={terminalBodyRef}
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((entry, idx) => (
            <div key={idx} className={`term-line term-line-${entry.type}`}>
              <pre>{entry.text}</pre>
            </div>
          ))}

          {/* Active Command Prompt */}
          <div className="term-active-prompt">
            <span className="prompt-label">athul@engine:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="term-input"
              spellCheck="false"
              autoCapitalize="none"
              autoComplete="off"
              autoFocus
            />
          </div>
        </div>
      </div>
    </div>
  );
}
