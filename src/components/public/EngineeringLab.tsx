import React from 'react';
import { ArrowUpRight, ChevronDown, Maximize2, X } from 'lucide-react';
import type { Language, PublicProject } from '../../shared/types';
import { projects, tracks } from '../../i18n/lab';

interface Props {
  lang: Language;
  rag?: PublicProject;
  onSelect: (project: PublicProject) => void;
}

export function EngineeringLab({ lang, rag, onSelect }: Props) {
  const t = (pt: string, en: string) => lang === 'pt' ? pt : en;
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = React.useState(projects[0]);
  const link = 'inline-flex items-center gap-1 text-sm font-semibold text-[#2f523a] hover:underline underline-offset-4';
  return (
    <div className="border-y border-[#e5dfd5] bg-[#f4f1ec]/55 mb-12">
      <section id="engineering-lab" className="scroll-mt-16 max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <h2 className="font-editorial text-3xl sm:text-4xl">{t('Projetos para explorar', 'Projects to explore')}</h2>
        <p className="text-[#4a5568] mt-3 mb-8">{t('Explore três decisões técnicas com dados sintéticos. Selecione uma imagem para ampliá-la.', 'Explore three engineering decisions with synthetic data. Select an image to enlarge it.')}</p>
        <div className="grid lg:grid-cols-3 gap-5">
          {projects.map(p => {
            const isRag = p.image === 'knowledge-desk.png';
            return (
              <article key={p.title} className="bg-white border border-[#e5dfd5] rounded-2xl overflow-hidden flex flex-col">
                <button type="button" aria-label={t('Ampliar ', 'Enlarge ') + p.title} className="relative cursor-zoom-in border-b border-[#e5dfd5] focus-visible:outline-offset-[-3px]" onClick={() => {
                  setPreview(p);
                  dialog.current?.showModal();
                }}>
                  <img loading="lazy" src={'/lab/' + p.image} alt="" className="aspect-video w-full object-cover object-top" />
                  <Maximize2 aria-hidden className="absolute bottom-2 right-2 bg-white rounded p-1 border border-[#e5dfd5] size-7" />
                </button>
                <div className="p-6 flex-1 flex flex-col gap-3 text-sm leading-relaxed text-[#4a5568]">
                  <span className="text-xs text-[#3d684a] font-semibold">{p.type[lang]}</span>
                  <h3 className="text-xl text-[#1f2933] font-semibold">{p.title}</h3>
                  <p>{isRag ? rag?.summary[lang] : p.body?.[lang]}</p>
                  <h4 className="font-semibold text-[#1f2933]">{t('Decisão técnica','Engineering decision')}</h4>
                  <p>{p.decision[lang]}</p>
                  <p className="text-xs leading-relaxed">{p.evidence[lang]}</p>
                  <p className="mt-auto text-xs leading-relaxed text-[#3d684a]">{p.stack}</p>
                  <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-[#ece7df]">
                    <a href={isRag ? rag?.repositoryUrl || p.url : p.url} className={link} target="_blank" rel="noopener noreferrer">
                      {t('Ver código','View code')}<ArrowUpRight aria-hidden size={15}/>
                    </a>
                    {p.dashboard && (
                      <a href={p.dashboard} className={link} target="_blank" rel="noopener noreferrer">
                        {t('Abrir painel em inglês', 'Open dashboard')}<ArrowUpRight aria-hidden size={15}/>
                      </a>
                    )}
                    {isRag && rag && <button type="button" className={link+' cursor-pointer'} onClick={()=>onSelect(rag)}>{t('Estudo de caso','Case study')}</button>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <dialog ref={dialog} aria-label={preview.title} className="m-auto max-w-[94vw] max-h-[90dvh] rounded-xl backdrop:bg-black/65" onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}>
          <div className="flex items-center justify-between px-4 py-2 bg-white sticky top-0 border-b border-[#e5dfd5]">
            <strong>{preview.title}</strong>
            <button type="button" className="cursor-pointer p-2" aria-label={t('Fechar imagem','Close image')} onClick={()=>dialog.current?.close()}><X size={20}/></button>
          </div>
          <img loading="lazy" src={'/lab/'+preview.image} alt={preview.title} className="max-w-full" />
        </dialog>
      </section>
      <section id="ai-lab" className="scroll-mt-20 max-w-6xl mx-auto px-5 sm:px-8 pb-16">
        <h2 className="font-editorial text-3xl sm:text-4xl">AI Engineering Lab</h2>
        <p className="max-w-3xl mt-3 mb-6 text-[#4a5568]">{t('Concluí as duas formações de Ed Donner e implementei os projetos guiados, com adaptações próprias em alguns exercícios. Os links levam ao material do instrutor.', 'I completed both programs by Ed Donner and implemented the guided projects, adapting some exercises. The links lead to the instructor’s course materials.')}</p>
        {tracks.map(track=>(
          <details key={track.title} className="group bg-white border border-[#e5dfd5] rounded-xl mb-3">
            <summary className="flex items-center justify-between cursor-pointer p-5 gap-3">
              <span className="font-semibold">{track.title} <span className="text-sm text-[#3d684a] whitespace-nowrap">· {track.items.length} {t('exercícios','exercises')}</span></span>
              <ChevronDown size={18} className="shrink-0 group-open:rotate-180"/>
            </summary>
            <ol className="list-decimal marker:text-[#3d684a] grid sm:grid-cols-2 gap-x-12 gap-y-5 text-sm pl-10 pr-6 py-3">
              {track.items.map(item=><li key={item.title.en}><strong>{item.title[lang]}</strong><p className="mt-1 text-[#4a5568]">{item.description[lang]}</p></li>)}
            </ol>
            <a href={track.url} className={link+' p-5'} target="_blank" rel="noopener noreferrer">{t('Material do instrutor','Instructor materials')}<ArrowUpRight size={15}/></a>
          </details>
        ))}
      </section>
    </div>
  );
}
