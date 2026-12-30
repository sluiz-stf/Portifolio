import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpDown,
  Check,
  Copy,
  ExternalLink,
  Globe,
  X,
} from 'lucide-react';
import type { DualFlowDiagram, Language, PublicProject } from '../../shared/types';
import {
  COPY,
  DOMAIN_LABELS,
  EVIDENCE_LABELS,
  STAGE_LABELS,
} from '../../i18n/translations';

interface PublicProjectModalProps {
  project: PublicProject;
  lang: Language;
  onClose: () => void;
  onOpenRelated?: (slug: string) => void;
  onToggleLang?: () => void;
}

export const PublicProjectModal: React.FC<PublicProjectModalProps> = ({
  project,
  lang,
  onClose,
  onOpenRelated,
  onToggleLang,
}) => {
  const [copied, setCopied] = useState(false);
  const t = COPY[lang].modal;

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopyShareLink = () => {
    const shareUrl = `${window.location.origin}/projects/${project.slug}?lang=${lang}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1f2933]/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#fdfcfa] border border-[#e5dfd5] rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#e5dfd5] bg-[#faf8f5] flex items-start justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6b7280]">
              <span className="font-semibold text-[#3d684a]">
                {DOMAIN_LABELS[project.domain][lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{STAGE_LABELS[project.stage][lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{project.sector[lang]}</span>
            </div>
            <h2
              id="case-modal-title"
              className="font-editorial text-2xl sm:text-3xl font-medium text-[#1f2933] leading-tight text-balance"
            >
              {project.title[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onToggleLang && (
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === 'en' ? 'Switch language to Portuguese' : 'Mudar idioma para inglês'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#d6cfc3] bg-white text-xs font-semibold text-[#1f2933] hover:border-[#3d684a] hover:text-[#2f523a] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="h-3.5 w-3.5 text-[#3d684a]" />
                <span>{lang === 'en' ? 'EN / PT' : 'PT / EN'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#d6cfc3] bg-white text-xs font-medium text-[#1f2933] hover:border-[#3d684a] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#3d684a]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#6b7280]" />
              )}
              <span>{copied ? t.copied : t.copyLink}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="p-2 rounded-lg text-[#6b7280] hover:text-[#1f2933] hover:bg-[#efeae2] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-8 text-sm text-[#374151] leading-relaxed">
          {project.academicHighlight && (
            <div className="p-4 rounded-xl bg-[#eef4f0] border border-[#cfe0d5] text-[#23472e] text-sm font-medium">
              {project.academicHighlight[lang]}
            </div>
          )}

          {project.originNote && (
            <div className="p-4 rounded-xl bg-[#f4f7f5] border border-[#d5e0d8] text-[#23472e] text-xs font-medium leading-relaxed">
              {project.originNote[lang]}
            </div>
          )}

          {project.evidenceNote && (
            <div className="p-4 rounded-xl bg-[#f7f4ee] border border-[#e5dfd5] text-[#4a5568] text-xs leading-relaxed">
              {project.evidenceNote[lang]}
            </div>
          )}

          {project.imageUrl && (
            <div className="overflow-hidden rounded-xl border border-[#e5dfd5] bg-[#f4f1ec]">
              <img
                src={project.imageUrl}
                alt={project.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full max-h-96 object-cover"
              />
            </div>
          )}

          {project.editorialSections && project.editorialSections.length > 0 ? (
            <>
              <div className="space-y-6">
                {project.editorialSections.map((section) =>
                  section.highlight ? (
                    <section
                      key={section.id}
                      className="p-5 rounded-xl bg-[#f4f7f5] border border-[#cfe0d5] space-y-2"
                    >
                      <h3 className="text-base font-semibold text-[#23472e]">
                        {section.title[lang]}
                      </h3>
                      <p className="text-sm text-[#1f2933] leading-relaxed">
                        {section.body[lang]}
                      </p>
                    </section>
                  ) : (
                    <section key={section.id} className="space-y-2">
                      <h3 className="text-base font-semibold text-[#1f2933]">
                        {section.title[lang]}
                      </h3>
                      <p className="text-sm text-[#4a5568] leading-relaxed">
                        {section.body[lang]}
                      </p>
                    </section>
                  )
                )}
              </div>

              {project.dualFlowDiagram && project.dualFlowDiagram.flows.length > 0 && (
                <section className="space-y-3 pt-4 border-t border-[#ece7df]">
                  <h3 className="text-base font-semibold text-[#1f2933]">{t.diagram}</h3>
                  <ConceptualDiagramBlock diagram={project.dualFlowDiagram} lang={lang} />
                </section>
              )}

              {project.technologies.length > 0 && (
                <section className="space-y-1.5 pt-4 border-t border-[#ece7df]">
                  <h3 className="text-sm font-semibold text-[#1f2933]">{t.stack}</h3>
                  <p className="text-sm text-[#4a5568]">{project.technologies.join(' · ')}</p>
                </section>
              )}
            </>
          ) : (
          <>
          {/* Core Summary & Role grid */}
          <div className="grid sm:grid-cols-2 gap-6 pb-6 border-b border-[#ece7df]">
            <SectionBlock title={t.businessContext} body={project.context[lang]} />
            <SectionBlock title={t.challenge} body={project.problem[lang]} />
            <SectionBlock title={t.myRole} body={project.role[lang]} />
            <SectionBlock title={t.team} body={project.team[lang]} />
            <SectionBlock title={t.constraints} body={project.constraints[lang]} />
            {project.decisionIntelligenceNote && (
              <SectionBlock
                title={t.decisionIntelligence}
                body={project.decisionIntelligenceNote[lang]}
              />
            )}
          </div>

          {/* Dedicated Individual Contribution Section */}
          {project.myContribution && project.myContribution[lang] && (
            <section className="p-5 rounded-xl bg-[#f4f7f5] border border-[#cfe0d5] space-y-1.5">
              <h3 className="text-sm font-semibold text-[#23472e]">
                {t.myContribution}
              </h3>
              <p className="text-sm text-[#1f2933] leading-relaxed">
                {project.myContribution[lang]}
              </p>
            </section>
          )}

          {/* Optional 5-stage Methodology Table (OCC) */}
          {project.methodologyStages && project.methodologyStages.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-semibold text-[#1f2933]">{t.methodology}</h3>
              <div className="overflow-x-auto border border-[#e5dfd5] rounded-xl bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f4f1ec] border-b border-[#e5dfd5] text-xs font-semibold text-[#4a5568]">
                    <tr>
                      <th className="py-2.5 px-4">{lang === 'en' ? 'Stage' : 'Etapa'}</th>
                      <th className="py-2.5 px-4">{lang === 'en' ? 'Objective' : 'Objetivo'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ebe3]">
                    {project.methodologyStages.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-4 font-medium text-[#1f2933] whitespace-nowrap">
                          {row.stage[lang]}
                        </td>
                        <td className="py-2.5 px-4 text-[#4a5568]">{row.objective[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Architecture & Conceptual Diagram */}
          <section className="space-y-4">
            <h3 className="text-base font-semibold text-[#1f2933]">{t.architecture}</h3>
            <p className="text-[#4a5568]">{project.architecture[lang]}</p>
            {(project.diagramConceptLocalized?.[lang] || project.diagramConcept) && (
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#6b7280]">{t.diagram}</div>
                <pre className="p-4 rounded-xl bg-[#1f2622] text-[#c7e2cf] text-xs font-mono-tech overflow-x-auto whitespace-pre leading-relaxed">
                  {project.diagramConceptLocalized?.[lang] || project.diagramConcept}
                </pre>
              </div>
            )}
          </section>

          {/* Alternatives Considered */}
          {project.evaluatedOptions.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-semibold text-[#1f2933]">{t.alternatives}</h3>
              <div className="space-y-3">
                {project.evaluatedOptions.map((opt, idx) => {
                  const chosen = opt.verdict === 'chosen';
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border ${
                        chosen
                          ? 'bg-[#eef4f0] border-[#c8ddd0]'
                          : 'bg-white border-[#e5dfd5]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-semibold text-[#1f2933]">{opt.name[lang]}</h4>
                        <span
                          className={`text-xs font-semibold ${
                            chosen ? 'text-[#2f523a]' : 'text-[#8c4a4a]'
                          }`}
                        >
                          {chosen ? t.chosen : t.rejected}
                        </span>
                      </div>
                      <p className="text-xs text-[#4a5568] mt-1">{opt.description[lang]}</p>
                      <p className="text-xs text-[#1f2933] mt-2 pt-2 border-t border-[#e5dfd5]/70">
                        {opt.reason[lang]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Technical Decisions & Implementation */}
          <div className="grid sm:grid-cols-2 gap-6 pb-6 border-b border-[#ece7df]">
            <section className="space-y-2">
              <h3 className="text-base font-semibold text-[#1f2933]">{t.decisions}</h3>
              <ul className="space-y-2 text-[#4a5568] list-disc pl-5">
                {project.technicalDecisions.map((d, idx) => (
                  <li key={idx}>{d[lang]}</li>
                ))}
              </ul>
            </section>

            <div className="space-y-5">
              <SectionBlock title={t.implementation} body={project.implementation[lang]} />
              <section className="space-y-1.5">
                <h3 className="text-base font-semibold text-[#1f2933]">{t.stack}</h3>
                <p className="text-sm text-[#4a5568]">{project.technologies.join(' · ')}</p>
              </section>
            </div>
          </div>

          {/* Indicators & Evidence Classification */}
          {project.indicators.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-semibold text-[#1f2933]">{t.indicators}</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.indicators.map((ind) => (
                  <div
                    key={ind.id}
                    className="p-4 rounded-xl bg-white border border-[#e5dfd5] space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b7280]">
                      <span className="font-medium text-[#1f2933]">{ind.label[lang]}</span>
                      <span>
                        {EVIDENCE_LABELS[ind.evidenceType][lang]}
                        {ind.isQualitative ? ` · ${t.qualitativeBadge}` : ''}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#2f523a] tabular-nums">
                      {ind.displayText[lang]}
                    </p>
                    {ind.period && (
                      <p className="text-xs text-[#6b7280]">{ind.period}</p>
                    )}
                    {!ind.isQualitative && ind.calculationMethod && (
                      <p className="text-xs text-[#6b7280] pt-1">
                        {ind.calculationMethod[lang]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Outcomes, Measurement, Limitations, Lessons, Reusability */}
          <div className="grid sm:grid-cols-2 gap-6">
            <SectionBlock title={t.outcomes} body={project.outcomes[lang]} />
            <SectionBlock title={t.measurement} body={project.measurementMethod[lang]} />
            <SectionBlock title={t.limitations} body={project.limitations[lang]} />
            <SectionBlock title={t.reusability} body={project.reusability[lang]} />
          </div>

          {project.lessonsLearned.length > 0 && (
            <section className="space-y-2 pt-4 border-t border-[#ece7df]">
              <h3 className="text-base font-semibold text-[#1f2933]">{t.lessons}</h3>
              <ul className="space-y-2 text-[#4a5568] list-disc pl-5">
                {project.lessonsLearned.map((lesson, idx) => (
                  <li key={idx}>{lesson[lang]}</li>
                ))}
              </ul>
            </section>
          )}
          </>
          )}

          {(project.repositoryUrl || (project.relatedProjectSlug && onOpenRelated)) && (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#3d684a] text-white text-sm font-semibold hover:bg-[#2f523a] transition-colors"
                >
                  <span>{project.repositoryLabel?.[lang] || t.viewRepo}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.relatedProjectSlug && onOpenRelated && (
                <button
                  type="button"
                  onClick={() => onOpenRelated(project.relatedProjectSlug!)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#d6cfc3] bg-white hover:border-[#3d684a] text-[#1f2933] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {project.relatedProjectLabel?.[lang] ||
                      (lang === 'en' ? 'Open related case study' : 'Ver estudo relacionado')}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SectionBlock: React.FC<{ title: string; body: string }> = ({ title, body }) => {
  if (!body || !body.trim()) return null;
  return (
    <section className="space-y-1.5">
      <h3 className="text-sm font-semibold text-[#1f2933]">{title}</h3>
      <p className="text-sm text-[#4a5568] leading-relaxed">{body}</p>
    </section>
  );
};

const ConceptualDiagramBlock: React.FC<{
  diagram: DualFlowDiagram;
  lang: Language;
}> = ({ diagram, lang }) => {
  return (
    <div className="space-y-4">
      {diagram.flows.map((flow) => {
        const isEngineering = flow.id === 'engineering';
        return (
          <div
            key={flow.id}
            className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
              isEngineering
                ? 'bg-[#f4f7f5] border-[#cfe0d5]'
                : 'bg-[#faf8f5] border-[#e5dfd5]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full shrink-0 ${
                  isEngineering ? 'bg-[#2f523a]' : 'bg-[#6b7280]'
                }`}
                aria-hidden="true"
              />
              <h4
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isEngineering ? 'text-[#23472e]' : 'text-[#4a5568]'
                }`}
              >
                {flow.label[lang]}
              </h4>
            </div>

            <div className="space-y-3">
              {flow.tracks.map((track, trackIdx) => (
                <div
                  key={trackIdx}
                  className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-2"
                >
                  {track.nodes.map((node, nodeIdx) => (
                    <React.Fragment key={nodeIdx}>
                      <div
                        className={`px-3.5 py-2.5 rounded-lg border text-xs sm:text-[13px] leading-snug font-medium ${
                          isEngineering
                            ? 'bg-white border-[#c8ddd0] text-[#1f2933]'
                            : 'bg-white border-[#dcd4c7] text-[#1f2933]'
                        }`}
                      >
                        {node[lang]}
                      </div>
                      {nodeIdx < track.nodes.length - 1 && (
                        <span
                          className="flex items-center justify-center text-[#3d684a] shrink-0"
                          aria-hidden="true"
                        >
                          {track.bidirectional ? (
                            <>
                              <ArrowLeftRight className="hidden md:block h-4 w-4" />
                              <ArrowUpDown className="md:hidden h-4 w-4" />
                            </>
                          ) : (
                            <>
                              <ArrowRight className="hidden md:block h-4 w-4" />
                              <ArrowDown className="md:hidden h-4 w-4" />
                            </>
                          )}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
