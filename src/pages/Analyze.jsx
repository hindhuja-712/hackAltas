import { useState } from 'react';
import {
  GitBranch, Search, AlertTriangle, CheckCircle, HelpCircle,
  Info, ExternalLink, Lock, WifiOff, AlertCircle, ChevronDown, ChevronUp
} from 'lucide-react';
import useStore from '../store/useStore.js';
import { normalizeTechName, getTechById, TAXONOMY } from '../data/taxonomy.js';
import { Alert, DemoBanner, EvidenceBadge } from '../components/shared.jsx';
import './Analyze.css';

function isValidGitHubUrl(url) {
  try {
    const u = new URL(url);
    return u.hostname === 'github.com' && u.pathname.split('/').filter(Boolean).length >= 2;
  } catch { return false; }
}

// Demo analysis — simulated. Not a real live scan.
function runDemoAnalysis(repoUrl) {
  const repoPath = repoUrl.replace('https://github.com/', '');
  const [owner, repo] = repoPath.split('/');

  // Simulate detected files and contents
  return {
    owner,
    repo,
    accessible: true,
    default_branch: 'main',
    stars: Math.floor(Math.random() * 80) + 5,
    last_pushed: new Date(Date.now() - Math.random() * 3e7).toISOString(),
    detected_files: [
      { path: 'package.json', type: 'Dependency Manifest', content: '"react": "^18.2.0", "express": "^4.18.2"' },
      { path: 'requirements.txt', type: 'Dependency Manifest', content: 'fastapi==0.100.0\ntensorflow==2.13.0\nopencv-python==4.8.0' },
      { path: 'Dockerfile', type: 'Deployment Config', content: 'FROM node:18-alpine\nEXPOSE 3000' },
      { path: '.github/workflows/ci.yml', type: 'CI Pipeline', content: 'on: [push]\njobs: build' },
    ],
    candidate_tags: [
      { tech_id: 'react',      confidence: 'high',   source: 'package.json',    method: 'dependency_file', explanation: '"react" listed as a direct dependency.' },
      { tech_id: 'express',    confidence: 'high',   source: 'package.json',    method: 'dependency_file', explanation: '"express" listed as a direct dependency.' },
      { tech_id: 'fastapi',    confidence: 'high',   source: 'requirements.txt', method: 'dependency_file', explanation: 'fastapi found in Python requirements.' },
      { tech_id: 'tensorflow', confidence: 'medium', source: 'requirements.txt', method: 'dependency_file', explanation: 'tensorflow found in requirements. Actual training/inference code not verified.' },
      { tech_id: 'opencv',     confidence: 'high',   source: 'requirements.txt', method: 'dependency_file', explanation: 'opencv-python found in requirements.' },
      { tech_id: 'docker',     confidence: 'medium', source: 'Dockerfile',       method: 'deployment_config', explanation: 'Dockerfile found. Does not confirm live deployment.' },
      { tech_id: 'githubactions', confidence: 'medium', source: '.github/workflows/ci.yml', method: 'ci_config', explanation: 'GitHub Actions workflow detected. Does not confirm passing builds.' },
    ],
    uncertainty_notes: [
      'TensorFlow presence in requirements does not confirm model training or ML inference in production.',
      'Docker configuration found; live deployment accessibility has not been verified.',
      'CI pipeline detected; passing build status not confirmed without live API check.',
      'README was not inspected in this demo — in production mode, README text is checked for additional context.',
    ],
    is_demo: true,
  };
}

