import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ArrowRight, BookOpen, GitBranch, Layers, LayoutDashboard,
  Shield, Zap, Eye, CheckCircle, AlertCircle, HelpCircle
} from 'lucide-react';
import useStore from '../store/useStore.js';
import { MaturityBadge, ReviewBadge, TechTag, DemoBanner } from '../components/shared.jsx';
import { getTechById } from '../data/taxonomy.js';
import './Home.css';

export default function Home() {
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();
  const { projects, projectTechnologies, isDemo } = useStore();

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .slice(0, 3);

  const stats = [
    { label: 'Projects', value: projects.length },
    { label: 'Domains', value: new Set(projects.map(p => p.domain)).size },
    {
      label: 'Technology Tags',
      value: Object.values(projectTechnologies).reduce((acc, arr) => acc + arr.length, 0),
    },
    { label: 'Reviewed', value: projects.filter(p => p.review_status === 'reviewed').length },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) navigate(`/explore?q=${encodeURIComponent(searchVal.trim())}`);
    else navigate('/explore');
  };

  return (
    <div className="page home-page">
      {isDemo && <DemoBanner />}

      {/* Hero */}
      <section className="hero section">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-eyebrow">
              <span className="badge badge-primary">SIH-Aligned Project Repository</span>
            </div>
            <h1 className="hero-title">
              Discover student innovation<br />
              with <span className="hero-accent">evidence-aware</span> clarity
            </h1>
            <p className="hero-sub">
              HackAtlas is a centralized intelligence platform for student hackathon projects.
              Browse verified technology stacks, assess project maturity, and explore the evidence behind every tag.
            </p>

            {/* Search */}
            <form className="hero-search" onSubmit={handleSearch} role="search">
              <div className="hero-search-wrap">
                <Search size={18} className="hero-search-icon" aria-hidden />
                <input
                  type="search"
                  placeholder="Search by project name, domain, technology…"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="hero-search-input"
                  aria-label="Search projects"
                  id="hero-search"
                />
                <button type="submit" className="btn btn-primary hero-search-btn">
                  Search
                </button>
              </div>
            </form>

            {/* Quick filter chips */}
            <div className="hero-chips">
              <span className="hero-chips-label">Explore by domain:</span>
              {['Healthcare & Biotech', 'Agriculture & Food Tech', 'Education Technology', 'Environment & Sustainability', 'Transportation'].map((d) => (
                <Link
                  key={d}
                  to={`/explore?domain=${encodeURIComponent(d)}`}
                  className="filter-chip"
                >
                  {d}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-row">
            {stats.map(({ label, value }) => (
              <div key={label} className="stats-item">
                <span className="stats-value">{value}</span>
                <span className="stats-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent projects */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Recent Projects</h2>
              <p className="section-subtitle">Recently added or updated project records</p>
            </div>
            <Link to="/explore" className="btn btn-secondary">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid-cards">
            {recentProjects.map((project) => (
              <ProjectCard key={project.id} project={project} techs={projectTechnologies[project.id] || []} />
            ))}
          </div>
        </div>
      </section>

      {/* How tagging works */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 'var(--sp-8)' }}>
            <div>
              <h2 className="section-title">Evidence-based technology tagging</h2>
              <p className="section-subtitle">
                Every technology tag in HackAtlas traces back to a specific, verifiable source. Here's how.
              </p>
            </div>
          </div>
          <div className="how-grid">
            {HOW_STEPS.map(({ icon, title, description, note }) => (
              <div key={title} className="how-card card">
                <div className="card-body">
                  <div className="how-icon">{icon}</div>
                  <h3 className="how-title">{title}</h3>
                  <p className="how-desc">{description}</p>
                  {note && <p className="how-note">{note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 'var(--sp-8)' }}>What you can do with HackAtlas</h2>
          <div className="features-grid">
            {FEATURES.map(({ icon, title, desc, link, linkLabel }) => (
              <div key={title} className="feature-item">
                <div className="feature-icon">{icon}</div>
                <div>
                  <h3 className="feature-title">{title}</h3>
                  <p className="feature-desc">{desc}</p>
                  <Link to={link} className="feature-link">
                    {linkLabel} <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card card">
            <div className="card-body cta-inner">
              <div>
                <h2 className="cta-title">Have a project to share?</h2>
                <p className="cta-sub">
                  Submit your hackathon or academic innovation project to the repository.
                  Your team, problem statement, technology stack and evidence will be indexed for discovery.
                </p>
              </div>
              <div className="cta-actions">
                <Link to="/submit" className="btn btn-primary btn-lg">
                  Submit a Project <ArrowRight size={16} />
                </Link>
                <Link to="/explore" className="btn btn-secondary btn-lg">
                  Browse Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="navbar-logo-mark" aria-hidden>⬡</span>
            <span style={{ fontWeight: 600 }}>HackAtlas</span>
          </div>
          <p className="footer-desc">
            SIH Aligned Dynamic Student Hackathon Project Repository with Automated Technology Stack Taxonomy Tagging.
          </p>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/explore">Explore</Link>
            <Link to="/submit">Submit</Link>
            <Link to="/taxonomy">Taxonomy</Link>
            <Link to="/dashboard">Dashboard</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

// ── Project Card (mini) ────────────────────────────────────────────────────────
function ProjectCard({ project, techs }) {
  const displayTechs = techs
    .filter(t => t.confirmation_status === 'confirmed')
    .slice(0, 4);

  return (
    <article className="card card-hover project-card">
      <div className="card-body project-card-body">
        <div className="project-card-meta">
          <span className="badge badge-muted">{project.domain}</span>
          <MaturityBadge label={project.maturity_label} size="sm" />
        </div>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-summary line-clamp-2">{project.summary}</p>
        <div className="project-card-tags">
          {displayTechs.map((t) => {
            const info = getTechById(t.technology_id);
            return info ? (
              <span key={t.technology_id} className="tag">
                {info.name}
              </span>
            ) : null;
          })}
          {techs.length > 4 && (
            <span className="tag text-faint">+{techs.length - 4} more</span>
          )}
        </div>
      </div>
      <div className="card-footer project-card-footer">
        <div className="flex items-center gap-2">
          <ReviewBadge status={project.review_status} />
        </div>
        <Link
          to={`/projects/${project.id}`}
          className="btn btn-secondary btn-sm"
          aria-label={`View ${project.title}`}
        >
          View <ArrowRight size={12} />
        </Link>
      </div>
    </article>
  );
}

// ── Content Constants ──────────────────────────────────────────────────────────
const HOW_STEPS = [
  {
    icon: <GitBranch size={20} />,
    title: '1. Repository inspection',
    description: 'When a public GitHub URL is provided, HackAtlas inspects dependency manifests, directory structure, README, CI configuration and deployment files.',
    note: 'Private repositories are never accessed. Rate limits and permission errors are surfaced directly.',
  },
  {
    icon: <Layers size={20} />,
    title: '2. Taxonomy normalization',
    description: 'Detected package names and file patterns are matched against a three-level taxonomy (Layer → Category → Technology) and normalized to canonical names.',
    note: 'A technology is not tagged from a single mention in arbitrary text. Dependency manifests carry higher confidence than README text.',
  },
  {
    icon: <Eye size={20} />,
    title: '3. Evidence records',
    description: 'Every suggested technology tag links to its source: the exact file path, the observed value, and an explanation of what the evidence does and does not establish.',
    note: '',
  },
  {
    icon: <Shield size={20} />,
    title: '4. Human review',
    description: 'Automated suggestions are marked as "Suggested" until a reviewer confirms, corrects or flags them. Corrections are recorded with a reason and timestamp.',
    note: 'Confirmed tags are visually distinct from automated suggestions throughout the interface.',
  },
];

const FEATURES = [
  {
    icon: <BookOpen size={18} />,
    title: 'Browse the catalogue',
    desc: 'Filter by domain, technology, maturity level, review status, and more. Combine filters and reset cleanly.',
    link: '/explore',
    linkLabel: 'Explore projects',
  },
  {
    icon: <Layers size={18} />,
    title: 'Technology Taxonomy',
    desc: 'Browse the full three-level technology taxonomy: Layer → Category → Technology, with aliases and coverage.',
    link: '/taxonomy',
    linkLabel: 'View taxonomy',
  },
  {
    icon: <GitBranch size={18} />,
    title: 'Analyse a repository',
    desc: 'Submit a GitHub repository URL and run an automated inspection for technology indicators and evidence.',
    link: '/analyze',
    linkLabel: 'Analyse a repo',
  },
  {
    icon: <LayoutDashboard size={18} />,
    title: 'Institution dashboard',
    desc: 'View aggregate statistics: domain distribution, technology spread, maturity breakdown, and review coverage.',
    link: '/dashboard',
    linkLabel: 'Open dashboard',
  },
];
