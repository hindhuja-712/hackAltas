// HackAtlas Application Store (Zustand)
// Persistent state using localStorage with demo seed data fallback.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  SEED_PROJECTS,
  SEED_EVIDENCE,
  SEED_PROJECT_TECHNOLOGIES,
  SEED_REVIEWS,
  IS_DEMO_DATA,
} from '../data/seed.js';
import { normalizeTechName, getTechById, MATURITY_LEVELS } from '../data/taxonomy.js';

const generateId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const useStore = create(
  persist(
    (set, get) => ({
      // ── Data ──────────────────────────────────────────────────────────────
      projects: SEED_PROJECTS,
      projectTechnologies: SEED_PROJECT_TECHNOLOGIES,
      evidence: SEED_EVIDENCE,
      reviews: SEED_REVIEWS,
      isDemo: IS_DEMO_DATA,

      // ── UI State ───────────────────────────────────────────────────────────
      searchQuery: '',
      filters: {
        domain: '',
        layer: '',
        technology: '',
        maturity: '',
        reviewStatus: '',
        hasRepo: '',
      },
      sortBy: 'updated_at',
      currentPage: 1,
      itemsPerPage: 9,

      // ── Setters ────────────────────────────────────────────────────────────
      setSearchQuery: (q) => set({ searchQuery: q, currentPage: 1 }),

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
          currentPage: 1,
        })),

      resetFilters: () =>
        set({
          filters: { domain: '', layer: '', technology: '', maturity: '', reviewStatus: '', hasRepo: '' },
          searchQuery: '',
          currentPage: 1,
        }),

      setSortBy: (sortBy) => set({ sortBy, currentPage: 1 }),
      setCurrentPage: (page) => set({ currentPage: page }),

      // ── Project CRUD ───────────────────────────────────────────────────────
      addProject: (projectData) => {
        const id = generateId('proj');
        const now = new Date().toISOString();
        const project = {
          ...projectData,
          id,
          maturity_label: 'UNKNOWN',
          maturity_source: 'pending',
          maturity_explanation: 'Maturity not yet assessed. Repository analysis or manual review required.',
          review_status: 'unreviewed',
          repository_access_status: 'not_checked',
          limitations: [],
          created_at: now,
          updated_at: now,
          last_checked: null,
        };
        set((state) => ({
          projects: [project, ...state.projects],
          projectTechnologies: {
            ...state.projectTechnologies,
            [id]: (projectData.declared_technologies || []).map((techId) => ({
              technology_id: techId,
              confirmation_status: 'declared',
              detection_method: 'declared',
            })),
          },
        }));
        return id;
      },

      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updated_at: new Date().toISOString() } : p
          ),
        }));
      },

      assessProjectMaturity: (projectId, assessment) => {
        const {
          implementation,
          coreWorkflow,
          testing,
          deploymentVerified,
        } = assessment;

        let maturityLabel = 'UNKNOWN';
        let explanation = '';

        if (implementation === 'none') {
          maturityLabel = 'IDEA';
          explanation = 'The project has no implementation yet.';
        } else if (
          implementation === 'partial' ||
          coreWorkflow !== 'working'
        ) {
          maturityLabel = 'PROTOTYPE';
          explanation =
            'The project has partial implementation or its core workflow is not fully working.';
        } else if (testing !== 'passed') {
          maturityLabel = 'PROTOTYPE';
          explanation =
            'The core workflow is implemented, but successful testing has not been established.';
        } else if (deploymentVerified) {
          maturityLabel = 'DEPLOYED';
          explanation =
            'The core workflow has passed testing and the live deployment has been verified.';
        } else {
          maturityLabel = 'WORKING';
          explanation =
            'The core workflow is implemented and has passed testing, but deployment is not verified.';
        }

        const now = new Date().toISOString();

        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === projectId
              ? {
                ...project,
                maturity_label: maturityLabel,
                maturity_source: 'manual',
                maturity_explanation: explanation,
                maturity_assessment: {
                  ...assessment,
                  assessed_at: now,
                },
                last_checked: deploymentVerified ? now : project.last_checked,
                updated_at: now,
              }
              : project
          ),
        }));

        return maturityLabel;
      },

      deleteProject: (id) => {
        set((state) => {
          const { [id]: _, ...rest } = state.projectTechnologies;
          return {
            projects: state.projects.filter((p) => p.id !== id),
            projectTechnologies: rest,
            evidence: state.evidence.filter((e) => e.project_id !== id),
            reviews: state.reviews.filter((r) => r.project_id !== id),
          };
        });
      },

      // ── Technology Management ──────────────────────────────────────────────
      updateProjectTechnology: (projectId, techId, updates) => {
        set((state) => ({
          projectTechnologies: {
            ...state.projectTechnologies,
            [projectId]: (state.projectTechnologies[projectId] || []).map((t) =>
              t.technology_id === techId ? { ...t, ...updates } : t
            ),
          },
        }));
      },

      addProjectTechnology: (projectId, tech) => {
        set((state) => {
          const existing = state.projectTechnologies[projectId] || [];
          const alreadyExists = existing.some((t) => t.technology_id === tech.technology_id);
          if (alreadyExists) return state;
          return {
            projectTechnologies: {
              ...state.projectTechnologies,
              [projectId]: [...existing, tech],
            },
          };
        });
      },

      // ── Evidence ───────────────────────────────────────────────────────────
      addEvidence: (evidenceData) => {
        const id = generateId('ev');
        const ev = {
          ...evidenceData,
          id,
          observed_at: new Date().toISOString(),
          status: 'suggested',
        };
        set((state) => ({ evidence: [...state.evidence, ev] }));
        return id;
      },

      updateEvidence: (id, updates) => {
        set((state) => ({
          evidence: state.evidence.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        }));
      },

      getProjectEvidence: (projectId) => {
        return get().evidence.filter((e) => e.project_id === projectId);
      },

      // ── Reviews ────────────────────────────────────────────────────────────
      addReview: (reviewData) => {
        const id = generateId('rev');
        const review = {
          ...reviewData,
          id,
          reviewer_name: 'Current Reviewer (Demo)',
          reviewed_at: new Date().toISOString(),
        };
        set((state) => ({ reviews: [review, ...state.reviews] }));
        return id;
      },

      getProjectReviews: (projectId) => {
        return get().reviews.filter((r) => r.project_id === projectId);
      },

      // ── Repository Analysis (Demo Mode) ───────────────────────────────────
      runDemoAnalysis: (projectId, repoUrl) => {
        const state = get();
        const project = state.projects.find((p) => p.id === projectId);
        if (!project) return;

        // Demo analysis — not a real scan. Simulates what a real analysis would do.
        const demoEvidences = [
          {
            id: generateId('ev'),
            project_id: projectId,
            technology_id: null,
            evidence_type: 'Dependency Manifest',
            source_path: 'package.json',
            observed_value: 'Simulated: React, Express detected',
            explanation: 'DEMO MODE: This is a simulated analysis result. In production, the actual repository file would be read via the GitHub API.',
            observed_at: new Date().toISOString(),
            status: 'suggested',
          },
        ];

        set((state) => ({
          evidence: [...state.evidence, ...demoEvidences],
          projects: state.projects.map((p) =>
            p.id === projectId
              ? { ...p, last_checked: new Date().toISOString(), repository_access_status: 'accessible' }
              : p
          ),
        }));
      },

      // ── Derived Selectors ──────────────────────────────────────────────────
      getFilteredProjects: () => {
        const { projects, projectTechnologies, searchQuery, filters, sortBy } = get();
        let filtered = [...projects];

        // Text search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.summary.toLowerCase().includes(q) ||
              p.domain.toLowerCase().includes(q) ||
              (p.problem_statement || '').toLowerCase().includes(q) ||
              (p.proposed_solution || '').toLowerCase().includes(q)
          );
        }

        // Domain filter
        if (filters.domain) {
          filtered = filtered.filter((p) => p.domain === filters.domain);
        }

        // Maturity filter
        if (filters.maturity) {
          filtered = filtered.filter((p) => p.maturity_label === filters.maturity);
        }

        // Review status filter
        if (filters.reviewStatus) {
          filtered = filtered.filter((p) => p.review_status === filters.reviewStatus);
        }

        // Has repo filter
        if (filters.hasRepo === 'yes') {
          filtered = filtered.filter((p) => p.repository_url);
        } else if (filters.hasRepo === 'no') {
          filtered = filtered.filter((p) => !p.repository_url);
        }

        // Technology / Layer filter
        if (filters.technology || filters.layer) {
          filtered = filtered.filter((p) => {
            const techs = projectTechnologies[p.id] || [];
            return techs.some((t) => {
              const techInfo = getTechById(t.technology_id);
              if (!techInfo) return false;
              if (filters.technology && t.technology_id !== filters.technology) return false;
              if (filters.layer && techInfo.layer !== filters.layer) return false;
              return true;
            });
          });
        }

        // Sort
        filtered.sort((a, b) => {
          if (sortBy === 'title') return a.title.localeCompare(b.title);
          if (sortBy === 'maturity') {
            const order = ['DEPLOYED', 'WORKING', 'PROTOTYPE', 'IDEA', 'UNKNOWN'];
            return order.indexOf(a.maturity_label) - order.indexOf(b.maturity_label);
          }
          if (sortBy === 'created_at') return new Date(b.created_at) - new Date(a.created_at);
          // Default: updated_at
          return new Date(b.updated_at) - new Date(a.updated_at);
        });

        return filtered;
      },

      getDashboardStats: () => {
        const { projects, projectTechnologies, evidence } = get();
        const total = projects.length;

        const byDomain = {};
        const byMaturity = {};
        const byReviewStatus = {};
        const techCount = {};

        projects.forEach((p) => {
          // Domain
          byDomain[p.domain] = (byDomain[p.domain] || 0) + 1;
          // Maturity
          byMaturity[p.maturity_label] = (byMaturity[p.maturity_label] || 0) + 1;
          // Review
          byReviewStatus[p.review_status] = (byReviewStatus[p.review_status] || 0) + 1;
          // Technologies
          const techs = projectTechnologies[p.id] || [];
          techs.forEach((t) => {
            const info = getTechById(t.technology_id);
            if (info) {
              const key = info.name;
              techCount[key] = (techCount[key] || 0) + 1;
            }
          });
        });

        const withRepo = projects.filter((p) => p.repository_url).length;
        const withLimitations = projects.filter((p) => p.limitations && p.limitations.length).length;
        const evidenceCount = evidence.length;
        const conflicting = evidence.filter((e) => e.status === 'conflicting').length;

        return {
          total,
          withRepo,
          withLimitations,
          evidenceCount,
          conflicting,
          byDomain,
          byMaturity,
          byReviewStatus,
          techCount,
        };
      },
    }),
    {
      name: 'hackatlas-store',
      version: 1,
      // Don't persist UI state
      partialize: (state) => ({
        projects: state.projects,
        projectTechnologies: state.projectTechnologies,
        evidence: state.evidence,
        reviews: state.reviews,
      }),
    }
  )
);

export default useStore;
