import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Search,
} from 'lucide-react';
import type {
  Language,
  PublicCvStatus,
  PublicPortfolioPayload,
  PublicProject,
} from '../../shared/types';
import {
  ADDITIONAL_EVIDENCE,
  COPY,
  DECISION_CATEGORY_LABELS,
  DIFFERENTIATORS,
  DOMAIN_LABELS,
  EXPERIENCE_TIMELINE,
  LEADERSHIP_ITEMS,
  LIFECYCLE_STEPS,
  SKILLS_BY_DOMAIN,
  STAGE_LABELS,
  VALIDITY_LABELS,
} from '../../i18n/translations';
import { EngineeringLab } from './EngineeringLab';
import { PublicHeader } from './PublicHeader';
import { PublicProjectCard } from './PublicProjectCard';
import { PublicProjectModal } from './PublicProjectModal';

interface PublicPortfolioViewProps {
  data: PublicPortfolioPayload;
  cvStatus: PublicCvStatus;
  lang: Language;
  onToggleLang: () => void;
  selectedProject: PublicProject | null;
  onSelectProject: (project: PublicProject | null) => void;
}

export const PublicPortfolioView: React.FC<PublicPortfolioViewProps> = ({
  data,
  cvStatus,
  lang,
  onToggleLang,
  selectedProject,
  onSelectProject,
}) => {
  const t = COPY[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [showAllInCatalog, setShowAllInCatalog] = useState(false);
  const [expandedDecisionSlug, setExpandedDecisionSlug] = useState<string | null>(
    data.decisions[0]?.slug || null
  );

  const featuredProjects = useMemo(
    () =>
      data.projects
        .filter((p) => p.featured)
        .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
        .slice(0, 6),
    [data.projects]
  );

  const featuredSlugs = useMemo(
    () => new Set(featuredProjects.map((p) => p.slug)),
    [featuredProjects]
  );

  const hasActiveFilter =
    Boolean(searchQuery.trim()) || selectedDomain !== 'all' || selectedStage !== 'all';

  const filteredCatalog = useMemo(() => {
    return data.projects.filter((p) => {
      if (!hasActiveFilter && !showAllInCatalog && featuredSlugs.has(p.slug)) {
        return false;
      }
      if (selectedDomain !== 'all' && p.domain !== selectedDomain) return false;
      if (selectedStage !== 'all' && p.stage !== selectedStage) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = [
          p.title[lang],
          p.sector[lang],
          p.summary[lang],
          p.problem[lang],
          p.architecture[lang],
          p.originNote?.[lang] || '',
          p.academicHighlight?.[lang] || '',
          ...(p.editorialSections?.flatMap((s) => [s.title[lang], s.body[lang]]) || []),
          p.technologies.join(' '),
          p.tags.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    data.projects,
    featuredSlugs,
    hasActiveFilter,
    showAllInCatalog,
    selectedDomain,
    selectedStage,
    searchQuery,
    lang,
  ]);

  const handleOpenBySlug = (slug: string) => {
    const target = data.projects.find((p) => p.slug === slug);
    if (target) onSelectProject(target);
  };

  const domainsInUse = useMemo(
    () => Array.from(new Set(data.projects.map((p) => p.domain))),
    [data.projects]
  );

  const stagesInUse = useMemo(
    () => Array.from(new Set(data.projects.map((p) => p.stage))),
    [data.projects]
  );

  const databricksCerts = data.certifications.filter((c) => c.vendor === 'Databricks');
  const cloudCerts = data.certifications.filter(
    (c) => c.vendor === 'AWS' || c.vendor === 'Microsoft'
  );
  const otherQualifications = data.certifications.filter(
    (c) =>
      c.vendor !== 'Databricks' &&
      c.vendor !== 'AWS' &&
      c.vendor !== 'Microsoft'
  );

  const certGroups = [
    { key: 'databricks', title: t.credentials.groupDatabricks, items: databricksCerts },
    { key: 'cloud', title: t.credentials.groupCloud, items: cloudCerts },
    { key: 'other', title: t.credentials.groupOther, items: otherQualifications },
  ].filter((g) => g.items.length > 0);

  const { settings } = data;
  const { mbaCapstone, research } = settings;

  return (
    <div id="top" className="min-h-screen bg-[#faf8f5] text-[#1f2933] flex flex-col">
      <PublicHeader lang={lang} onToggleLang={onToggleLang} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 space-y-12">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#3d684a] tracking-wide">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#1f2933] leading-[1.1] tracking-tight text-balance">
              {t.hero.name}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-[#2d3748]">
              {t.hero.role}
            </p>
            <div className="space-y-3 text-base text-[#4a5568] leading-relaxed max-w-2xl">
              <p>{t.hero.lead1}</p>
              <p>{t.hero.lead2}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#3d684a] hover:bg-[#2f523a] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#d6cfc3] bg-white hover:border-[#3d684a] text-[#1f2933] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4 text-[#3d684a]" />
                  <span>{t.hero.ctaContact}</span>
                </a>
              )}
            </div>
          </div>

          {/* Full Solution Lifecycle Strip */}
          <div className="border-t border-b border-[#e5dfd5] py-5 space-y-2.5">
            <p className="text-xs font-medium text-[#6b7280]">{t.hero.lifecycleTitle}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[#1f2933]">
              {LIFECYCLE_STEPS.map((step, i) => (
                <React.Fragment key={step.en}>
                  <span>{step[lang]}</span>
                  {i < LIFECYCLE_STEPS.length - 1 && (
                    <span aria-hidden="true" className="text-[#3d684a]">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED 6 PROJECTS (Immediately after Hero) */}
        <section id="featured" className="border-t border-[#e5dfd5] bg-[#f4f1ec]/55 py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
                {t.featured.title}
              </h2>
              <p className="text-sm sm:text-base text-[#4a5568]">
                {t.featured.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredProjects.map((project) => (
                <PublicProjectCard
                  key={project.slug}
                  project={project}
                  lang={lang}
                  featured
                  onOpen={onSelectProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FULL CASE STUDY CATALOG */}
        <section id="catalog" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
                {t.catalog.title}
              </h2>
              <p className="text-sm text-[#4a5568] leading-relaxed">
                {t.catalog.subtitle}
              </p>
            </div>
            {!hasActiveFilter && (
              <button
                type="button"
                onClick={() => setShowAllInCatalog((prev) => !prev)}
                className="inline-flex items-center px-4 py-2 rounded-lg border border-[#d6cfc3] bg-white hover:border-[#3d684a] text-xs font-semibold text-[#1f2933] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showAllInCatalog ? t.catalog.hideFeatured : t.catalog.showAll18}
              </button>
            )}
          </div>

          {/* Search & Interactive Filters */}
          <div className="bg-white border border-[#e5dfd5] rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-[#6b7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#ded8cd] bg-[#faf8f5] text-sm text-[#1f2933] placeholder-[#6b7280] focus:outline-none focus:border-[#3d684a] focus:bg-white transition-colors"
                />
              </div>

              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                aria-label={t.catalog.allStages}
                className="px-3.5 py-2.5 rounded-lg border border-[#ded8cd] bg-[#faf8f5] text-sm text-[#1f2933] focus:outline-none focus:border-[#3d684a] cursor-pointer"
              >
                <option value="all">{t.catalog.allStages}</option>
                {stagesInUse.map((stage) => (
                  <option key={stage} value={stage}>
                    {STAGE_LABELS[stage][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedDomain('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedDomain === 'all'
                    ? 'bg-[#1f2933] text-white'
                    : 'bg-[#f4f1ec] text-[#4a5568] hover:text-[#1f2933]'
                }`}
              >
                {t.catalog.allDomains}
              </button>
              {domainsInUse.map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selectedDomain === domain
                      ? 'bg-[#3d684a] text-white'
                      : 'bg-[#f4f1ec] text-[#4a5568] hover:text-[#1f2933]'
                  }`}
                >
                  {DOMAIN_LABELS[domain][lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-[#6b7280] tabular-nums">
            {t.catalog.showing}{' '}
            <strong className="text-[#1f2933]">{filteredCatalog.length}</strong>{' '}
            {t.catalog.of}{' '}
            <strong className="text-[#1f2933]">{data.projects.length}</strong>{' '}
            {t.catalog.projects}
          </div>

          {filteredCatalog.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCatalog.map((project) => (
                <PublicProjectCard
                  key={project.slug}
                  project={project}
                  lang={lang}
                  onOpen={onSelectProject}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-dashed border-[#d6cfc3] rounded-xl py-12 px-6 text-center space-y-3">
              <p className="text-sm text-[#4a5568]">{t.catalog.empty}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDomain('all');
                  setSelectedStage('all');
                }}
                className="px-4 py-2 rounded-lg bg-[#1f2933] text-white text-xs font-semibold hover:bg-[#374151] cursor-pointer"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          )}
        </section>

        <EngineeringLab lang={lang} rag={data.projects.find(p => p.slug === 'enterprise-knowledge-assistant-rag')} onSelect={onSelectProject} />

        {/* ENGINEERING PHILOSOPHY */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 pt-4">
          <div className="bg-white border border-[#e5dfd5] rounded-2xl p-8 sm:p-10 space-y-4">
            <p className="text-xs font-semibold text-[#3d684a]">{t.philosophy.label}</p>
            <blockquote className="font-editorial text-xl sm:text-2xl lg:text-[1.75rem] font-normal text-[#1f2933] leading-snug max-w-4xl text-balance">
              “{t.philosophy.quote}”
            </blockquote>
          </div>
        </section>

        {/* WHAT I BRING */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
              {t.differentiators.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4a5568]">
              {t.differentiators.subtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFFERENTIATORS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#e5dfd5] rounded-xl p-6 space-y-2"
              >
                <span className="text-xs font-mono-tech text-[#6b7280] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="text-base font-semibold text-[#1f2933]">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-[#4a5568] leading-relaxed">
                  {item.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ENGINEERING DECISIONS */}
        <section id="decisions" className="border-t border-[#e5dfd5] bg-white py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
                {t.decisions.title}
              </h2>
              <p className="text-sm sm:text-base text-[#4a5568]">
                {t.decisions.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {data.decisions.map((dec) => {
                const isOpen = expandedDecisionSlug === dec.slug;
                return (
                  <div
                    key={dec.slug}
                    className="border border-[#e5dfd5] rounded-xl bg-[#faf8f5]/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDecisionSlug(isOpen ? null : dec.slug)
                      }
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#f4f1ec]/70 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-[#3d684a]">
                          {DECISION_CATEGORY_LABELS[dec.category][lang]}
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#1f2933]">
                          {dec.title[lang]}
                        </h3>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-[#6b7280] shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-[#6b7280] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 border-t border-[#ece7df] grid sm:grid-cols-2 gap-6 text-sm text-[#4a5568] leading-relaxed">
                        <DecisionField label={t.decisions.context} text={dec.context[lang]} />
                        <DecisionField label={t.decisions.problem} text={dec.problem[lang]} />
                        <DecisionField label={t.decisions.constraints} text={dec.constraints[lang]} />
                        <DecisionField label={t.decisions.decision} text={dec.decision[lang]} emphasize />
                        <DecisionField label={t.decisions.justification} text={dec.justification[lang]} />
                        <DecisionField label={t.decisions.consequences} text={dec.consequences[lang]} />
                        <div>
                          <h4 className="text-xs font-semibold text-[#1f2933] mb-1.5">
                            {t.decisions.alternatives}
                          </h4>
                          <ul className="list-disc pl-5 space-y-1">
                            {dec.alternatives.map((a, i) => (
                              <li key={i}>{a[lang]}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-[#1f2933] mb-1.5">
                            {t.decisions.criteria}
                          </h4>
                          <ul className="list-disc pl-5 space-y-1">
                            {dec.evaluationCriteria.map((c, i) => (
                              <li key={i}>{c[lang]}</li>
                            ))}
                          </ul>
                        </div>
                        {dec.learnings.length > 0 && (
                          <div className="sm:col-span-2 pt-3 border-t border-[#ece7df]">
                            <h4 className="text-xs font-semibold text-[#1f2933] mb-1.5">
                              {t.decisions.learnings}
                            </h4>
                            <ul className="list-disc pl-5 space-y-1">
                              {dec.learnings.map((l, i) => (
                                <li key={i}>{l[lang]}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Two additional short evidence items (not new catalog records) */}
            <div className="pt-6 border-t border-[#ece7df] space-y-4">
              <h3 className="text-lg font-semibold text-[#1f2933]">
                {ADDITIONAL_EVIDENCE.title[lang]}
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                {ADDITIONAL_EVIDENCE.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="border border-[#e5dfd5] rounded-xl p-6 bg-[#faf8f5]/60 space-y-2"
                  >
                    <h4 className="text-base font-semibold text-[#1f2933]">
                      {item.title[lang]}
                    </h4>
                    <p className="text-sm text-[#4a5568] leading-relaxed">
                      {item.desc[lang]}
                    </p>
                    <p className="text-xs text-[#6b7280] pt-1">{item.stack}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* APPLIED RESEARCH & INNOVATION (Visually Differentiated) */}
        <section id="research" className="bg-[#eef3ef] border-t border-b border-[#d5e0d8] py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold text-[#2f523a]">
                {t.research.eyebrow} · {research.statusBadge[lang]}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933] text-balance">
                {research.title[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                {research.summary[lang]}
              </p>
              <p className="text-xs text-[#4a5568]">{t.research.note}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#d5e0d8] rounded-xl p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#1f2933] mb-1">
                    {t.research.problem}
                  </h3>
                  <p className="text-sm text-[#4a5568] leading-relaxed">
                    {research.problem[lang]}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1f2933] mb-1.5">
                    {t.research.objectives}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4a5568]">
                    {research.objectives.map((obj, idx) => (
                      <li key={idx}>{obj[lang]}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1f2933] mb-1">
                    {t.research.motivation}
                  </h3>
                  <p className="text-sm text-[#4a5568] leading-relaxed">
                    {research.motivation[lang]}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#d5e0d8] rounded-xl p-6 space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-[#1f2933] mb-2">
                    {t.research.lines}
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#4a5568] list-disc pl-5">
                    {research.researchLines.map((line, idx) => (
                      <li key={idx}>{line[lang]}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#ece7df]">
                  <h3 className="text-sm font-semibold text-[#1f2933] mb-2">
                    {t.research.alternatives}
                  </h3>
                  <p className="text-sm text-[#2f523a] font-medium">
                    {research.decisionAlternatives.map((alt) => alt[lang]).join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#ece7df]">
                  <h3 className="text-sm font-semibold text-[#1f2933] mb-1">
                    {t.research.principle}
                  </h3>
                  <p className="text-sm text-[#1f2933] italic leading-relaxed">
                    “{research.principle[lang]}”
                  </p>
                </div>

                <div className="text-xs text-[#6b7280] pt-2">
                  <strong className="text-[#4a5568]">{t.research.status}:</strong>{' '}
                  {research.currentStatus[lang]}
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenBySlug('adaptive-decision-support-ai-adoption')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2f523a] hover:underline cursor-pointer"
                  >
                    <span>{t.research.openStudy}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEADERSHIP & BUSINESS IMPACT */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
              {t.leadership.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4a5568] leading-relaxed">
              {t.leadership.subtitle}
            </p>
          </div>
          <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#374151] list-disc pl-5">
            {LEADERSHIP_ITEMS[lang].map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleOpenBySlug('establishing-data-science-practice')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#d6cfc3] bg-white hover:border-[#3d684a] text-xs font-semibold text-[#1f2933] transition-colors cursor-pointer"
            >
              <span>{t.leadership.openPractice}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#3d684a]" />
            </button>
          </div>
        </section>

        {/* EDUCATION, CERTIFICATIONS & SKILLS */}
        <section id="credentials" className="border-t border-[#e5dfd5] bg-white py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
              {t.credentials.title}
            </h2>

            {/* Education */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#1f2933]">
                {t.credentials.educationTitle}
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="border border-[#e5dfd5] rounded-xl p-6 bg-[#faf8f5]/60 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-[#1f2933]">
                      {mbaCapstone.program[lang]}
                    </h4>
                    <span className="text-xs font-mono-tech text-[#6b7280] tabular-nums">
                      {mbaCapstone.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#3d684a] font-medium">
                    {mbaCapstone.institution[lang]}
                  </p>
                  <p className="text-sm text-[#4a5568] leading-relaxed pt-1">
                    {mbaCapstone.summary[lang]}
                  </p>
                  {mbaCapstone.officialTitle && (
                    <p className="text-xs text-[#1f2933] pt-2 border-t border-[#ece7df]">
                      <strong>{t.credentials.capstoneLabel}:</strong>{' '}
                      {mbaCapstone.officialTitle}
                      {mbaCapstone.year ? ` (${mbaCapstone.year})` : ''}
                    </p>
                  )}
                  {mbaCapstone.abstractText[lang] && (
                    <p className="text-xs text-[#4a5568] leading-relaxed">
                      {mbaCapstone.abstractText[lang]}
                    </p>
                  )}
                  {mbaCapstone.publicUrl && (
                    <a
                      href={mbaCapstone.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f523a] hover:underline pt-1"
                    >
                      <span>{t.credentials.verifyLink}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="border border-[#e5dfd5] rounded-xl p-6 bg-[#faf8f5]/60 space-y-2">
                  <h4 className="font-semibold text-[#1f2933]">
                    {t.credentials.bachelorTitle}
                  </h4>
                  <p className="text-sm text-[#4a5568] leading-relaxed pt-1">
                    {lang === 'en'
                      ? 'Foundation in financial analysis, governance, economic evaluation, and corporate controls connecting engineering decisions to business outcomes.'
                      : 'Base em análise financeira, governança, avaliação econômica e controles corporativos conectando decisões de engenharia aos resultados de negócio.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications grouped by platform (Databricks / Cloud / Other Qualifications) */}
            <div className="space-y-4">
              <div className="space-y-1 max-w-3xl">
                <h3 className="text-lg font-semibold text-[#1f2933]">
                  {t.credentials.certsTitle}
                </h3>
                <p className="text-xs text-[#6b7280] leading-relaxed">
                  {t.credentials.certsNote}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {certGroups.map((group) => (
                  <div
                    key={group.key}
                    className="border border-[#e5dfd5] rounded-xl p-5 bg-[#faf8f5]/60 space-y-3"
                  >
                    <h4 className="text-sm font-semibold text-[#1f2933] pb-2 border-b border-[#e5dfd5]">
                      {group.title}
                    </h4>
                    <ul className="space-y-3.5">
                      {group.items.map((cert) => (
                        <li key={cert.id} className="space-y-0.5 text-sm">
                          <div className="font-medium text-[#1f2933]">
                            {cert.name[lang]}
                          </div>
                          <div className="text-xs text-[#6b7280]">
                            {cert.vendor === 'Other' ? t.credentials.otherVendor : cert.vendor}
                            {cert.validityStatus ? ` · ${VALIDITY_LABELS[cert.validityStatus][lang]}` : ''}
                            {cert.validityPeriod ? ` (${cert.validityPeriod})` : ''}
                          </div>
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#2f523a] hover:underline pt-0.5"
                            >
                              <span>{t.credentials.verifyLink}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills by Domain (no percentage bars) */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#1f2933]">
                {t.credentials.skillsTitle}
              </h3>
              <div className="overflow-x-auto border border-[#e5dfd5] rounded-xl">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#ece7df]">
                    {SKILLS_BY_DOMAIN.map((row) => (
                      <tr key={row.domain} className="bg-white">
                        <th
                          scope="row"
                          className="py-3 px-4 font-semibold text-[#1f2933] bg-[#faf8f5] sm:w-64 whitespace-nowrap align-top"
                        >
                          {row.domain}
                        </th>
                        <td className="py-3 px-4 text-[#4a5568]">
                          {row.items.join(' · ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
        {/* STANDALONE CAREER TIMELINE (Strictly separate from case studies) */}
        <section id="experience" className="border-t border-[#e5dfd5] bg-[#f4f1ec]/45 py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933]">
              {t.leadership.timelineTitle}
            </h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXPERIENCE_TIMELINE.map((item) => (
                <li
                  key={item.company}
                  className="bg-white border border-[#e5dfd5] rounded-xl p-5 space-y-1.5"
                >
                  <p className="text-xs font-semibold text-[#3d684a] tabular-nums">
                    {item.period[lang]}
                  </p>
                  <p className="text-base font-semibold text-[#1f2933]">
                    {item.company}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* CONTACT & FOOTER */}
      <footer id="contact" className="border-t border-[#e5dfd5] bg-[#faf8f5] py-14">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-editorial text-2xl font-medium text-[#1f2933]">
                {t.footer.heading}
              </h2>
              <p className="text-sm text-[#4a5568]">{t.footer.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${settings.publicEmail || 'steniasantos@gmail.com'}`}
                aria-label={`${lang === 'pt' ? 'Enviar e-mail para' : 'Send email to'} ${settings.publicEmail || 'steniasantos@gmail.com'}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#3d684a]/40 bg-white text-sm font-medium text-[#1f2933] hover:border-[#3d684a] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#3d684a]" />
                <span>{settings.publicEmail || 'steniasantos@gmail.com'}</span>
              </a>
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#d6cfc3] bg-white text-sm font-medium text-[#1f2933] hover:border-[#3d684a] transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[#3d684a]" />
                  <span>LinkedIn</span>
                </a>
              )}
              {settings.githubUrl && (
                <a
                  href={settings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#d6cfc3] bg-white text-sm font-medium text-[#1f2933] hover:border-[#3d684a] transition-colors"
                >
                  <Github className="h-4 w-4 text-[#3d684a]" />
                  <span>GitHub</span>
                </a>
              )}
              {settings.ragRepoUrl && (
                <a
                  href={settings.ragRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#d6cfc3] bg-white text-sm font-medium text-[#1f2933] hover:border-[#3d684a] transition-colors"
                >
                  <ExternalLink className="h-4 w-4 text-[#3d684a]" />
                  <span>Knowledge Desk</span>
                </a>
              )}
              {(lang === 'en' ? ['en', 'pt'] as const : ['pt', 'en'] as const).map((cvLang) => {
                const available = cvLang === 'en' ? cvStatus.en : cvStatus.pt;
                if (!available) return null;
                const href =
                  cvLang === 'en' ? settings.resumeUrlEn : settings.resumeUrlPt;
                const label = cvLang === 'en' ? t.footer.cvEn : t.footer.cvPt;
                const isPrimary = cvLang === lang;
                return (
                  <a
                    key={cvLang}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isPrimary
                        ? 'bg-[#3d684a] text-white hover:bg-[#2f523a]'
                        : 'bg-[#1f2933] text-white hover:bg-[#374151]'
                    }`}
                  >
                    <FileText className="h-4 w-4" />
                    <span>{label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-[#e5dfd5] flex items-center justify-between text-xs text-[#6b7280]">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <PublicProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => onSelectProject(null)}
          onOpenRelated={handleOpenBySlug}
          onToggleLang={onToggleLang}
        />
      )}
    </div>
  );
};

const DecisionField: React.FC<{ label: string; text: string; emphasize?: boolean }> = ({
  label,
  text,
  emphasize,
}) => (
  <div>
    <h4 className="text-xs font-semibold text-[#1f2933] mb-1">{label}</h4>
    <p className={emphasize ? 'font-medium text-[#2f523a]' : ''}>{text}</p>
  </div>
);
