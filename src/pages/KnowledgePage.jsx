import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Calendar, 
  Tag, 
  ChevronRight, 
  Check, 
  Copy, 
  ArrowLeft, 
  Share2, 
  Layers, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { knowledgeCategories, knowledgeArticles } from '../data/knowledgeData';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';
import './KnowledgePage.css';

export default function KnowledgePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [copiedCodeId, setCopiedCodeId] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync with URL query param if present
  useEffect(() => {
    const articleParam = searchParams.get('article');
    if (articleParam) {
      const found = knowledgeArticles.find(
        (a) => a.id === articleParam || a.slug === articleParam
      );
      if (found) {
        setActiveArticleId(found.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [searchParams]);

  const openArticle = (article) => {
    setActiveArticleId(article.id);
    setSearchParams({ article: article.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setActiveArticleId(null);
    setSearchParams({});
  };

  const handleCopyCode = (codeText, id) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleShareArticle = (article) => {
    const url = `${window.location.origin}/knowledge?article=${article.id}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const filteredArticles = useMemo(() => {
    return knowledgeArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const activeArticle = useMemo(() => {
    return knowledgeArticles.find((a) => a.id === activeArticleId) || null;
  }, [activeArticleId]);

  return (
    <div className="knowledge-page">
      <SEOHead
        title={activeArticle ? `${activeArticle.title} | Technical Knowledge` : "Technical Knowledge & Engineering Articles"}
        description={
          activeArticle
            ? activeArticle.summary
            : "In-depth engineering articles on Java 17, Spring Boot, PostgreSQL, Microservices, and Cloud architecture by Athul Krishna M S."
        }
      />

      <div className="container">
        {!activeArticle ? (
          <>
            <PageHeader
              badge="Engineering Knowledge Base"
              badgeIcon={BookOpen}
              title="Technical Articles &amp; Insights"
              subtitle="Java, Spring Boot, Database Optimization &amp; Architecture"
              description="A curated library of technical deep-dives, design patterns, and enterprise architectural principles drawn from hands-on software engineering."
              breadcrumbs={[{ label: 'Knowledge Base', to: '/knowledge' }]}
            />

            {/* Filter and Search Bar */}
            <div className="knowledge-controls">
              <div className="search-box-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search articles by topic, keyword, or technology (e.g. JWT, Indexing, Streams)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="knowledge-search-input"
                  aria-label="Search articles"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="clear-search-btn"
                    aria-label="Clear search"
                  >
                    &times;
                  </button>
                )}
              </div>

              <div className="category-pills">
                {knowledgeCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`category-pill-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="knowledge-results-meta">
              <span>
                Showing <strong>{filteredArticles.length}</strong> technical{' '}
                {filteredArticles.length === 1 ? 'article' : 'articles'}
                {selectedCategory !== 'all' && ` in ${knowledgeCategories.find(c => c.id === selectedCategory)?.name}`}
                {searchQuery && ` matching "${searchQuery}"`}
              </span>
            </div>

            {/* Articles Grid */}
            {filteredArticles.length > 0 ? (
              <div className="knowledge-grid">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="knowledge-card"
                    onClick={() => openArticle(article)}
                  >
                    <div className="card-top-meta">
                      <span className="card-category-tag">
                        {article.categoryLabel}
                      </span>
                      <div className="read-time-pill">
                        <Clock size={13} />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <h2 className="article-card-title">{article.title}</h2>
                    <p className="article-card-summary">{article.summary}</p>

                    <div className="article-tags-row">
                      {article.tags.map((tag, idx) => (
                        <span key={idx} className="article-tag-item">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="card-footer-action">
                      <span className="published-date">
                        <Calendar size={13} /> {article.publishedDate}
                      </span>
                      <button className="read-btn" tabIndex={-1}>
                        Read Deep Dive <ChevronRight size={15} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="no-articles-found">
                <BookOpen size={40} className="empty-icon" />
                <h3>No articles found</h3>
                <p>Try refining your search keyword or selecting a different category.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="reset-filters-btn"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </>
        ) : (
          /* Active Article Reader View */
          <div className="article-reader-container">
            <div className="reader-nav-header">
              <button onClick={closeArticle} className="back-to-library-btn">
                <ArrowLeft size={16} /> Back to Knowledge Base
              </button>
              <div className="reader-actions">
                <button
                  onClick={() => handleShareArticle(activeArticle)}
                  className="share-article-btn"
                  title="Copy direct link to this article"
                >
                  {copiedLink ? (
                    <>
                      <Check size={15} className="text-emerald" /> Link Copied!
                    </>
                  ) : (
                    <>
                      <Share2 size={15} /> Share Article
                    </>
                  )}
                </button>
              </div>
            </div>

            <header className="article-main-header">
              <div className="article-header-meta">
                <span className="card-category-tag large">
                  {activeArticle.categoryLabel}
                </span>
                <span className="meta-separator">&bull;</span>
                <span className="meta-item">
                  <Clock size={14} /> {activeArticle.readTime}
                </span>
                <span className="meta-separator">&bull;</span>
                <span className="meta-item">
                  <Calendar size={14} /> {activeArticle.publishedDate}
                </span>
              </div>
              <h1 className="article-main-title">{activeArticle.title}</h1>
              <p className="article-main-lead">{activeArticle.summary}</p>

              <div className="article-tags-row large">
                {activeArticle.tags.map((tag, idx) => (
                  <span key={idx} className="article-tag-item">
                    #{tag}
                  </span>
                ))}
              </div>
            </header>

            <div className="reader-body-layout">
              {/* Sticky Table of Contents */}
              <aside className="article-toc-sidebar">
                <div className="toc-sticky-card">
                  <h4 className="toc-title">
                    <Layers size={15} /> In this Article
                  </h4>
                  <nav className="toc-nav">
                    {activeArticle.tableOfContents.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="toc-link"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>

              {/* Main Content Stream */}
              <main className="article-content-flow">
                {activeArticle.sections.map((sec, idx) => (
                  <section key={sec.id || idx} id={sec.id} className="article-section-block">
                    <h2 className="section-heading">{sec.heading}</h2>
                    <div className="section-prose">
                      {sec.content.split('\n\n').map((para, pIdx) => (
                        <p key={pIdx}>{para.trim()}</p>
                      ))}
                    </div>

                    {sec.codeSnippet && (
                      <div className="article-code-block">
                        <div className="code-block-header">
                          <span className="code-filename">
                            {sec.codeSnippet.filename || 'Code Snippet'}
                          </span>
                          <div className="code-block-actions">
                            <span className="code-language-badge">
                              {sec.codeSnippet.language}
                            </span>
                            <button
                              onClick={() =>
                                handleCopyCode(sec.codeSnippet.code, `${sec.id}-${idx}`)
                              }
                              className="copy-code-btn"
                              title="Copy code"
                            >
                              {copiedCodeId === `${sec.id}-${idx}` ? (
                                <>
                                  <Check size={14} /> Copied
                                </>
                              ) : (
                                <>
                                  <Copy size={14} /> Copy
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                        <pre className="code-pre-tag">
                          <code>{sec.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}

                {/* Article Footer & Related Articles */}
                <footer className="article-post-footer">
                  <div className="author-bio-card">
                    <div className="author-info">
                      <h4>Athul Krishna M S</h4>
                      <p>
                        Java Full Stack Developer specializing in Spring Boot, REST APIs,
                        PostgreSQL, and cloud microservices.
                      </p>
                    </div>
                  </div>

                  <div className="back-bottom-wrap">
                    <button onClick={closeArticle} className="back-to-library-btn primary">
                      <ArrowLeft size={16} /> Back to All Articles
                    </button>
                  </div>
                </footer>
              </main>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
