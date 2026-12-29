import { useEffect } from 'react';
import type { Locale, ProjectItem } from '../data/siteConfig';
import { ProjectIllustration } from './Illustrations';

interface ProjectSheetProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function ProjectSheet({ project, locale, onClose, onNavigate }: ProjectSheetProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isZh = locale === 'zh';
  const milestones = project.milestones?.[locale];

  return (
    <div className="sheet-backdrop" role="presentation" onClick={onClose}>
      <div
        id="project-sheet"
        className={`project-sheet ${project.featured ? 'is-featured-sheet' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部杂志档案眉标栏 */}
        <div className="sheet-header">
          <div className="sheet-meta-line">
            <span className="sheet-kicker">{isZh ? 'PROJECT DOSSIER' : 'PROJECT DOSSIER'}</span>
            <span className="sheet-meta-dot" aria-hidden="true">
              ·
            </span>
            <span className="sheet-year">{project.year}</span>
            {project.featured && (
              <span className="sheet-featured-pill">{isZh ? '主打历程' : 'FEATURED'}</span>
            )}
          </div>

          <button
            type="button"
            className="sheet-close-pill"
            onClick={onClose}
            aria-label={isZh ? '关闭详情' : 'Close dialog'}
          >
            <span>ESC</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* 主内容区：蓝图线稿展台 + 标题与故事 */}
        <div className="sheet-grid">
          <div className="sheet-art-stage">
            <span className="stage-corner tl" aria-hidden="true" />
            <span className="stage-corner tr" aria-hidden="true" />
            <span className="stage-corner bl" aria-hidden="true" />
            <span className="stage-corner br" aria-hidden="true" />
            <ProjectIllustration
              kind={project.illustration}
              customImage={project.customImage}
              alt={project.title}
              className="sheet-illustration"
            />
          </div>

          <div className="sheet-body">
            <h2 id="sheet-title" className="sheet-title">
              {project.title}
            </h2>

            <p className="sheet-lead">{project.summary[locale]}</p>
            <p className="sheet-details">{project.details[locale]}</p>
          </div>
        </div>

        {/* 专属横跨演进历程时间轴（kuforaoe 等带里程碑的项目） */}
        {milestones && milestones.length > 0 && (
          <section
            className="sheet-timeline-band"
            aria-label={isZh ? '项目演进历程' : 'Project evolution'}
          >
            <div className="sheet-timeline-head">
              <span>{isZh ? 'EVOLUTION · 演进历程' : 'EVOLUTION · MILESTONES'}</span>
              <span>{String(milestones.length).padStart(2, '0')} STAGES</span>
            </div>

            <ol className="sheet-timeline">
              {milestones.map((step, stepIndex) => {
                const isCurrent = stepIndex === milestones.length - 1;
                return (
                  <li key={step} className={`timeline-node ${isCurrent ? 'is-current' : ''}`}>
                    <span className="timeline-num" aria-hidden="true">
                      {String(stepIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="timeline-rail" aria-hidden="true">
                      <span className="timeline-dot" />
                    </span>
                    <span className="timeline-label">{step}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* 底部标签与操作按钮栏 */}
        <div className="sheet-footer">
          <div className="sheet-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="sheet-tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="sheet-actions">
            {project.internalRoute && (
              <button
                type="button"
                className="sheet-cta"
                onClick={() => {
                  onClose();
                  onNavigate(project.internalRoute!);
                }}
              >
                {project.actionLabel ? project.actionLabel[locale] : isZh ? '立即体验 →' : 'Open →'}
              </button>
            )}

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={project.internalRoute ? 'sheet-secondary' : 'sheet-cta'}
              >
                {project.actionLabel && !project.internalRoute
                  ? project.actionLabel[locale]
                  : isZh
                    ? '访问链接 ↗'
                    : 'Visit Link ↗'}
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sheet-secondary"
              >
                {project.repoLabel
                  ? project.repoLabel[locale]
                  : isZh
                    ? 'GitHub 源码 ↗'
                    : 'Source Code ↗'}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
