import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Layers, ChevronDown, ChevronRight, Info } from 'lucide-react';
import { TAXONOMY, getAllTechnologies } from '../data/taxonomy.js';
import { DemoBanner } from '../components/shared.jsx';
import useStore from '../store/useStore.js';
import './Taxonomy.css';

export default function TaxonomyPage() {
  const [search, setSearch] = useState('');
  const [expandedLayers, setExpandedLayers] = useState({});
  const { projectTechnologies, isDemo } = useStore();

  const allTechs = getAllTechnologies();

  // Count usage of each technology
  const usageCount = {};
  Object.values(projectTechnologies).forEach((techs) => {
    techs.forEach((t) => {
      usageCount[t.technology_id] = (usageCount[t.technology_id] || 0) + 1;
    });
  });

  const filteredSearch = search.trim().toLowerCase();

  const toggleLayer = (layer) => {
    setExpandedLayers((e) => ({ ...e, [layer]: !e[layer] }));
  };

  const totalTechs = allTechs.length;
  const layers = TAXONOMY.length;
  const totalCategories = TAXONOMY.reduce((acc, t) => acc + t.categories.length, 0);

  return (
    <div className="page taxonomy-page">
      {isDemo && <DemoBanner />}
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Technology Taxonomy</h1>
          <p className="page-subtitle">
            HackAtlas uses a three-level taxonomy — <strong>Layer → Category → Technology</strong> — to
            classify and normalize technology stacks. Every tag traces back to a recognized canonical entry.
          </p>
        </div>

        {/* Stats */}
        <div className="taxonomy-stats">
          <div className="stat-card">
            <div className="stat-value">{layers}</div>
            <div className="stat-label">Layers</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{totalCategories}</div>
            <div className="stat-label">Categories</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{totalTechs}</div>
            <div className="stat-label">Technologies</div>
          </div>
        </div>

        {/* Info */}
        <div className="alert alert-neutral" style={{ marginBottom: 'var(--sp-6)' }}>
          <Info size={16} />
          <div>
            <strong>Normalization rules:</strong> Technology names are matched against canonical names and known aliases.
            A technology is not tagged solely from a mention in README text — dependency manifests and file patterns carry higher confidence.
            Any technology in this taxonomy can be extended with additional aliases or metadata.
          </div>
        </div>

        {/* Search */}
        <div className="taxonomy-search">
          <div className="search-bar" style={{ maxWidth: 480 }}>
            <Search size={14} className="search-bar-icon" aria-hidden />
            <input
              type="search"
              className="search-input"
              placeholder="Filter technologies by name, layer or category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Filter taxonomy"
              id="taxonomy-search"
            />
          </div>
          {search && (
            <p className="text-sm text-faint">
              {allTechs.filter((t) =>
                t.name.toLowerCase().includes(filteredSearch) ||
                t.layer.toLowerCase().includes(filteredSearch) ||
                t.category.toLowerCase().includes(filteredSearch) ||
                t.aliases.some(a => a.toLowerCase().includes(filteredSearch))
              ).length} results
            </p>
          )}
        </div>

        {/* Taxonomy tree */}
        <div className="taxonomy-tree">
          {TAXONOMY.map(({ layer, categories }) => {
            // Filter categories and technologies
            const filteredCats = categories.map((cat) => ({
              ...cat,
              technologies: cat.technologies.filter((tech) =>
                !filteredSearch ||
                tech.name.toLowerCase().includes(filteredSearch) ||
                tech.aliases.some((a) => a.toLowerCase().includes(filteredSearch)) ||
                cat.category.toLowerCase().includes(filteredSearch) ||
                layer.toLowerCase().includes(filteredSearch)
              ),
            })).filter((cat) => cat.technologies.length > 0);

            if (filteredSearch && filteredCats.length === 0) return null;

            const isExpanded = expandedLayers[layer] !== false; // default open
            const layerCount = filteredCats.reduce((acc, c) => acc + c.technologies.length, 0);

            return (
              <div key={layer} className="layer-block card">
                <button
                  className="layer-header"
                  onClick={() => toggleLayer(layer)}
                  aria-expanded={isExpanded}
                  id={`layer-${layer.replace(/[^a-z]/gi, '-').toLowerCase()}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="layer-badge">{layer}</span>
                    <span className="text-xs text-faint">{layerCount} technologies</span>
                  </div>
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>

                {isExpanded && (
                  <div className="layer-body">
                    {filteredCats.map(({ category, technologies }) => (
                      <div key={category} className="category-block">
                        <p className="category-label">{category}</p>
                        <div className="tech-rows">
                          {technologies.map((tech) => {
                            const uses = usageCount[tech.id] || 0;
                            return (
                              <div key={tech.id} className="tech-row">
                                <div className="tech-row-info">
                                  <span className="tech-name">{tech.name}</span>
                                  {tech.aliases.length > 0 && (
                                    <span className="tech-aliases">
                                      aliases: {tech.aliases.join(', ')}
                                    </span>
                                  )}
                                </div>
                                <div className="tech-row-meta">
                                  {uses > 0 ? (
                                    <Link
                                      to={`/explore?tech=${tech.id}`}
                                      className="badge badge-accent"
                                      title={`${uses} project${uses !== 1 ? 's' : ''} use this technology`}
                                    >
                                      {uses} project{uses !== 1 ? 's' : ''}
                                    </Link>
                                  ) : (
                                    <span className="badge badge-muted">Unused</span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
