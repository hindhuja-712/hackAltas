import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search, X, ChevronDown, ArrowRight, SlidersHorizontal, ArrowUpDown
} from 'lucide-react';
import useStore from '../store/useStore.js';
import { getTechById, DOMAINS, getLayers, getAllTechnologies, MATURITY_LEVELS } from '../data/taxonomy.js';
import { MaturityBadge, ReviewBadge, RepoBadge, Pagination, EmptyState, LoadingState, DemoBanner } from '../components/shared.jsx';
import './Explore.css';

const PER_PAGE = 9;

const SORT_OPTIONS = [
  { value: 'updated_at', label: 'Last Updated' },
  { value: 'created_at', label: 'Newest First' },
  { value: 'title', label: 'Title A–Z' },
  { value: 'maturity', label: 'Maturity' },
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const {
    searchQuery, filters, sortBy, currentPage,
    setSearchQuery, setFilter, resetFilters, setSortBy, setCurrentPage,
    getFilteredProjects, projectTechnologies, isDemo,
  } = useStore();

  // Sync URL params to store on mount
  useEffect(() => {
    const q = searchParams.get('q');
    const domain = searchParams.get('domain');
    if (q && q !== searchQuery) setSearchQuery(q);
    if (domain && domain !== filters.domain) setFilter('domain', domain);
  }, []); // eslint-disable-line

  const [localSearch, setLocalSearch] = useState(searchQuery);

  const allFiltered = getFilteredProjects();
  const totalPages = Math.max(1, Math.ceil(allFiltered.length / PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = allFiltered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const hasActiveFilters =
    searchQuery || filters.domain || filters.layer || filters.technology ||
    filters.maturity || filters.reviewStatus || filters.hasRepo;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setCurrentPage(1);
  };

  const handleSearchClear = () => {
    setLocalSearch('');
    setSearchQuery('');
  };

  const layers = getLayers();
  const allTechs = getAllTechnologies();
  const techsForLayer = filters.layer
    ? allTechs.filter(t => t.layer === filters.layer)
    : allTechs;

  return (
    <div className="page explore-page">
      {isDemo && <DemoBanner />}
      <div className="container">
        {/* Page header */}
        <div className="page-header">
          <h1 className="page-title">Explore Projects</h1>
          <p className="page-subtitle">
            Browse the HackAtlas project catalogue. Search by name, domain, technology or maturity.
          </p>
        </div>

        {/* Controls row */}
        <div className="explore-controls">
          {/* Search */}
          <form className="search-bar explore-search" onSubmit={handleSearchSubmit} role="search">
            <Search size={14} className="search-bar-icon" aria-hidden />
            <input
              type="search"
              className="search-input"
              placeholder="Search title, summary, domain…"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              aria-label="Search projects"
              id="explore-search"
            />
            {localSearch && (
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)' }}
                onClick={handleSearchClear}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </form>

          {/* Filter toggle */}
          <button
            className={`btn btn-secondary ${filtersOpen || hasActiveFilters ? 'active' : ''}`}
            onClick={() => setFiltersOpen(!filtersOpen)}
            id="toggle-filters-btn"
            aria-expanded={filtersOpen}
          >
            <SlidersHorizontal size={14} />
            Filters
            {hasActiveFilters && <span className="badge badge-primary" style={{ marginLeft: 4 }}>●</span>}
          </button>

          {/* Sort */}
          <div className="sort-wrap">
            <ArrowUpDown size={13} color="var(--color-text-3)" />
            <select
              className="form-select sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort by"
              id="sort-select"
            >
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <Link to="/submit" className="btn btn-primary hide-mobile">
            + Submit Project
          </Link>
        </div>

        {/* Filters panel */}
        {filtersOpen && (
          <div className="filters-panel card animate-fade-in">
            <div className="card-body filters-body">
              <div className="filters-grid">
                {/* Domain */}
                <div className="form-group">
                  <label className="form-label" htmlFor="filter-domain">Domain</label>
                  <select
                    id="filter-domain"
                    className="form-select"
                    value={filters.domain}
                    onChange={(e) => setFilter('domain', e.target.value)}
                  >
                    <option value="">All domains</option>
                    {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                {/* Layer */}
                <div className="form-group">
                  <label className="form-label" htmlFor="filter-layer">Technology Layer</label>
                  <select
                    id="filter-layer"
                    className="form-select"
                    value={filters.layer}
                    onChange={(e) => {
                      setFilter('layer', e.target.value);
                      setFilter('technology', ''); // reset tech when layer changes
                    }}
                  >
                    <option value="">All layers</option>
                    {layers.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>

                {/* Technology */}
                <div className="form-group">
                  <label className="form-label" htmlFor="filter-tech">Technology</label>
                  <select
                    id="filter-tech"
                    className="form-select"
                    value={filters.technology}
                    onChange={(e) => setFilter('technology', e.target.value)}
                  >
                    <option value="">All technologies</option>
                    {techsForLayer.map((t) => (
                      <option key={t.id} value={t.id}>{t.name} ({t.layer})</option>
                    ))}
                  </select>
                </div>

                {/* Maturity */}
                <div className="form-group">
                  <label className="form-label" htmlFor="filter-maturity">Maturity</label>
                  <select
                    id="filter-maturity"
                    className="form-select"
                    value={filters.maturity}
                    onChange={(e) => setFilter('maturity', e.target.value)}
                  >
                    <option value="">All maturity levels</option>
                    {Object.entries(MATURITY_LEVELS).map(([key, val]) => (
                      <option key={key} value={key}>{val.label}</option>
                    ))}
                  </select>
                </div>

                {/* Review status */}
                <div className="form-group">
                  <label className="form-label" htmlFor="filter-review">Review Status</label>
                  <select
                    id="filter-review"
                    className="form-select"
                    value={filters.reviewStatus}
                    onChange={(e) => setFilter('reviewStatus', e.target.value)}
                  >
                    <option value="">All statuses</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="unreviewed">Unreviewed</option>
                    <option value="needs_correction">Needs Correction</option>
                    <option value="in_progress">In Progress</option>
                  </select>
                </div>

                {/* Has repo */}
                <div className="form-group">
                  <label className="form-label" htmlFor="filter-repo">Repository</label>
                  <select
                    id="filter-repo"
                    className="form-select"
                    value={filters.hasRepo}
                    onChange={(e) => setFilter('hasRepo', e.target.value)}
                  >
                    <option value="">Any</option>
                    <option value="yes">Has repository URL</option>
                    <option value="no">No repository URL</option>
                  </select>
                </div>
              </div>

              <div className="filters-footer">
                <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
                  <X size={12} /> Clear all filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="active-filters">
            {searchQuery && (
              <span className="filter-chip active">
                Search: "{searchQuery}"
                <button onClick={() => { setSearchQuery(''); setLocalSearch(''); }} aria-label="Remove search filter">
                  <X size={10} />
                </button>
              </span>
            )}
            {filters.domain && (
              <span className="filter-chip active">
                {filters.domain}
                <button onClick={() => setFilter('domain', '')} aria-label="Remove domain filter">
                  <X size={10} />
                </button>
              </span>
            )}
            {filters.layer && (
              <span className="filter-chip active">
                Layer: {filters.layer}
                <button onClick={() => setFilter('layer', '')} aria-label="Remove layer filter">
                  <X size={10} />
                </button>
              </span>
            )}
            {filters.technology && (
              <span className="filter-chip active">
                Tech: {getTechById(filters.technology)?.name || filters.technology}
                <button onClick={() => setFilter('technology', '')} aria-label="Remove technology filter">
                  <X size={10} />
                </button>
              </span>
            )}
            {filters.maturity && (
              <span className="filter-chip active">
                {MATURITY_LEVELS[filters.maturity]?.label || filters.maturity}
                <button onClick={() => setFilter('maturity', '')} aria-label="Remove maturity filter">
                  <X size={10} />
                </button>
              </span>
            )}
            {filters.reviewStatus && (
              <span className="filter-chip active">
                {filters.reviewStatus}
                <button onClick={() => setFilter('reviewStatus', '')} aria-label="Remove review filter">
                  <X size={10} />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Result count */}
        <div className="result-count">
          <span className="text-faint text-sm">
            {allFiltered.length} project{allFiltered.length !== 1 ? 's' : ''}
            {hasActiveFilters ? ' matching current filters' : ' total'}
          </span>
          {hasActiveFilters && (
            <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Reset all
            </button>
          )}
        </div>

        {/* Grid */}
        {paginated.length === 0 ? (
          <EmptyState
            icon={<Search size={48} />}
            title="No projects found"
            description={
              hasActiveFilters
                ? 'No projects match your current filters. Try adjusting or resetting them.'
                : 'The catalogue is empty. Submit the first project!'
            }
            action={
              hasActiveFilters ? (
                <button className="btn btn-secondary" onClick={resetFilters}>
                  Reset filters
                </button>
              ) : (
                <Link to="/submit" className="btn btn-primary">Submit a Project</Link>
              )
            }
          />
        ) : (
          <div className="grid-cards animate-fade-in">
            {paginated.map((project) => (
              <ExploreCard
                key={project.id}
                project={project}
                techs={projectTechnologies[project.id] || []}
              />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}

// ── Explore Card ──────────────────────────────────────────────────────────────
function ExploreCard({ project, techs }) {
  const confirmedTechs = techs.filter((t) => t.confirmation_status === 'confirmed');
  const suggestedCount = techs.filter((t) => t.confirmation_status === 'suggested').length;
  const displayTechs = confirmedTechs.slice(0, 4);

  return (
    <article className="card card-hover explore-card">
      <div className="card-body explore-card-body">
        <div className="explore-card-top">
          <span className="badge badge-muted">{project.domain}</span>
          <div className="flex gap-2">
            <MaturityBadge label={project.maturity_label} size="sm" />
          </div>
        </div>

        <h3 className="explore-card-title">{project.title}</h3>
        <p className="explore-card-summary line-clamp-3">{project.summary}</p>

        {/* Technologies */}
        <div className="explore-card-tags">
          {displayTechs.map((t) => {
            const info = getTechById(t.technology_id);
            return info ? (
              <span key={t.technology_id} className="tag tag-confirmed">
                {info.name}
              </span>
            ) : null;
          })}
          {suggestedCount > 0 && (
            <span className="tag tag-suggested">{suggestedCount} suggested</span>
          )}
          {confirmedTechs.length > 4 && (
            <span className="tag text-faint">+{confirmedTechs.length - 4}</span>
          )}
        </div>

        {/* Team */}
        {project.team_members && project.team_members.length > 0 && (
          <p className="explore-card-team">
            {project.team_members.slice(0, 2).join(', ')}
            {project.team_members.length > 2 && ` +${project.team_members.length - 2} more`}
          </p>
        )}
      </div>

      <div className="card-footer explore-card-footer">
        <div className="flex items-center gap-2 flex-wrap">
          <ReviewBadge status={project.review_status} />
          {project.repository_url && (
            <RepoBadge status={project.repository_access_status} />
          )}
        </div>
        <Link
          to={`/projects/${project.id}`}
          className="btn btn-secondary btn-sm"
          aria-label={`View details for ${project.title}`}
        >
          View <ArrowRight size={12} />
        </Link>
      </div>
    </article>
  );
}
