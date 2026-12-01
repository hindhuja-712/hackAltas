import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CheckCircle, AlertCircle, ArrowLeft, Plus, X, Info
} from 'lucide-react';
import useStore from '../store/useStore.js';
import { DOMAINS, TAXONOMY, getAllTechnologies } from '../data/taxonomy.js';
import { Alert, DemoBanner } from '../components/shared.jsx';
import './SubmitProject.css';

const STEPS = ['Basic Info', 'Problem & Solution', 'Team & Repository', 'Technology'];

function validate(data, step) {
  const errors = {};
  if (step === 0) {
    if (!data.title.trim()) errors.title = 'Project title is required.';
    else if (data.title.length < 5) errors.title = 'Title must be at least 5 characters.';
    if (!data.summary.trim()) errors.summary = 'Summary is required.';
    else if (data.summary.length < 20) errors.summary = 'Summary should be at least 20 characters.';
    if (!data.domain) errors.domain = 'Please select a domain.';
  }
  if (step === 1) {
    if (!data.problem_statement.trim()) errors.problem_statement = 'Problem statement is required.';
    if (!data.proposed_solution.trim()) errors.proposed_solution = 'Proposed solution is required.';
  }
  if (step === 2) {
    if (data.repository_url && !isValidUrl(data.repository_url)) {
      errors.repository_url = 'Please enter a valid URL (e.g., https://github.com/org/repo).';
    }
    if (data.team_raw.trim()) {
      const names = data.team_raw.split('\n').map(s => s.trim()).filter(Boolean);
      if (names.length === 0) errors.team_raw = 'Enter at least one team member name.';
    }
  }
  return errors;
}

