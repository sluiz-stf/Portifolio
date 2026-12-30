import React, { useCallback, useEffect, useState } from 'react';
import type {
  Language,
  PublicCvStatus,
  PublicPortfolioPayload,
  PublicProject,
} from './shared/types';
import {
  COPY,
  detectInitialLanguage,
  persistLanguage,
} from './i18n/translations';
import { fetchPublicCvStatus, fetchPublicPortfolio } from './utils/api';
import { PublicPortfolioView } from './components/public/PublicPortfolioView';

const DEFAULT_TITLE =
  'Stênia Luiz Santos — Senior Data Engineer | Technical Leadership · AI & Solution Architecture';

function getSlugFromLocation(): string | null {
  const match = window.location.pathname.match(/^\/(?:(?:en|pt)\/)?projects\/([a-z0-9-]+)$/);
  if (match) return match[1];
  const params = new URLSearchParams(window.location.search);
  return params.get('project');
}

function getLangFromLocation(): Language | null {
  const params = new URLSearchParams(window.location.search);
  const paramLang = params.get('lang')?.toLowerCase();
  if (paramLang === 'en' || paramLang === 'pt') return paramLang;
  if (window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')) return 'en';
  if (window.location.pathname === '/pt' || window.location.pathname.startsWith('/pt/')) return 'pt';
  return null;
}

function isKnownHomePath(pathname: string): boolean {
  return (
    pathname === '/' ||
    pathname === '/en' ||
    pathname === '/en/' ||
    pathname === '/pt' ||
    pathname === '/pt/'
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => detectInitialLanguage());
  const [publicData, setPublicData] = useState<PublicPortfolioPayload | null>(null);
  const [cvStatus, setCvStatus] = useState<PublicCvStatus>({ en: false, pt: false });
  const [loadingPublic, setLoadingPublic] = useState(true);
  const [publicError, setPublicError] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<PublicProject | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);

  const loadPublic = useCallback(async () => {
    setLoadingPublic(true);
    setPublicError(null);
    try {
      const [payload, cvs] = await Promise.all([
        fetchPublicPortfolio(),
        fetchPublicCvStatus(),
      ]);
      setPublicData(payload);
      setCvStatus(cvs);

      const pathname = window.location.pathname;
      const slug = getSlugFromLocation();
      if (slug) {
        const found = payload.projects.find((p) => p.slug === slug);
        if (found) {
          setSelectedProject(found);
          setIsNotFound(false);
        } else {
          setSelectedProject(null);
          setIsNotFound(true);
        }
      } else if (isKnownHomePath(pathname)) {
        setSelectedProject(null);
        setIsNotFound(false);
      } else {
        setSelectedProject(null);
        setIsNotFound(true);
      }
    } catch (err) {
      setPublicError(err instanceof Error ? err.message : 'Load failed');
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  useEffect(() => {
    loadPublic();
  }, [loadPublic]);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (isNotFound) {
      document.title =
        lang === 'pt'
          ? 'Página não encontrada | Stênia Luiz Santos'
          : 'Page not found | Stênia Luiz Santos';
    } else if (selectedProject) {
      document.title = `${selectedProject.title[lang]} | Stênia Luiz Santos`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [lang, selectedProject, isNotFound]);

  // Keep browser Back/Forward synced with shareable project URLs & language params
  useEffect(() => {
    const onPopState = () => {
      const urlLang = getLangFromLocation();
      if (urlLang) setLang(urlLang);
      const slug = getSlugFromLocation();
      if (slug && publicData) {
        const found = publicData.projects.find((p) => p.slug === slug);
        setSelectedProject(found || null);
        setIsNotFound(!found);
      } else if (isKnownHomePath(window.location.pathname)) {
        setSelectedProject(null);
        setIsNotFound(false);
      } else {
        setSelectedProject(null);
        setIsNotFound(true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [publicData]);

  const handleToggleLang = () => {
    const next: Language = lang === 'en' ? 'pt' : 'en';
    setLang(next);
    persistLanguage(next);
    if (!isNotFound) {
      const targetPath = selectedProject
        ? `/projects/${selectedProject.slug}?lang=${next}`
        : `/?lang=${next}`;
      window.history.replaceState({}, '', `${targetPath}${window.location.hash || ''}`);
    }
  };

  const handleSelectProject = (project: PublicProject | null) => {
    setSelectedProject(project);
    setIsNotFound(false);
    if (project) {
      window.history.pushState({}, '', `/projects/${project.slug}?lang=${lang}`);
      document.title = `${project.title[lang]} | Stênia Luiz Santos`;
    } else {
      window.history.pushState({}, '', `/?lang=${lang}`);
      document.title = DEFAULT_TITLE;
    }
  };

  if (loadingPublic && !publicData) {
    return (
      <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center text-sm text-[#4a5568]">
        {lang === 'en' ? 'Loading portfolio...' : 'Carregando portfólio...'}
      </div>
    );
  }

  if (publicError || !publicData) {
    const t = COPY[lang].footer;
    return (
      <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center p-6">
        <div className="max-w-md bg-white border border-[#e5dfd5] rounded-2xl p-6 text-center space-y-4">
          <p className="text-sm text-[#4a5568]">{t.loadError}</p>
          <button
            type="button"
            onClick={loadPublic}
            className="px-4 py-2 rounded-lg bg-[#3d684a] text-white text-xs font-semibold cursor-pointer"
          >
            {t.retry}
          </button>
        </div>
      </div>
    );
  }

  if (isNotFound) {
    return (
      <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center p-6">
        <div className="max-w-md bg-white border border-[#e5dfd5] rounded-2xl p-8 text-center space-y-4">
          <h1 className="font-editorial text-2xl font-medium text-[#1f2933]">
            {lang === 'pt' ? 'Página não encontrada' : 'Page not found'}
          </h1>
          <p className="text-sm text-[#4a5568] leading-relaxed">
            {lang === 'pt'
              ? 'O endereço solicitado não está disponível neste portfólio público.'
              : 'The requested page is not available on this public portfolio.'}
          </p>
          <button
            type="button"
            onClick={() => handleSelectProject(null)}
            className="px-5 py-2.5 rounded-lg bg-[#3d684a] hover:bg-[#2f523a] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {lang === 'pt' ? 'Voltar ao portfólio' : 'Back to portfolio'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <PublicPortfolioView
      data={publicData}
      cvStatus={cvStatus}
      lang={lang}
      onToggleLang={handleToggleLang}
      selectedProject={selectedProject}
      onSelectProject={handleSelectProject}
    />
  );
}
