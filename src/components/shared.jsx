import { MATURITY_LEVELS } from '../data/taxonomy.js';

/**
 * MaturityBadge — displays a maturity label with appropriate color.
 */
export function MaturityBadge({ label, size = 'normal' }) {
  const meta = MATURITY_LEVELS[label] || MATURITY_LEVELS.UNKNOWN;
  const cls = size === 'sm' ? `badge ${meta.badgeClass} text-xs` : `badge ${meta.badgeClass}`;
  return <span className={cls}>{meta.label}</span>;
}

/**
 * ReviewStatusBadge
 */
const REVIEW_META = {
  reviewed:         { label: 'Reviewed',        cls: 'badge-accent' },
  unreviewed:       { label: 'Unreviewed',      cls: 'badge-muted' },
  needs_correction: { label: 'Needs Correction', cls: 'badge-warning' },
  in_progress:      { label: 'In Progress',     cls: 'badge-primary' },
};

export function ReviewBadge({ status }) {
  const meta = REVIEW_META[status] || { label: status, cls: 'badge-muted' };
  return <span className={`badge ${meta.cls}`}>{meta.label}</span>;
}

/**
 * EvidenceStatusBadge
 */
const EVIDENCE_META = {
  detected:         { label: 'Detected',         cls: 'badge-primary' },
  suggested:        { label: 'Suggested',         cls: 'badge-muted' },
  reviewed:         { label: 'Reviewed',          cls: 'badge-accent' },
  needs_correction: { label: 'Needs Correction',  cls: 'badge-warning' },
  unavailable:      { label: 'Unavailable',       cls: 'badge-danger' },
  conflicting:      { label: 'Conflicting',       cls: 'badge-warning' },
};

export function EvidenceBadge({ status }) {
  const meta = EVIDENCE_META[status] || { label: status, cls: 'badge-muted' };
  return <span className={`badge ${meta.cls}`}>{meta.label}</span>;
}

/**
 * RepoAccessBadge
 */
const REPO_META = {
  accessible:   { label: 'Accessible',    cls: 'badge-accent' },
  private:      { label: 'Private',       cls: 'badge-warning' },
  not_found:    { label: 'Not Found',     cls: 'badge-danger' },
  rate_limited: { label: 'Rate Limited',  cls: 'badge-warning' },
  not_checked:  { label: 'Not Checked',   cls: 'badge-muted' },
  error:        { label: 'Error',         cls: 'badge-danger' },
};

export function RepoBadge({ status }) {
  const meta = REPO_META[status] || { label: status, cls: 'badge-muted' };
  return <span className={`badge ${meta.cls}`}>{meta.label}</span>;
}

/**
 * TechTag — technology tag with confirmation style
 */
export function TechTag({ tech, confirmationStatus, onClick }) {
  const tagClass = confirmationStatus === 'confirmed'
    ? 'tag tag-confirmed'
    : confirmationStatus === 'needs_correction'
    ? 'tag tag-needs-review'
    : 'tag tag-suggested';

  const label = tech
    ? `${tech.layer.split(' ')[0]} / ${tech.name}`
    : 'Unknown';

  if (onClick) {
    return (
      <button className={`${tagClass} tag-clickable`} onClick={onClick} type="button">
        {label}
        {confirmationStatus === 'suggested' && (
          <span title="Suggested — not yet reviewed" style={{ opacity: 0.6 }}>?</span>
        )}
      </button>
    );
  }

  return (
    <span className={tagClass} title={`${tech?.category || ''} · ${confirmationStatus}`}>
      {label}
      {confirmationStatus === 'suggested' && (
        <span style={{ opacity: 0.5, fontSize: 10 }}>?</span>
      )}
    </span>
  );
}

/**
 * DetectionMethodBadge
 */
const DETECT_LABELS = {
  dependency_file:     'Dep. File',
  readme:              'README',
  file_extension:      'File Ext.',
  directory_structure: 'Dir. Struct.',
  ci_config:           'CI Config',
  deployment_config:   'Deploy Config',
  declared:            'Declared',
  manual:              'Manual',
};

export function DetectionBadge({ method }) {
  return (
    <span className="badge badge-muted font-mono" style={{ fontSize: 10 }}>
      {DETECT_LABELS[method] || method}
    </span>
  );
}

/**
 * StatusDot — colored status indicator dot
 */
export function StatusDot({ color }) {
  const colorMap = {
    green:  'dot-green',
    yellow: 'dot-yellow',
    red:    'dot-red',
    blue:   'dot-blue',
    gray:   'dot-gray',
    purple: 'dot-purple',
  };
  return <span className={`status-dot ${colorMap[color] || 'dot-gray'}`} aria-hidden />;
}

/**
 * LoadingState
 */
export function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="loading-overlay" role="status" aria-live="polite">
      <div className="spinner" aria-hidden />
      <span>{label}</span>
    </div>
  );
}

/**
 * EmptyState
 */
export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state" role="status">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <p className="empty-state-title">{title}</p>
      {description && <p className="empty-state-desc">{description}</p>}
      {action}
    </div>
  );
}

/**
 * Alert
 */
export function Alert({ type = 'info', children }) {
  const cls = { info: 'alert-info', success: 'alert-success', warning: 'alert-warning', danger: 'alert-danger', neutral: 'alert-neutral' }[type] || 'alert-info';
  return <div className={`alert ${cls}`}>{children}</div>;
}

/**
 * DemoBanner
 */
export function DemoBanner() {
  return (
    <div className="demo-banner" role="note">
      <span>⚠</span>
      <strong>Demonstration Mode</strong> — All displayed projects are sample data. No live repository analysis is connected. Data is stored locally in your browser.
    </div>
  );
}

/**
 * Pagination
 */
export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const range = 2;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - range && i <= currentPage + range)) {
      pages.push(i);
    } else if (
      (i === currentPage - range - 1 || i === currentPage + range + 1) &&
      !pages.includes('…')
    ) {
      pages.push('…');
    }
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        className="page-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ‹
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="page-btn" style={{ cursor: 'default', opacity: 0.4 }}>…</span>
        ) : (
          <button
            key={p}
            className={`page-btn ${p === currentPage ? 'active' : ''}`}
            onClick={() => onPageChange(p)}
            aria-label={`Page ${p}`}
            aria-current={p === currentPage ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}
      <button
        className="page-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  );
}

/**
 * SectionHeader
 */
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="section-header">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/**
 * KVRow — key-value display row
 */
export function KVRow({ label, children }) {
  return (
    <div className="kv-row">
      <span className="kv-key">{label}</span>
      <div className="kv-val">{children || <span className="text-faint">Not specified</span>}</div>
    </div>
  );
}

/**
 * Tabs
 */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(({ id, label, count }) => (
        <button
          key={id}
          role="tab"
          className={`tab ${active === id ? 'active' : ''}`}
          aria-selected={active === id}
          onClick={() => onChange(id)}
          id={`tab-${id}`}
        >
          {label}
          {count != null && (
            <span className="badge badge-muted" style={{ marginLeft: 6 }}>{count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

/**
 * NotFound page component
 */
export function NotFoundPage() {
  return (
    <div className="page">
      <div className="container section" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 80, fontWeight: 800, color: 'var(--color-text-4)', letterSpacing: '-0.04em' }}>404</div>
        <h1 className="page-title" style={{ marginBottom: 'var(--sp-4)' }}>Page not found</h1>
        <p className="page-subtitle" style={{ marginBottom: 'var(--sp-8)' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a href="/" className="btn btn-primary">Go to Home</a>
      </div>
    </div>
  );
}
