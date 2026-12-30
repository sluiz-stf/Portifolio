import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language, PublicProject } from '../../shared/types';
import { COPY, DOMAIN_LABELS, STAGE_LABELS } from '../../i18n/translations';

interface PublicProjectCardProps {
  project: PublicProject;
  lang: Language;
  featured?: boolean;
  onOpen: (project: PublicProject) => void;
}

export const PublicProjectCard: React.FC<PublicProjectCardProps> = ({
  project,
  lang,
  featured = false,
  onOpen,
}) => {
  const t = COPY[lang];

  return (
    <article
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group bg-white border border-[#e5dfd5] hover:border-[#3d684a]/60 rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d684a]"
    >
      <div className="space-y-3">
        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6b7280]">
          <span className="font-medium text-[#3d684a]">{DOMAIN_LABELS[project.domain][lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{STAGE_LABELS[project.stage][lang]}</span>
          {project.isAcademicHighlight && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#1f2933] font-medium">{t.featured.academicTag}</span>
            </>
          )}
        </div>

        <h3
          className={`${
            featured ? 'text-xl' : 'text-lg'
          } font-semibold text-[#1f2933] leading-snug group-hover:text-[#2f523a] transition-colors`}
        >
          {project.title[lang]}
        </h3>

        <p className="text-xs text-[#6b7280]">{project.sector[lang]}</p>

        {project.originNote && (
          <p className="text-xs text-[#2f523a] font-medium leading-snug">
            {project.originNote[lang]}
          </p>
        )}

        <p className="text-sm text-[#4a5568] leading-relaxed">
          {project.summary[lang]}
        </p>
      </div>

      <div className="space-y-3 pt-3 border-t border-[#f0ebe3]">
        {project.indicators.filter((ind) => !ind.isQualitative).length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {project.indicators
              .filter((ind) => !ind.isQualitative)
              .slice(0, 2)
              .map((ind) => (
                <div key={ind.id} className="min-w-0">
                  <span className="font-semibold text-[#2f523a] tabular-nums">
                    {ind.displayText[lang]}
                  </span>{' '}
                  <span className="text-[#6b7280]">{ind.label[lang]}</span>
                </div>
              ))}
          </div>
        )}

        {project.technologies.length > 0 && (
          <p className="text-xs text-[#6b7280] leading-relaxed">
            {project.technologies.slice(0, 6).join(' · ')}
            {project.technologies.length > 6 ? ` · +${project.technologies.length - 6}` : ''}
          </p>
        )}

        <div className="flex items-center justify-between text-xs font-semibold text-[#2f523a]">
          <span>{t.featured.openCase}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </article>
  );
};
