import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Send, 
  X, 
  Bot, 
  User, 
  HelpCircle, 
  ArrowRight,
  RotateCcw,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { personalInfo, experiences, projects } from '../data/portfolioData';
import { calculatorData } from '../data/calculatorData';
import './AIAssistantModal.css';

const SUGGESTED_PROMPTS = [
  "What is Athul's primary tech stack?",
  "Tell me about the Animal Husbandry project",
  "What are CODE BRO's freelance packages?",
  "What is Athul's experience at Keltron?",
  "How can I get in touch or hire Athul?"
];

export default function AIAssistantModal({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! I'm Athul's Portfolio AI Assistant. I can answer questions about his enterprise Java experience, full-stack projects, tech stack, and CODE BRO freelance packages. How can I help you today?`
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  // Local knowledge-grounded semantic responder
  const generateResponse = (prompt) => {
    const p = prompt.toLowerCase();

    // Skills & Stack
    if (p.includes('tech stack') || p.includes('skills') || p.includes('technologies') || p.includes('java') || p.includes('spring')) {
      return {
        text: `Athul specializes in enterprise Java full-stack engineering:\n\n• Backend: Java 17/21, Spring Boot, Spring Security (JWT, RBAC), Spring Data JPA, Hibernate, REST APIs, Microservices\n• Frontend: React, modern JavaScript (ES6+), HTML5, CSS3\n• Database: PostgreSQL, MySQL, Relational schema design & indexing\n• Tools: Git, GitHub, Docker, Postman, Maven, IntelliJ IDEA, VS Code\n\nWould you like to explore his interactive skills matrix?`,
        link: { label: 'Explore Skills Matrix', to: '/skills' }
      };
    }

    // Animal Husbandry Project
    if (p.includes('animal husbandry') || p.includes('pet shop') || p.includes('breeder')) {
      return {
        text: `The Animal Husbandry Management System is an enterprise platform developed for the Government of Kerala during Athul's tenure at Keltron ITBG.\n\nKey highlights:\n• Microservices backend built with Java 17 and Spring Boot\n• Implemented secure pet shop & animal breeder registration workflows\n• Robust Spring Security with JWT & role-based access control (RBAC)\n• PostgreSQL transactional data integrity and automated verification pipelines.`,
        link: { label: 'View Animal Husbandry Case Study', to: '/projects/animal-husbandry' }
      };
    }

    // Analytical Lab Project
    if (p.includes('analytical lab') || p.includes('chemical') || p.includes('laboratory')) {
      return {
        text: `The Analytical Laboratory Management System is an enterprise chemical testing and inventory platform engineered for the Government of Kerala at Keltron ITBG.\n\nAthul contributed to:\n• Chemical-based lab item procurement and inventory modules\n• Complex multi-stage test approval workflows\n• Resolving support tasks in live production environments.`,
        link: { label: 'View Analytical Lab Case Study', to: '/projects/analytical-laboratory' }
      };
    }

    // Keltron Experience
    if (p.includes('keltron') || p.includes('experience') || p.includes('work history') || p.includes('job')) {
      return {
        text: `Athul is currently a Software Apprentice in the Java Team at Keltron ITBG (Trivandrum):\n\n• Completed 80+ enterprise tasks across Kerala Government projects\n• Engineered REST APIs with Spring Boot, Spring Data JPA, and PostgreSQL\n• Gained deep experience in distributed systems, transaction safety, and live production debugging.`,
        link: { label: 'View Experience Timeline', to: '/experience' }
      };
    }

    // CODE BRO Freelance Packages
    if (p.includes('code bro') || p.includes('package') || p.includes('pricing') || p.includes('cost') || p.includes('freelance') || p.includes('rate')) {
      return {
        text: `CODE BRO is Athul's freelance web development business (Build. Innovate. Elevate):\n\n• Starter Website: ₹7,999 (Up to 3 pages, fast launch, 3–5 days)\n• Professional Website: ₹17,999 (Up to 7 pages, custom UX, 7–10 days)\n• Premium Web Application: ₹34,999+ (Full-stack, DB, auth, 14–21 days)\n• Monthly Maintenance: From ₹499/mo\n\nYou can use the interactive Quotation Calculator on the CODE BRO page!`,
        link: { label: 'Open Quotation Calculator', to: '/code-bro#calculator' }
      };
    }

    // Resume / CV
    if (p.includes('resume') || p.includes('cv') || p.includes('download')) {
      return {
        text: `Athul's verified online resume is available with full academic and professional credentials, formatted for high-fidelity printing and PDF export.`,
        link: { label: 'View Online Resume', to: '/resume' }
      };
    }

    // Contact / Hiring
    if (p.includes('contact') || p.includes('hire') || p.includes('email') || p.includes('phone') || p.includes('whatsapp')) {
      return {
        text: `You can reach Athul directly through multiple verified channels:\n\n• Email: athulkrishnams027@gmail.com\n• Phone: +91 94951 47879\n• Location: Trivandrum, Kerala, India\n• LinkedIn: linkedin.com/in/athulkrishnams\n• WhatsApp: https://wa.me/919495147879`,
        link: { label: 'Go to Contact Page', to: '/contact' }
      };
    }

    // Default Fallback
    return {
      text: `Athul Krishna M S is a Java Full Stack Developer with enterprise experience at Keltron ITBG (Kerala Govt projects) and founder of CODE BRO freelance web development.\n\nYou can ask me about his tech stack, enterprise projects, experience timeline, or freelance pricing!`,
      link: null
    };
  };

  const handleSend = (textToSend) => {
    const userText = textToSend || inputValue;
    if (!userText.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate response latency
    setTimeout(() => {
      const responseData = generateResponse(userText);
      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: responseData.text,
        link: responseData.link
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handlePromptClick = (prompt) => {
    handleSend(prompt);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        text: `Conversation reset. How can I help you regarding Athul's engineering experience or freelance development?`
      }
    ]);
  };

  return (
    <div className="ai-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="ai-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <header className="ai-modal-header">
          <div className="header-branding">
            <div className="ai-avatar-badge">
              <Sparkles size={16} />
            </div>
            <div className="ai-title-wrap">
              <h3 className="ai-title">Athul's Portfolio Assistant</h3>
              <span className="ai-subtitle">Verified Profile &amp; Knowledge Engine</span>
            </div>
          </div>

          <div className="header-actions">
            <button
              onClick={handleResetChat}
              className="ai-action-btn"
              title="Reset conversation"
            >
              <RotateCcw size={14} />
            </button>
            <button
              onClick={onClose}
              className="ai-action-btn close"
              aria-label="Close assistant"
            >
              <X size={16} />
            </button>
          </div>
        </header>

        {/* Security / Privacy Badge */}
        <div className="ai-security-bar">
          <ShieldCheck size={13} />
          <span>Responses grounded strictly in Athul's verified resume and project data.</span>
        </div>

        {/* Messages Flow */}
        <div className="ai-messages-flow">
          {messages.map((m) => (
            <div key={m.id} className={`ai-message-bubble ${m.sender}`}>
              <div className="bubble-avatar">
                {m.sender === 'assistant' ? <Bot size={15} /> : <User size={15} />}
              </div>
              <div className="bubble-content">
                <div className="bubble-text">{m.text}</div>
                {m.link && (
                  <button
                    onClick={() => {
                      onClose();
                      navigate(m.link.to);
                    }}
                    className="ai-deep-link-btn"
                  >
                    <span>{m.link.label}</span>
                    <ArrowRight size={13} />
                  </button>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="ai-message-bubble assistant typing">
              <div className="bubble-avatar">
                <Bot size={15} />
              </div>
              <div className="bubble-content">
                <div className="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="ai-prompts-bar">
          <span className="prompts-label">Suggested:</span>
          <div className="prompts-scroll">
            {SUGGESTED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handlePromptClick(prompt)}
                className="prompt-chip-btn"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          className="ai-input-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask about Athul's skills, Keltron work, projects, or rates..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="ai-input-field"
            aria-label="Ask assistant a question"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="ai-send-btn"
            aria-label="Send message"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