function isValidUrl(str) {
  try {
    const u = new URL(str);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

const INITIAL = {
  title: '',
  summary: '',
  domain: '',
  problem_statement: '',
  proposed_solution: '',
  team_raw: '',
  repository_url: '',
  event: '',
  problem_statement_id: '',
  declared_technologies: [],
};

export default function SubmitProject() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);
  const [techSearch, setTechSearch] = useState('');

  const { addProject, isDemo, projects } = useStore();
  const navigate = useNavigate();

  const allTechs = getAllTechnologies();
  const filteredTechs = techSearch.trim()
    ? allTechs.filter(t =>
        t.name.toLowerCase().includes(techSearch.toLowerCase()) ||
        t.layer.toLowerCase().includes(techSearch.toLowerCase()) ||
        t.category.toLowerCase().includes(techSearch.toLowerCase())
      )
    : allTechs;

  const set = (key, val) => {
    setData((d) => ({ ...d, [key]: val }));
    if (errors[key]) setErrors((e) => { const { [key]: _, ...rest } = e; return rest; });
  };

  const handleNext = () => {
    const errs = validate(data, step);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setStep((s) => s - 1);
    setErrors({});
  };

  const handleSubmit = async () => {
    const errs = validate(data, step);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    // Duplicate check
    const dup = projects.find(
      (p) => p.title.toLowerCase() === data.title.toLowerCase().trim()
    );
    if (dup) {
      setErrors({ title: `A project with this title already exists: "${dup.title}". If this is a different project, please use a more specific title.` });
      setStep(0);
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate async save

    const team = data.team_raw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const id = addProject({
      title: data.title.trim(),
      summary: data.summary.trim(),
      domain: data.domain,
      problem_statement: data.problem_statement.trim(),
      proposed_solution: data.proposed_solution.trim(),
      team_members: team,
      repository_url: data.repository_url.trim() || null,
      event: data.event.trim() || null,
      problem_statement_id: data.problem_statement_id.trim() || null,
      declared_technologies: data.declared_technologies,
    });

    setSubmitting(false);
    setSubmitted(true);
    setSubmittedId(id);
  };

  const toggleTech = (id) => {
    setData((d) => ({
      ...d,
      declared_technologies: d.declared_technologies.includes(id)
        ? d.declared_technologies.filter((t) => t !== id)
        : [...d.declared_technologies, id],
    }));
  };

  if (submitted) {
    return (
      <div className="page submit-page">
        {isDemo && <DemoBanner />}
        <div className="container">
          <div className="submit-success">
            <div className="success-icon">
              <CheckCircle size={48} color="var(--color-working)" />
            </div>
            <h1 className="success-title">Project submitted successfully</h1>
            <p className="success-desc">
              Your project has been added to the HackAtlas repository.
              {isDemo && ' (Demo mode — stored locally in your browser.)'}
            </p>
            <p className="success-desc" style={{ marginTop: 'var(--sp-2)' }}>
              The maturity label is currently set to <strong>Needs Review</strong> and technologies are listed as declared.
              A reviewer can inspect the repository and update these.
            </p>
            <div className="success-actions">
              {submittedId && (
                <Link to={`/projects/${submittedId}`} className="btn btn-primary">
                  View project record
                </Link>
              )}
              <Link to="/explore" className="btn btn-secondary">Browse projects</Link>
              <button className="btn btn-ghost" onClick={() => { setData(INITIAL); setStep(0); setSubmitted(false); setSubmittedId(null); }}>
                Submit another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page submit-page">
      {isDemo && <DemoBanner />}
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Submit a Project</h1>
          <p className="page-subtitle">
            Add your hackathon or academic innovation project to the HackAtlas repository.
            All fields marked <span style={{ color: 'var(--color-danger)' }}>*</span> are required.
          </p>
        </div>

        {/* Step progress */}
        <div className="step-progress">
          {STEPS.map((label, i) => (
            <div key={i} className={`step-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
              <div className="step-num">
                {i < step ? <CheckCircle size={14} /> : i + 1}
              </div>
              <span className="step-label hide-mobile">{label}</span>
            </div>
          ))}
        </div>

        <div className="submit-layout">
          <form className="submit-form card" onSubmit={(e) => e.preventDefault()}>
            {/* ── Step 0: Basic Info ── */}
            {step === 0 && (
              <div className="card-body form-step animate-fade-in">
                <h2 className="form-step-title">Basic Information</h2>

                <div className="form-group">
                  <label className="form-label" htmlFor="title">
                    Project Title <span className="required">*</span>
                  </label>
                  <input
                    id="title"
                    type="text"
                    className={`form-input ${errors.title ? 'error' : ''}`}
                    placeholder="e.g., AgriVision — Crop Disease Detection via Drone Imagery"
                    value={data.title}
                    onChange={(e) => set('title', e.target.value)}
                    maxLength={150}
                    aria-describedby={errors.title ? 'title-error' : undefined}
                    aria-required="true"
                  />
                  {errors.title && <p className="form-error" id="title-error"><AlertCircle size={12} />{errors.title}</p>}
                  <p className="form-hint">{data.title.length}/150 characters</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="summary">
                    Short Summary <span className="required">*</span>
                  </label>
                  <textarea
                    id="summary"
                    className={`form-textarea ${errors.summary ? 'error' : ''}`}
                    placeholder="One to three sentences describing what the project does and who it serves."
                    value={data.summary}
                    onChange={(e) => set('summary', e.target.value)}
                    rows={3}
                    maxLength={400}
                    aria-describedby={errors.summary ? 'summary-error' : undefined}
                    aria-required="true"
                  />
                  {errors.summary && <p className="form-error" id="summary-error"><AlertCircle size={12} />{errors.summary}</p>}
                  <p className="form-hint">{data.summary.length}/400 characters</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="domain">
                    Domain <span className="required">*</span>
                  </label>
                  <select
                    id="domain"
                    className={`form-select ${errors.domain ? 'error' : ''}`}
                    value={data.domain}
                    onChange={(e) => set('domain', e.target.value)}
                    aria-required="true"
                  >
                    <option value="">Select a domain…</option>
                    {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                  {errors.domain && <p className="form-error" id="domain-error"><AlertCircle size={12} />{errors.domain}</p>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="event">Event / Hackathon</label>
                    <input
                      id="event"
                      type="text"
                      className="form-input"
                      placeholder="e.g., SIH 2024, TechFest IIT-B"
                      value={data.event}
                      onChange={(e) => set('event', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ps-id">Problem Statement ID</label>
                    <input
                      id="ps-id"
                      type="text"
                      className="form-input"
                      placeholder="e.g., MED-412"
                      value={data.problem_statement_id}
                      onChange={(e) => set('problem_statement_id', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── Step 1: Problem & Solution ── */}
            {step === 1 && (
              <div className="card-body form-step animate-fade-in">
                <h2 className="form-step-title">Problem & Solution</h2>

                <div className="form-group">
                  <label className="form-label" htmlFor="problem">
                    Problem Statement <span className="required">*</span>
                  </label>
                  <textarea
                    id="problem"
                    className={`form-textarea ${errors.problem_statement ? 'error' : ''}`}
                    placeholder="Describe the specific problem this project addresses. Be concrete about who faces this problem and what the current gap is."
                    value={data.problem_statement}
                    onChange={(e) => set('problem_statement', e.target.value)}
                    rows={5}
                    aria-required="true"
                  />
                  {errors.problem_statement && <p className="form-error"><AlertCircle size={12} />{errors.problem_statement}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="solution">
                    Proposed Solution <span className="required">*</span>
                  </label>
                  <textarea
                    id="solution"
                    className={`form-textarea ${errors.proposed_solution ? 'error' : ''}`}
                    placeholder="Describe what you built or are building. Focus on the approach and key components. Avoid marketing language — describe what actually exists."
                    value={data.proposed_solution}
                    onChange={(e) => set('proposed_solution', e.target.value)}
                    rows={5}
                    aria-required="true"
                  />
                  {errors.proposed_solution && <p className="form-error"><AlertCircle size={12} />{errors.proposed_solution}</p>}
                  <div className="alert alert-neutral form-alert">
                    <Info size={14} />
                    <span>Describe what is <strong>implemented</strong>, not features planned for the future. HackAtlas distinguishes implemented functionality from described intentions.</span>
                  </div>
                </div>
              </div>
            )}

            {/* ── Step 2: Team & Repository ── */}
            {step === 2 && (
              <div className="card-body form-step animate-fade-in">
                <h2 className="form-step-title">Team & Repository</h2>

                <div className="form-group">
                  <label className="form-label" htmlFor="team">
                    Team Members <span className="text-faint text-xs">(one name per line)</span>
                  </label>
                  <textarea
                    id="team"
                    className="form-textarea"
                    placeholder="Arjun Verma&#10;Priya Nair&#10;Rahul Singh"
                    value={data.team_raw}
                    onChange={(e) => set('team_raw', e.target.value)}
                    rows={4}
                  />
                  {errors.team_raw && <p className="form-error"><AlertCircle size={12} />{errors.team_raw}</p>}
                  <p className="form-hint">Include only names appropriate for public display. Do not include personal contact details.</p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="repo-url">Repository URL</label>
                  <input
                    id="repo-url"
                    type="url"
                    className={`form-input ${errors.repository_url ? 'error' : ''}`}
                    placeholder="https://github.com/your-org/your-repo"
                    value={data.repository_url}
                    onChange={(e) => set('repository_url', e.target.value)}
                    aria-describedby={errors.repository_url ? 'repo-url-error' : 'repo-hint'}
                  />
                  {errors.repository_url && (
                    <p className="form-error" id="repo-url-error"><AlertCircle size={12} />{errors.repository_url}</p>
                  )}
                  <p className="form-hint" id="repo-hint">
                    Only public repositories will be analysed. Private repositories will be noted but not accessed.
                  </p>
                </div>
              </div>
            )}

            {/* ── Step 3: Technology ── */}
            {step === 3 && (
              <div className="card-body form-step animate-fade-in">
                <h2 className="form-step-title">Declared Technologies</h2>
                <div className="alert alert-neutral form-alert" style={{ marginBottom: 'var(--sp-4)' }}>
                  <Info size={14} />
                  <span>
                    Selecting technologies here marks them as <strong>declared by the team</strong>.
                    They will be listed separately from technologies detected by repository analysis.
                    Only select technologies that are actually used, not planned.
                  </span>
                </div>

                {data.declared_technologies.length > 0 && (
                  <div className="selected-techs">
                    <p className="text-xs font-semibold text-muted" style={{ marginBottom: 'var(--sp-2)' }}>
                      Selected ({data.declared_technologies.length}):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {data.declared_technologies.map((id) => {
                        const t = allTechs.find((t) => t.id === id);
                        return t ? (
                          <button
                            key={id}
                            type="button"
                            className="tag tag-confirmed"
                            onClick={() => toggleTech(id)}
                            style={{ cursor: 'pointer' }}
                            title="Click to remove"
                          >
                            {t.name} <X size={10} />
                          </button>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}

                <div className="form-group" style={{ marginBottom: 'var(--sp-3)' }}>
                  <label className="form-label" htmlFor="tech-search">Search technologies</label>
                  <input
                    id="tech-search"
                    type="search"
                    className="form-input"
                    placeholder="Filter by name, layer or category…"
                    value={techSearch}
                    onChange={(e) => setTechSearch(e.target.value)}
                  />
                </div>

                <div className="tech-picker">
                  {TAXONOMY.map(({ layer, categories }) => {
                    const layerTechs = filteredTechs.filter(t => t.layer === layer);
                    if (layerTechs.length === 0) return null;
                    return (
                      <div key={layer} className="tech-layer-group">
                        <p className="tech-layer-label">{layer}</p>
                        {categories.map(({ category, technologies }) => {
                          const catTechs = technologies.filter(t =>
                            layerTechs.find(lt => lt.id === t.id)
                          );
                          if (catTechs.length === 0) return null;
                          return (
                            <div key={category} className="tech-category-group">
                              <p className="tech-cat-label">{category}</p>
                              <div className="flex flex-wrap gap-2">
                                {catTechs.map((t) => (
                                  <button
                                    key={t.id}
                                    type="button"
                                    className={`tag ${data.declared_technologies.includes(t.id) ? 'tag-confirmed' : ''} tag-clickable`}
                                    onClick={() => toggleTech(t.id)}
                                    aria-pressed={data.declared_technologies.includes(t.id)}
                                  >
                                    {t.name}
                                    {data.declared_technologies.includes(t.id) && (
                                      <CheckCircle size={10} />
                                    )}
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                  {filteredTechs.length === 0 && (
                    <p className="text-faint text-sm">No technologies match your search.</p>
                  )}
                </div>
              </div>
            )}

            {/* Footer actions */}
            <div className="card-footer form-footer">
              {step > 0 ? (
                <button type="button" className="btn btn-secondary" onClick={handleBack}>
                  <ArrowLeft size={14} /> Back
                </button>
              ) : (
                <Link to="/explore" className="btn btn-ghost">
                  <ArrowLeft size={14} /> Cancel
                </Link>
              )}
              <div className="flex gap-2">
                {step < STEPS.length - 1 ? (
                  <button type="button" className="btn btn-primary" onClick={handleNext} id="next-step-btn">
                    Continue →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSubmit}
                    disabled={submitting}
                    id="submit-project-btn"
                  >
                    {submitting ? (
                      <><span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} /> Saving…</>
                    ) : (
                      <>Submit project</>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>

          {/* Sidebar guidance */}
          <aside className="submit-sidebar">
            <div className="card">
              <div className="card-header"><span className="text-sm font-semibold">Submission guidance</span></div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)', fontSize: 'var(--text-sm)', color: 'var(--color-text-2)' }}>
                <p>After submission, your project will appear in the catalogue with a <strong>Needs Review</strong> maturity label.</p>
                <p>If you provide a public repository URL, a reviewer or you can run an automated analysis to detect technologies and evidence.</p>
                <p>Technology tags you declare here will be marked as <strong>declared</strong> — separate from automatically detected tags.</p>
                <p>You can edit your submission after submitting from the project detail page.</p>
                {isDemo && (
                  <div className="alert alert-warning">
                    <Info size={14} />
                    Demo mode: data is stored in your browser only.
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
