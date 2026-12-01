
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ExternalLink, GitBranch, AlertTriangle,
  CheckCircle, XCircle, HelpCircle, Edit, ChevronDown, ChevronUp,
  Eye, Flag, RotateCcw
} from 'lucide-react';
import useStore from '../store/useStore.js';
import { getTechById, MATURITY_LEVELS } from '../data/taxonomy.js';
import {
  MaturityBadge, ReviewBadge, RepoBadge, EvidenceBadge,
  DetectionBadge, KVRow, Tabs, EmptyState, DemoBanner
} from '../components/shared.jsx';
import './ProjectDetail.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'technology', label: 'Technology Stack' },
  { id: 'maturity', label: 'Maturity & Evidence' },
  { id: 'team', label: 'Team & Links' },
  { id: 'reviews', label: 'Review History' },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [reviewNote, setReviewNote] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSaved, setReviewSaved] = useState(false);

  // Maturity assessment states
  const [implementation, setImplementation] = useState('partial');
  const [coreWorkflow, setCoreWorkflow] = useState('partial');
  const [testing, setTesting] = useState('not_tested');
  const [deploymentVerified, setDeploymentVerified] = useState(false);
  const [assessmentSaved, setAssessmentSaved] = useState(false);

  const {
    projects,
    projectTechnologies,
    evidence,
    isDemo,
    addReview,
    getProjectReviews,
    updateProject,
    updateProjectTechnology,
    assessProjectMaturity,
  } = useStore();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="page">
        <div className="container section">
          <EmptyState
            icon={<HelpCircle size={48} />}
            title="Project not found"
            description="This project record doesn't exist or may have been removed."
            action={
              <Link to="/explore" className="btn btn-primary">
                Browse Projects
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const techs = projectTechnologies[id] || [];
  const projectEvidence = evidence.filter((e) => e.project_id === id);
  const reviews = getProjectReviews(id);
  const maturityMeta =
    MATURITY_LEVELS[project.maturity_label] || MATURITY_LEVELS.UNKNOWN;

  const confirmedTechs = techs.filter(
    (t) => t.confirmation_status === 'confirmed'
  );

  const suggestedTechs = techs.filter((t) =>
    ['suggested', 'declared'].includes(t.confirmation_status)
  );

  const needsCorrectionTechs = techs.filter(
    (t) => t.confirmation_status === 'needs_correction'
  );

  // Submit reviewer note
  const handleSubmitReview = () => {
    if (!reviewNote.trim()) return;

    addReview({
      project_id: id,
      reviewer_id: 'demo-reviewer',
      field: 'general',
      previous_value: project.review_status,
      corrected_value: 'note_added',
      reason: reviewNote.trim(),
    });

    setReviewNote('');
    setShowReviewForm(false);
    setReviewSaved(true);
    setTimeout(() => setReviewSaved(false), 3000);
  };

  // Technology review
  const handleTechnologyDecision = (technology, status) => {
    const previousStatus =
      technology.confirmation_status || 'declared';

    const techInfo = getTechById(technology.technology_id);

    updateProjectTechnology(id, technology.technology_id, {
      confirmation_status: status,
    });

    addReview({
      project_id: id,
      reviewer_id: 'demo-reviewer',
      field: `technology:${technology.technology_id}`,
      previous_value: previousStatus,
      corrected_value: status,
      reason: `${techInfo?.name || technology.technology_id}: ${previousStatus} → ${status}`,
    });
  };

  // Project review
  const handleProjectDecision = (status) => {
    const note = reviewNote.trim();

    if (status === 'needs_correction' && !note) {
      setShowReviewForm(true);
      return;
    }

    addReview({
      project_id: id,
      reviewer_id: 'demo-reviewer',
      field: 'project_status',
      previous_value: project.review_status,
      corrected_value: status,
      reason:
        note ||
        (status === 'reviewed'
          ? 'Project approved after review.'
          : 'Corrections requested.'),
    });

    updateProject(id, { review_status: status });

    setReviewNote('');
    setShowReviewForm(false);
    setReviewSaved(true);
    setTimeout(() => setReviewSaved(false), 3000);
  };

  // Maturity assessment
  const handleMaturityAssessment = () => {
    if (!assessProjectMaturity) {
      console.error('assessProjectMaturity action is missing from useStore.');
      return;
    }

    assessProjectMaturity(id, {
      implementation,
      coreWorkflow,
      testing,
      deploymentVerified,
    });

    setAssessmentSaved(true);
    setTimeout(() => setAssessmentSaved(false), 3000);
  };

  const tabCounts = {
    technology: techs.length,
    maturity: projectEvidence.length,
    reviews: reviews.length,
  };

  return (
    <div className="page detail-page">
      {isDemo && <DemoBanner />}

      <div className="container">
        {/* Breadcrumb */}
        <nav
          className="breadcrumb"
          style={{ padding: 'var(--sp-4) 0' }}
          aria-label="Breadcrumb"
        >
          <Link
            to="/explore"
            className="flex items-center gap-1 text-sm text-muted"
          >
            <ArrowLeft size={14} /> Projects
          </Link>

          <span className="breadcrumb-sep">/</span>

          <span className="truncate" style={{ maxWidth: 400 }}>
            {project.title}
          </span>
        </nav>

        {/* Title block */}
        <header className="detail-header">
          <div className="detail-header-main">
            <div className="detail-header-badges">
              <span className="badge badge-muted">{project.domain}</span>

              <MaturityBadge label={project.maturity_label} />

              <ReviewBadge status={project.review_status} />

              {project.event && (
                <span className="badge badge-muted">{project.event}</span>
              )}

              {project.problem_statement_id && (
                <span className="badge badge-muted font-mono">
                  {project.problem_statement_id}
                </span>
              )}
            </div>

            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-summary">{project.summary}</p>
          </div>

          <div className="detail-header-actions">
            <Link to={`/projects/${id}/edit`} className="btn btn-secondary">
              <Edit size={14} /> Edit
            </Link>

            {project.repository_url && (
              <a
                href={project.repository_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GitBranch size={14} />
                Repository
                <ExternalLink size={12} />
              </a>
            )}

            {project.deployment_url && (
              <a
                href={project.deployment_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View Live <ExternalLink size={12} />
              </a>
            )}
          </div>
        </header>

        {/* Limitations */}
        {project.limitations?.length > 0 && (
          <div
            className="alert alert-warning"
            style={{ marginBottom: 'var(--sp-6)' }}
          >
            <AlertTriangle size={16} />

            <div>
              <strong>Known limitations and caveats:</strong>

              <ul
                style={{
                  marginTop: 6,
                  paddingLeft: 20,
                  listStyle: 'disc',
                }}
              >
                {project.limitations.map((item, index) => (
                  <li key={index} className="text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {reviewSaved && (
          <div
            className="alert alert-success"
            style={{ marginBottom: 'var(--sp-4)' }}
          >
            <CheckCircle size={16} />
            Review note saved successfully.
          </div>
        )}

        {/* Tabs */}
        <Tabs
          tabs={TABS.map((t) => ({ ...t, count: tabCounts[t.id] }))}
          active={activeTab}
          onChange={setActiveTab}
        />

        <div className="tab-content animate-fade-in" key={activeTab}>

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="detail-grid">
              <div className="detail-main">
                <div className="detail-section">
                  <h2 className="detail-section-title">
                    Problem Statement
                  </h2>

                  <p className="detail-body-text">
                    {project.problem_statement || 'Not specified.'}
                  </p>
                </div>

                <div className="detail-section">
                  <h2 className="detail-section-title">
                    Proposed Solution
                  </h2>

                  <p className="detail-body-text">
                    {project.proposed_solution || 'Not specified.'}
                  </p>
                </div>

                <div className="detail-section">
                  <h2 className="detail-section-title">
                    Technology Stack (summary)
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    {confirmedTechs.slice(0, 8).map((t) => {
                      const info = getTechById(t.technology_id);

                      return info ? (
                        <span
                          key={t.technology_id}
                          className="tag tag-confirmed"
                        >
                          {info.layer} / {info.name}
                        </span>
                      ) : null;
                    })}

                    {suggestedTechs.length > 0 && (
                      <button
                        className="tag tag-suggested"
                        onClick={() => setActiveTab('technology')}
                      >
                        {suggestedTechs.length} suggested
                      </button>
                    )}
                  </div>

                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ marginTop: 'var(--sp-2)' }}
                    onClick={() => setActiveTab('technology')}
                  >
                    View full stack →
                  </button>
                </div>
              </div>

              <div className="detail-sidebar">
                {/* Project info */}
                <div className="card">
                  <div
                    className="card-header"
                    style={{
                      borderBottom: '1px solid var(--color-border)',
                    }}
                  >
                    <span className="text-sm font-semibold">
                      Project info
                    </span>
                  </div>

                  <div style={{ padding: '0 var(--sp-6)' }}>
                    <KVRow label="Domain">{project.domain}</KVRow>

                    <KVRow label="Maturity">
                      <MaturityBadge label={project.maturity_label} />
                    </KVRow>

                    <KVRow label="Review status">
                      <ReviewBadge status={project.review_status} />
                    </KVRow>

                    <KVRow label="Repository">
                      {project.repository_url && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <a
                            href={project.repository_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm"
                            style={{
                              color: 'var(--color-primary)',
                              wordBreak: 'break-all',
                            }}
                          >
                            {project.repository_url.replace('https://', '')}
                          </a>

                          <RepoBadge
                            status={project.repository_access_status}
                          />
                        </div>
                      )}
                    </KVRow>

                    {project.event && (
                      <KVRow label="Event">{project.event}</KVRow>
                    )}

                    <KVRow label="Created">
                      {new Date(project.created_at).toLocaleDateString(
                        'en-IN',
                        { dateStyle: 'medium' }
                      )}
                    </KVRow>

                    <KVRow label="Last updated">
                      {new Date(project.updated_at).toLocaleDateString(
                        'en-IN',
                        { dateStyle: 'medium' }
                      )}
                    </KVRow>

                    <KVRow label="Last checked">
                      {project.last_checked
                        ? new Date(project.last_checked).toLocaleDateString(
                          'en-IN',
                          { dateStyle: 'medium' }
                        )
                        : 'Not checked'}
                    </KVRow>
                  </div>
                </div>

                {/* Quick review */}
                <div className="card">
                  <div className="card-header">
                    <span className="text-sm font-semibold">
                      Review this record
                    </span>
                  </div>

                  <div
                    className="card-body"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--sp-3)',
                    }}
                  >
                    <p className="text-sm text-muted">
                      Add a reviewer note or correction to this project record.
                      {isDemo &&
                        ' (Demo mode — changes stored locally only.)'}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleProjectDecision('reviewed')}
                      >
                        <CheckCircle size={13} />
                        Approve project
                      </button>

                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          handleProjectDecision('needs_correction')
                        }
                      >
                        <Flag size={13} />
                        Request corrections
                      </button>
                    </div>

                    {!showReviewForm ? (
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setShowReviewForm(true)}
                      >
                        <Flag size={13} />
                        Add reviewer note
                      </button>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 'var(--sp-3)',
                        }}
                      >
                        <textarea
                          className="form-textarea"
                          rows={3}
                          placeholder="Describe the correction or observation…"
                          value={reviewNote}
                          onChange={(e) =>
                            setReviewNote(e.target.value)
                          }
                          aria-label="Review note"
                        />

                        <div className="flex gap-2">
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={handleSubmitReview}
                            disabled={!reviewNote.trim()}
                          >
                            Save note
                          </button>

                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => setShowReviewForm(false)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TECHNOLOGY STACK */}
          {activeTab === 'technology' && (
            <div className="tech-tab">
              <div className="tech-section">
                <h2 className="detail-section-title">
                  Confirmed Technologies ({confirmedTechs.length})
                </h2>

                {confirmedTechs.length === 0 ? (
                  <p className="text-faint text-sm">
                    No confirmed technologies yet.
                  </p>
                ) : (
                  <div className="tech-list">
                    {confirmedTechs.map((t) => (
                      <TechCard
                        key={t.technology_id}
                        t={t}
                        evidence={projectEvidence}
                        onDecision={handleTechnologyDecision}
                      />
                    ))}
                  </div>
                )}
              </div>

              {suggestedTechs.length > 0 && (
                <div className="tech-section">
                  <h2 className="detail-section-title">
                    Suggested Technologies ({suggestedTechs.length})
                    <span
                      className="badge badge-muted"
                      style={{ marginLeft: 8 }}
                    >
                      Pending review
                    </span>
                  </h2>

                  <div className="alert alert-neutral">
                    <HelpCircle size={16} />
                    <span>
                      Suggested technologies have not yet been confirmed
                      by a reviewer.
                    </span>
                  </div>

                  <div className="tech-list">
                    {suggestedTechs.map((t) => (
                      <TechCard
                        key={t.technology_id}
                        t={t}
                        evidence={projectEvidence}
                        onDecision={handleTechnologyDecision}
                      />
                    ))}
                  </div>
                </div>
              )}

              {needsCorrectionTechs.length > 0 && (
                <div className="tech-section">
                  <h2 className="detail-section-title">
                    Flagged for Correction ({needsCorrectionTechs.length})
                  </h2>

                  <div className="tech-list">
                    {needsCorrectionTechs.map((t) => (
                      <TechCard
                        key={t.technology_id}
                        t={t}
                        evidence={projectEvidence}
                        onDecision={handleTechnologyDecision}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MATURITY & EVIDENCE */}
          {activeTab === 'maturity' && (
            <div className="maturity-tab">

              {/* MATURITY ASSESSMENT FORM */}
              <div
                className="card"
                style={{ marginBottom: 'var(--sp-6)' }}
              >
                <div className="card-body">
                  <h2 className="detail-section-title">
                    Assess Project Maturity
                  </h2>

                  <p
                    className="text-sm text-muted"
                    style={{ marginBottom: 'var(--sp-4)' }}
                  >
                    Answer these questions based on the actual implementation
                    and testing of this project.
                  </p>

                  <div className="form-group">
                    <label className="form-label">
                      1. Implementation status
                    </label>

                    <select
                      className="form-select"
                      value={implementation}
                      onChange={(e) =>
                        setImplementation(e.target.value)
                      }
                    >
                      <option value="none">Not implemented</option>
                      <option value="partial">
                        Partially implemented
                      </option>
                      <option value="complete">
                        Fully implemented
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      2. Core workflow status
                    </label>

                    <select
                      className="form-select"
                      value={coreWorkflow}
                      onChange={(e) =>
                        setCoreWorkflow(e.target.value)
                      }
                    >
                      <option value="not_working">
                        Not working
                      </option>
                      <option value="partial">
                        Partially working
                      </option>
                      <option value="working">
                        Fully working
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      3. Testing status
                    </label>

                    <select
                      className="form-select"
                      value={testing}
                      onChange={(e) => setTesting(e.target.value)}
                    >
                      <option value="not_tested">
                        Not tested
                      </option>
                      <option value="failed">
                        Tests failed
                      </option>
                      <option value="passed">
                        Tested successfully
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      4. Deployment verification
                    </label>

                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={deploymentVerified}
                        onChange={(e) =>
                          setDeploymentVerified(e.target.checked)
                        }
                      />

                      I opened the live deployment and verified that
                      it is accessible.
                    </label>
                  </div>

                  <button
                    className="btn btn-primary"
                    style={{ marginTop: 'var(--sp-3)' }}
                    onClick={handleMaturityAssessment}
                  >
                    Calculate Maturity
                  </button>

                  {assessmentSaved && (
                    <div
                      className="alert alert-success"
                      style={{ marginTop: 'var(--sp-4)' }}
                    >
                      <CheckCircle size={16} />
                      Maturity assessment saved successfully!
                    </div>
                  )}
                </div>
              </div>

              {/* CURRENT MATURITY RESULT */}
              <div className="maturity-card card">
                <div className="card-body">
                  <div className="maturity-header">
                    <div>
                      <MaturityBadge label={project.maturity_label} />
                      <h2 className="maturity-title">
                        {maturityMeta.label}
                      </h2>
                    </div>

                    <span className="badge badge-muted">
                      Source:{' '}
                      {project.maturity_source === 'automated'
                        ? 'Automated'
                        : project.maturity_source === 'manual'
                          ? 'Manual review'
                          : project.maturity_source}
                    </span>
                  </div>

                  <p className="maturity-desc">
                    {maturityMeta.description}
                  </p>

                  {project.maturity_explanation && (
                    <div className="maturity-explanation">
                      <h3 className="text-sm font-semibold">
                        Assessment explanation
                      </h3>

                      <p className="text-sm text-muted">
                        {project.maturity_explanation}
                      </p>
                    </div>
                  )}

                  {project.maturity_assessment?.assessed_at && (
                    <p className="text-xs text-faint">
                      Last assessed:{' '}
                      {new Date(
                        project.maturity_assessment.assessed_at
                      ).toLocaleString('en-IN')}
                    </p>
                  )}

                  {maturityMeta.criteria.length > 0 && (
                    <div className="maturity-criteria">
                      <h3 className="text-sm font-semibold">
                        Criteria for this label
                      </h3>

                      <ul>
                        {maturityMeta.criteria.map((c, i) => (
                          <li key={i} className="criteria-item">
                            <CheckCircle
                              size={14}
                              color="var(--color-working)"
                            />
                            <span className="text-sm">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {maturityMeta.insufficient.length > 0 && (
                    <div className="maturity-criteria">
                      <h3 className="text-sm font-semibold">
                        Not sufficient for this label alone
                      </h3>

                      <ul>
                        {maturityMeta.insufficient.map((c, i) => (
                          <li key={i} className="criteria-item">
                            <XCircle
                              size={14}
                              color="var(--color-text-3)"
                            />
                            <span className="text-sm text-muted">
                              {c}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* EVIDENCE RECORDS */}
              <div className="evidence-section">
                <h2 className="detail-section-title">
                  Evidence records ({projectEvidence.length})
                </h2>

                <p
                  className="text-sm text-muted"
                  style={{ marginBottom: 'var(--sp-4)' }}
                >
                  Evidence records link technologies or assessments
                  to their source.
                </p>

                {projectEvidence.length === 0 ? (
                  <EmptyState
                    icon={<Eye size={32} />}
                    title="No evidence recorded"
                    description="Run a repository analysis to collect evidence records, or add one manually."
                  />
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--sp-3)',
                    }}
                  >
                    {projectEvidence.map((ev) => (
                      <EvidenceRecord key={ev.id} ev={ev} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TEAM & LINKS */}
          {activeTab === 'team' && (
            <div className="team-tab">
              <div className="detail-section">
                <h2 className="detail-section-title">
                  Team Members
                </h2>

                {project.team_members?.length > 0 ? (
                  <div className="team-grid">
                    {project.team_members.map((name, i) => (
                      <div key={i} className="team-member card">
                        <div className="card-body flex items-center gap-3">
                          <div className="team-avatar">
                            {name[0]}
                          </div>
                          <span className="text-sm font-medium">
                            {name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-faint text-sm">
                    No team information provided.
                  </p>
                )}
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">
                  Links & Resources
                </h2>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--sp-3)',
                  }}
                >
                  {project.repository_url && (
                    <div className="resource-row">
                      <GitBranch size={16} />

                      <div style={{ flex: 1 }}>
                        <p className="text-sm font-medium">
                          Repository
                        </p>

                        <a
                          href={project.repository_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm"
                          style={{
                            color: 'var(--color-primary)',
                            wordBreak: 'break-all',
                          }}
                        >
                          {project.repository_url}
                        </a>
                      </div>

                      <RepoBadge
                        status={project.repository_access_status}
                      />
                    </div>
                  )}

                  {project.deployment_url && (
                    <div className="resource-row">
                      <ExternalLink size={16} />

                      <div style={{ flex: 1 }}>
                        <p className="text-sm font-medium">
                          Live Deployment
                        </p>

                        <a
                          href={project.deployment_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm"
                          style={{
                            color: 'var(--color-primary)',
                            wordBreak: 'break-all',
                          }}
                        >
                          {project.deployment_url}
                        </a>
                      </div>
                    </div>
                  )}

                  {!project.repository_url &&
                    !project.deployment_url && (
                      <p className="text-faint text-sm">
                        No external links provided.
                      </p>
                    )}
                </div>
              </div>
            </div>
          )}

          {/* REVIEW HISTORY */}
          {activeTab === 'reviews' && (
            <div className="reviews-tab">
              <h2
                className="detail-section-title"
                style={{ marginBottom: 'var(--sp-4)' }}
              >
                Review history ({reviews.length})
              </h2>

              {reviews.length === 0 ? (
                <EmptyState
                  icon={<Eye size={32} />}
                  title="No reviews recorded"
                  description="No corrections or review notes have been added to this project record yet."
                  action={
                    <button
                      className="btn btn-secondary"
                      onClick={() => {
                        setActiveTab('overview');
                        setShowReviewForm(true);
                      }}
                    >
                      Add a review note
                    </button>
                  }
                />
              ) : (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--sp-3)',
                  }}
                >
                  {reviews.map((r) => (
                    <div key={r.id} className="card review-record">
                      <div className="card-body">
                        <div
                          className="flex items-center justify-between"
                          style={{ marginBottom: 'var(--sp-2)' }}
                        >
                          <span className="text-sm font-semibold">
                            {r.reviewer_name || 'Reviewer'}
                          </span>

                          <span className="text-xs text-faint">
                            {new Date(r.reviewed_at).toLocaleDateString(
                              'en-IN',
                              { dateStyle: 'medium' }
                            )}
                          </span>
                        </div>

                        <p className="text-sm text-muted">
                          {r.reason}
                        </p>

                        {r.previous_value && r.corrected_value && (
                          <div className="review-diff">
                            <span className="badge badge-danger">
                              {r.previous_value}
                            </span>

                            <span className="text-xs text-faint">
                              →
                            </span>

                            <span className="badge badge-accent">
                              {r.corrected_value}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// TECHNOLOGY CARD
function TechCard({ t, evidence, onDecision }) {
  const [expanded, setExpanded] = useState(false);

  const info = getTechById(t.technology_id);

  const techEvidence = evidence.filter(
    (e) => e.technology_id === t.technology_id
  );

  if (!info) return null;

  return (
    <div className={`tech-card card ${expanded ? 'expanded' : ''}`}>
      <button
        className="tech-card-header"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <div
          className="flex items-center gap-3 flex-wrap"
          style={{ flex: 1 }}
        >
          <span className="tag tag-confirmed">
            {info.name}
          </span>

          <span className="text-xs text-faint">
            {info.layer} / {info.category}
          </span>

          <DetectionBadge method={t.detection_method} />
        </div>

        <div className="flex items-center gap-2">
          {t.confirmation_status === 'confirmed' && (
            <CheckCircle size={14} color="var(--color-working)" />
          )}

          {t.confirmation_status === 'suggested' && (
            <HelpCircle size={14} color="var(--color-text-3)" />
          )}

          {t.confirmation_status === 'needs_correction' && (
            <AlertTriangle size={14} color="var(--color-warning)" />
          )}

          {expanded ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </div>
      </button>

      {expanded && (
        <div className="tech-card-body">
          <div className="tech-meta">
            <KVRow label="Layer">{info.layer}</KVRow>
            <KVRow label="Category">{info.category}</KVRow>
            <KVRow label="Detection">{t.detection_method}</KVRow>

            <KVRow label="Status">
              <span className="badge badge-muted">
                {t.confirmation_status}
              </span>
            </KVRow>
          </div>

          {techEvidence.length > 0 ? (
            <div className="tech-evidence">
              <p className="text-xs font-semibold text-muted">
                Supporting evidence
              </p>

              {techEvidence.map((ev) => (
                <EvidenceRecord
                  key={ev.id}
                  ev={ev}
                  compact
                />
              ))}
            </div>
          ) : (
            <p className="text-xs text-faint">
              No linked evidence records for this technology.
            </p>
          )}

          <div
            className="flex flex-wrap gap-2"
            style={{ marginTop: 'var(--sp-4)' }}
          >
            <button
              className="btn btn-primary btn-sm"
              onClick={() => onDecision(t, 'confirmed')}
              disabled={t.confirmation_status === 'confirmed'}
            >
              <CheckCircle size={13} />
              Confirm
            </button>

            <button
              className="btn btn-secondary btn-sm"
              onClick={() =>
                onDecision(t, 'needs_correction')
              }
              disabled={
                t.confirmation_status === 'needs_correction'
              }
            >
              <Flag size={13} />
              Flag for correction
            </button>

            <button
              className="btn btn-ghost btn-sm"
              onClick={() => onDecision(t, 'suggested')}
              disabled={t.confirmation_status === 'suggested'}
            >
              <RotateCcw size={13} />
              Reset to pending
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// EVIDENCE RECORD
function EvidenceRecord({ ev, compact = false }) {
  return (
    <div className={`evidence-item ${compact ? 'compact' : ''}`}>
      <div className="evidence-header">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium">
            {ev.evidence_type}
          </span>

          <span className="evidence-source">
            {ev.source_path}
          </span>

          <EvidenceBadge status={ev.status} />
        </div>

        <span className="text-xs text-faint">
          {new Date(ev.observed_at).toLocaleDateString(
            'en-IN',
            { dateStyle: 'medium' }
          )}
        </span>
      </div>

      {ev.observed_value && (
        <div className="evidence-value">
          <code>{ev.observed_value}</code>
        </div>
      )}

      <p className="evidence-explanation">
        {ev.explanation}
      </p>
    </div>
  );
}