export default function AnalyzeRepo() {
  const [repoUrl, setRepoUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [step, setStep] = useState(0);
  const [expandedTag, setExpandedTag] = useState(null);
  const [savedTags, setSavedTags] = useState({});

  const { isDemo, projects, addEvidence, addProjectTechnology, updateProject } = useStore();

  const handleAnalyze = async () => {
    const trimmed = repoUrl.trim();
    if (!trimmed) { setUrlError('Please enter a repository URL.'); return; }
    if (!isValidGitHubUrl(trimmed)) {
      setUrlError('Please enter a valid public GitHub repository URL (e.g. https://github.com/owner/repo).');
      return;
    }
    setUrlError('');
    setResult(null);
    setAnalyzing(true);
    setSavedTags({});

    // Simulate step-by-step progress
    for (let i = 1; i <= 5; i++) {
      await new Promise((r) => setTimeout(r, 400));
      setStep(i);
    }

    const res = runDemoAnalysis(trimmed);
    setResult(res);
    setAnalyzing(false);
    setStep(0);
  };

  const handleSaveTag = (tag, projectId) => {
    if (!projectId) return;
    addProjectTechnology(projectId, {
      technology_id: tag.tech_id,
      confirmation_status: 'suggested',
      detection_method: tag.method,
    });
    addEvidence({
      project_id: projectId,
      technology_id: tag.tech_id,
      evidence_type: tag.method.replace(/_/g, ' '),
      source_path: tag.source,
      observed_value: result.detected_files.find(f => f.path === tag.source)?.content || '',
      explanation: tag.explanation,
      status: 'suggested',
    });
    setSavedTags((s) => ({ ...s, [tag.tech_id]: true }));
  };

  const [linkProjectId, setLinkProjectId] = useState('');

  return (
    <div className="page analyze-page">
      {isDemo && <DemoBanner />}
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Repository Analysis</h1>
          <p className="page-subtitle">
            Submit a public GitHub repository URL to extract technology indicators and evidence.
            Results are candidate suggestions requiring human review.
          </p>
        </div>

        {/* Demo mode notice */}
        <div className="alert alert-warning" style={{ marginBottom: 'var(--sp-6)' }}>
          <AlertTriangle size={16} />
          <div>
            <strong>Demonstration mode — simulated analysis only.</strong> No real GitHub API calls are made.
            Results are generated locally to illustrate the workflow. In production, this module would
            use the GitHub REST API with a configured access token to inspect actual repository files.
            <br /><br />
            <strong>What would be connected in production:</strong> GitHub REST API v3, personal access token via
            environment variable <code>GITHUB_TOKEN</code>, rate limit handling, and private repository support with OAuth.
          </div>
        </div>

        {/* URL input */}
        <div className="analyze-input-area card">
          <div className="card-body">
            <div className="form-group">
              <label className="form-label" htmlFor="repo-url-analyze">
                Public GitHub Repository URL
              </label>
              <div className="analyze-url-row">
                <div className="search-bar" style={{ flex: 1 }}>
                  <GitBranch size={14} className="search-bar-icon" aria-hidden />
                  <input
                    id="repo-url-analyze"
                    type="url"
                    className={`search-input ${urlError ? 'error' : ''}`}
                    placeholder="https://github.com/owner/repository"
                    value={repoUrl}
                    onChange={(e) => { setRepoUrl(e.target.value); setUrlError(''); }}
                    aria-describedby={urlError ? 'repo-url-error' : undefined}
                  />
                </div>
                <button
                  className="btn btn-primary"
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  id="run-analysis-btn"
                  aria-busy={analyzing}
                >
                  {analyzing ? (
                    <><span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />Analysing…</>
                  ) : (
                    <><Search size={14} /> Run Analysis</>
                  )}
                </button>
              </div>
              {urlError && (
                <p className="form-error" id="repo-url-error">
                  <AlertCircle size={12} /> {urlError}
                </p>
              )}
              <p className="form-hint">
                Only public GitHub repositories are supported. Private repositories will be noted as inaccessible.
              </p>
            </div>

            {/* Progress */}
            {analyzing && (
              <div className="analyze-progress animate-fade-in">
                {ANALYSIS_STEPS.map((s, i) => (
                  <div key={i} className={`progress-step ${i < step ? 'done' : i === step - 1 ? 'active' : ''}`}>
                    {i < step ? <CheckCircle size={14} color="var(--color-working)" /> : (
                      i === step - 1
                        ? <div className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
                        : <div className="progress-step-dot" />
                    )}
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="analyze-results animate-fade-in">
            {/* Repo summary */}
            <div className="card repo-summary-card">
              <div className="card-header">
                <span className="text-sm font-semibold">Repository summary</span>
                <span className="badge badge-accent">
                  <CheckCircle size={11} /> Accessible (Demo)
                </span>
              </div>
              <div className="card-body">
                <div className="repo-meta-grid">
                  <div>
                    <p className="text-xs text-muted">Owner / Repository</p>
                    <p className="text-sm font-medium font-mono">{result.owner}/{result.repo}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Default branch</p>
                    <p className="text-sm font-mono">{result.default_branch}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Last pushed</p>
                    <p className="text-sm">{new Date(result.last_pushed).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p>
                  </div>
                </div>

                <div className="detected-files">
                  <p className="text-xs font-semibold text-muted" style={{ marginBottom: 'var(--sp-2)' }}>
                    Files inspected
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.detected_files.map((f, i) => (
                      <span key={i} className="tag font-mono">{f.path}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Uncertainty notes */}
            {result.uncertainty_notes.length > 0 && (
              <div className="alert alert-warning">
                <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Uncertainty and limitations:</strong>
                  <ul style={{ marginTop: 6, paddingLeft: 20, listStyle: 'disc' }}>
                    {result.uncertainty_notes.map((n, i) => (
                      <li key={i} style={{ fontSize: 'var(--text-sm)', marginBottom: 4 }}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Candidate tags */}
            <div>
              <div className="section-header">
                <div>
                  <h2 className="section-title">Candidate Technology Tags ({result.candidate_tags.length})</h2>
                  <p className="section-subtitle">
                    These are suggested tags — not confirmed. Each must be reviewed before being accepted.
                  </p>
                </div>
              </div>

              {/* Link to project */}
              <div className="link-project-row card" style={{ marginBottom: 'var(--sp-4)' }}>
                <div className="card-body flex items-center gap-3 flex-wrap">
                  <span className="text-sm text-muted">Save suggestions to project:</span>
                  <select
                    className="form-select"
                    style={{ maxWidth: 320 }}
                    value={linkProjectId}
                    onChange={(e) => setLinkProjectId(e.target.value)}
                    id="link-project-select"
                    aria-label="Select project to link analysis"
                  >
                    <option value="">Select a project…</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                  </select>
                  {linkProjectId && (
                    <span className="text-xs text-muted">
                      Select "Save" on each tag below to add it to this project.
                    </span>
                  )}
                </div>
              </div>

              <div className="candidate-tags">
                {result.candidate_tags.map((tag) => {
                  const info = getTechById(tag.tech_id);
                  if (!info) return null;
                  const isExpanded = expandedTag === tag.tech_id;
                  const isSaved = savedTags[tag.tech_id];
                  return (
                    <div key={tag.tech_id} className="candidate-card card">
                      <button
                        className="candidate-header"
                        onClick={() => setExpandedTag(isExpanded ? null : tag.tech_id)}
                        aria-expanded={isExpanded}
                      >
                        <div className="flex items-center gap-3 flex-wrap" style={{ flex: 1 }}>
                          <span className="tag tag-suggested">{info.name}</span>
                          <span className="text-xs text-faint">{info.layer} / {info.category}</span>
                          <ConfidenceBadge confidence={tag.confidence} />
                        </div>
                        <div className="flex items-center gap-2">
                          {isSaved && (
                            <span className="badge badge-accent">
                              <CheckCircle size={11} /> Saved
                            </span>
                          )}
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="candidate-body">
                          <div className="evidence-item compact">
                            <div className="evidence-header">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-medium">{tag.method.replace(/_/g, ' ')}</span>
                                <span className="evidence-source">{tag.source}</span>
                                <EvidenceBadge status="suggested" />
                              </div>
                            </div>
                            <p className="evidence-explanation">{tag.explanation}</p>
                          </div>

                          {linkProjectId && !isSaved && (
                            <button
                              className="btn btn-secondary btn-sm"
                              style={{ marginTop: 'var(--sp-2)' }}
                              onClick={() => handleSaveTag(tag, linkProjectId)}
                            >
                              Save to project
                            </button>
                          )}
                          {isSaved && (
                            <p className="text-xs text-muted" style={{ marginTop: 'var(--sp-2)' }}>
                              ✓ Saved as a suggested tag. A reviewer can confirm or correct it on the project page.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Production note */}
            <div className="card analyze-production-note">
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
                <h3 className="text-sm font-semibold">Production integration requirements</h3>
                <p className="text-sm text-muted">To connect live repository analysis, the following configuration is needed:</p>
                <ul style={{ listStyle: 'disc', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <li className="text-sm text-muted">Set <code>VITE_GITHUB_TOKEN</code> environment variable with a GitHub personal access token (read-only scope).</li>
                  <li className="text-sm text-muted">Configure a backend proxy to avoid exposing the token in browser code.</li>
                  <li className="text-sm text-muted">Implement rate limit handling (60 req/hr unauthenticated, 5000 req/hr authenticated).</li>
                  <li className="text-sm text-muted">Extend inspected file patterns: <code>pyproject.toml</code>, <code>Cargo.toml</code>, <code>go.mod</code>, <code>pom.xml</code>, etc.</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ConfidenceBadge({ confidence }) {
  const map = {
    high:   { cls: 'badge-accent',   label: 'High confidence' },
    medium: { cls: 'badge-warning',  label: 'Medium confidence' },
    low:    { cls: 'badge-danger',   label: 'Low confidence' },
  };
  const { cls, label } = map[confidence] || map.low;
  return <span className={`badge ${cls}`}>{label}</span>;
}

const ANALYSIS_STEPS = [
  'Validating URL and checking accessibility',
  'Inspecting dependency manifests',
  'Inspecting directory structure',
  'Inspecting CI and deployment configuration',
  'Normalizing technology tags to taxonomy',
];
