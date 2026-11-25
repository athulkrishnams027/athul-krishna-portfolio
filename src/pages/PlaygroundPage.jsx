import React, { useState } from 'react';
import { 
  Terminal, 
  Play, 
  RotateCcw, 
  Copy, 
  Check, 
  Cpu, 
  ShieldCheck, 
  BookOpen, 
  Layers,
  ChevronRight,
  Code2
} from 'lucide-react';
import { playgroundCategories, playgroundPrograms } from '../data/playgroundData';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';
import './PlaygroundPage.css';

export default function PlaygroundPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProgramId, setActiveProgramId] = useState(playgroundPrograms[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState(playgroundPrograms[0].output);
  const [hasRun, setHasRun] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const filteredPrograms = 
    selectedCategory === 'all'
      ? playgroundPrograms
      : playgroundPrograms.filter((p) => p.category === selectedCategory);

  const activeProgram = 
    playgroundPrograms.find((p) => p.id === activeProgramId) || playgroundPrograms[0];

  const handleSelectProgram = (program) => {
    setActiveProgramId(program.id);
    setIsRunning(false);
    setTerminalOutput(program.output);
    setHasRun(true);
  };

  const handleRunProgram = () => {
    setIsRunning(true);
    setTerminalOutput('');
    setHasRun(false);

    setTimeout(() => {
      setIsRunning(false);
      setTerminalOutput(activeProgram.output);
      setHasRun(true);
    }, 450);
  };

  const handleReset = () => {
    setTerminalOutput('');
    setHasRun(false);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeProgram.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="playground-page">
      <SEOHead
        title="Interactive Java Playground & Algorithm Demonstrator"
        description="Explore and execute real Java algorithms, data structures, Streams, OOP design patterns, and exception handling examples with deterministic outputs and complexity analysis."
      />

      <div className="container">
        <PageHeader
          badge="Interactive Code Lab"
          badgeIcon={Terminal}
          title="Java Playground &amp; Code Lab"
          subtitle="Interactive Algorithm Sandbox, Complexity Analysis &amp; OOP Patterns"
          description="A demonstration environment for exploring core Java algorithms, functional Stream pipelines, and enterprise patterns with zero arbitrary execution risk."
          breadcrumbs={[{ label: 'Playground', to: '/playground' }]}
        />

        {/* Security Banner */}
        <div className="sandbox-security-banner">
          <ShieldCheck size={18} className="banner-shield-icon" />
          <div className="banner-text">
            <strong>Zero-Trust Sandboxed Execution:</strong> All programs execute with
            deterministic JVM simulation outputs. Production server safety is strictly guaranteed
            without remote arbitrary code injection vulnerabilities.
          </div>
        </div>

        {/* Category Pills */}
        <div className="playground-categories">
          {playgroundCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`cat-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Main Playground Workspace: Left Program List, Right Code & Terminal */}
        <div className="playground-layout">
          {/* Left Column: Program Selectors */}
          <aside className="programs-sidebar">
            <h3 className="sidebar-heading">
              <Code2 size={16} /> Sample Programs ({filteredPrograms.length})
            </h3>
            <div className="programs-nav-list">
              {filteredPrograms.map((program) => {
                const isActive = program.id === activeProgram.id;
                return (
                  <button
                    key={program.id}
                    onClick={() => handleSelectProgram(program)}
                    className={`program-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <div className="item-title-row">
                      <span className="program-title-text">{program.title}</span>
                      <ChevronRight size={14} className="arrow-icon" />
                    </div>
                    <div className="item-meta-row">
                      <span className="complexity-badge">
                        Time: {program.complexity.time}
                      </span>
                      <span className="complexity-badge">
                        Space: {program.complexity.space}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Column: Code Viewer & Interactive Console */}
          <main className="playground-main-panel">
            {/* Program Header */}
            <div className="active-program-header">
              <div className="header-info">
                <span className="active-category-tag">
                  {activeProgram.categoryLabel}
                </span>
                <h2 className="active-program-title">{activeProgram.title}</h2>
                <p className="active-program-desc">{activeProgram.description}</p>
              </div>

              <div className="complexity-pill-card">
                <div className="metric-box">
                  <span className="metric-label">Time Complexity</span>
                  <span className="metric-value">{activeProgram.complexity.time}</span>
                </div>
                <div className="metric-divider"></div>
                <div className="metric-box">
                  <span className="metric-label">Space Complexity</span>
                  <span className="metric-value">{activeProgram.complexity.space}</span>
                </div>
              </div>
            </div>

            {/* Explanation Drawer */}
            <div className="explanation-card">
              <h4 className="explanation-title">
                <BookOpen size={15} /> Technical Implementation Analysis
              </h4>
              <ul className="explanation-list">
                {activeProgram.explanation.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Code Editor Window */}
            <div className="code-editor-window">
              <div className="editor-top-bar">
                <div className="window-dots" aria-hidden="true">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                  <span className="editor-filename">{activeProgram.id}.java</span>
                </div>

                <div className="editor-controls">
                  <button
                    onClick={handleCopyCode}
                    className="editor-btn copy-btn"
                    title="Copy code to clipboard"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={14} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy Code
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleRunProgram}
                    disabled={isRunning}
                    className="editor-btn run-btn"
                  >
                    <Play size={14} className={isRunning ? 'spinning' : ''} />
                    {isRunning ? 'Compiling & Running...' : 'Run Program'}
                  </button>
                </div>
              </div>

              <div className="code-content-wrapper">
                <pre className="code-pre">
                  <code>{activeProgram.code}</code>
                </pre>
              </div>
            </div>

            {/* Terminal Output Console */}
            <div className="terminal-console-window">
              <div className="terminal-top-bar">
                <div className="terminal-label">
                  <Terminal size={14} /> JVM Console Output
                </div>
                <div className="terminal-actions">
                  <button
                    onClick={handleReset}
                    className="terminal-clear-btn"
                    title="Clear console output"
                  >
                    <RotateCcw size={13} /> Clear Console
                  </button>
                </div>
              </div>

              <div className="terminal-body">
                {isRunning ? (
                  <div className="terminal-loading">
                    <span className="spinner-dot"></span>
                    <span>$ javac {activeProgram.id}.java &amp;&amp; java {activeProgram.id}</span>
                  </div>
                ) : hasRun ? (
                  <pre className="terminal-pre">
                    <code>{terminalOutput}</code>
                  </pre>
                ) : (
                  <div className="terminal-idle">
                    Click "Run Program" above to simulate compilation and execution in the JVM.
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
