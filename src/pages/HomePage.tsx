import { useEffect, useRef, useState } from 'react';
import {
  GithubIcon,
  HandArrow,
  MailIcon,
  ProjectIllustration,
  QqIcon,
  TableLamp,
} from '../components/Illustrations';
import { ProjectSheet } from '../components/ProjectSheet';
import { siteConfig, type Locale, type ProjectItem } from '../data/siteConfig';

interface HomePageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  onNavigate: (path: string) => void;
  onOpenFortune: () => void;
}

function formatClock(now: Date): string {
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function getTimeMood(hour: number, locale: Locale): string {
  if (hour >= 0 && hour < 6) {
    return locale === 'zh' ? '深夜能量守恒中' : 'Late-night owl mode';
  }
  if (hour >= 6 && hour < 12) {
    return locale === 'zh' ? '缓慢开机中' : 'Slowly booting up';
  }
  if (hour >= 12 && hour < 18) {
    return locale === 'zh' ? '午后摸鱼时段' : 'Afternoon drifting';
  }
  return locale === 'zh' ? '夜间自由活动' : 'Evening tinkering';
}

export function HomePage({
  isDark,
  onToggleTheme,
  locale,
  onChangeLocale,
  onNavigate,
  onOpenFortune,
}: HomePageProps) {
  const { profile, projects, friends, favorites } = siteConfig;
  const isZh = locale === 'zh';

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isWiggling, setIsWiggling] = useState(false);
  const [tipIndex, setTipIndex] = useState(-1);
  const [toast, setToast] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const menuRef = useRef<HTMLDivElement>(null);
  const wiggleTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      setScrollProgress(ratio);
      setShowBackTop(scrollTop > 280);
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (wiggleTimerRef.current) window.clearTimeout(wiggleTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  const triggerWiggle = () => {
    setIsWiggling(false);
    window.requestAnimationFrame(() => {
      setIsWiggling(true);
    });
    const list = profile.avatarTips[locale];
    setTipIndex((prev) => (prev + 1) % list.length);

    if (wiggleTimerRef.current) window.clearTimeout(wiggleTimerRef.current);
    wiggleTimerRef.current = window.setTimeout(() => {
      setIsWiggling(false);
    }, 620);
  };

  const handleCopyQq = async () => {
    try {
      await navigator.clipboard.writeText(profile.contacts.qq);
      showToast(isZh ? `已复制 QQ：${profile.contacts.qq}` : `Copied QQ: ${profile.contacts.qq}`);
    } catch {
      showToast(`QQ: ${profile.contacts.qq}`);
    }
  };

  const activeTip =
    tipIndex >= 0 ? profile.avatarTips[locale][tipIndex % profile.avatarTips[locale].length] : null;

  return (
    <div className="editorial-page">
      {/* 顶部 2px 珊瑚红阅读进度线 */}
      <div className="reading-progress-track" aria-hidden="true">
        <div className="reading-progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      {/* 极简顶部悬浮导航 */}
      <header className="masthead">
        <div className="masthead-dock" ref={menuRef}>
          <div className="masthead-inner">
            <nav className="masthead-contacts" aria-label={isZh ? '联系我' : 'Contact'}>
              <a
                href={profile.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href={`mailto:${profile.contacts.email}`}
                aria-label={isZh ? '邮箱' : 'Email'}
                title={profile.contacts.email}
              >
                <MailIcon />
              </a>
              <button
                type="button"
                onClick={handleCopyQq}
                aria-label={isZh ? '复制 QQ 号' : 'Copy QQ'}
                title={`QQ: ${profile.contacts.qq}`}
              >
                <QqIcon />
              </button>
            </nav>

            <span className="masthead-divider" aria-hidden="true" />

            <button
              type="button"
              className={`masthead-trigger ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="masthead-project-dropdown"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>{isZh ? '项目目录' : 'Projects'}</span>
              <svg
                className="chevron"
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1.25 5 5 9 1.25"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="masthead-muyu-link"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('/muyu');
              }}
            >
              {isZh ? '电子木鱼' : 'Woodblock'}
            </button>

            <button
              type="button"
              className="masthead-muyu-link"
              onClick={() => {
                setMenuOpen(false);
                onOpenFortune();
              }}
            >
              {isZh ? '抽一签' : 'Fortune'}
            </button>

            <span className="masthead-divider" aria-hidden="true" />

            <div className="locale-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={locale === 'zh' ? 'is-active' : ''}
                onClick={() => onChangeLocale('zh')}
                aria-pressed={locale === 'zh'}
              >
                中
              </button>
              <span className="locale-slash">/</span>
              <button
                type="button"
                className={locale === 'en' ? 'is-active' : ''}
                onClick={() => onChangeLocale('en')}
                aria-pressed={locale === 'en'}
              >
                EN
              </button>
            </div>
          </div>

          {menuOpen && (
            <div
              id="masthead-project-dropdown"
              className="project-dropdown"
              role="region"
              aria-label={isZh ? '项目目录' : 'Projects'}
            >
              <div className="dropdown-head">
                <span className="dropdown-head-title">
                  INDEX · {String(projects.length).padStart(2, '0')} {isZh ? '项收录' : 'PROJECTS'}
                </span>
                <button
                  type="button"
                  className="dropdown-esc"
                  onClick={() => setMenuOpen(false)}
                  aria-label={isZh ? '收起目录' : 'Close menu'}
                >
                  ESC ×
                </button>
              </div>

              <ul className="project-index-grid">
                {projects.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="project-mini-card"
                      onClick={() => {
                        setMenuOpen(false);
                        setSelectedProject(item);
                      }}
                    >
                      <span className="mini-index" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="mini-art">
                        <ProjectIllustration
                          kind={item.illustration}
                          customImage={item.customImage}
                          alt={item.title}
                        />
                      </div>
                      <span className="mini-title">{item.title}</span>
                      <span className="mini-year">{item.year}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* 主体杂志跨页 */}
      <main className="spread-shell">
        {/* 首屏 Hero 杂志排版区 */}
        <section className="hero-spread" aria-label={isZh ? '个人简介' : 'Introduction'}>
          {/* 左侧：头像 + 署名 + 手绘标注 */}
          <div className="hero-identity">
            <div className="portrait-cluster">
              <div className="portrait-stage">
                <button
                  type="button"
                  className={`portrait-frame ${isWiggling ? 'is-wiggling' : ''}`}
                  onClick={triggerWiggle}
                  aria-label={isZh ? '晃动头像' : 'Wiggle portrait'}
                >
                  <img
                    src={profile.avatar}
                    alt={`${profile.name} (${profile.cnName})`}
                    draggable={false}
                  />
                  <span className="portrait-tape" aria-hidden="true" />
                </button>

                {activeTip && (
                  <div className="portrait-bubble" role="status" aria-live="polite">
                    {activeTip}
                  </div>
                )}

                <div className="annotation annotation-portrait">
                  <span>{isZh ? '这是我，点我可以晃。' : 'That’s me—click to wiggle.'}</span>
                  <HandArrow variant="up-right" />
                </div>
              </div>

              <div className="byline-block">
                <div className="annotation annotation-name">
                  <span>{isZh ? '这是我的名字。' : 'This is my name.'}</span>
                  <HandArrow variant="down-right" />
                </div>

                <button type="button" className="byline-name" onClick={triggerWiggle}>
                  <span className="byline-en">{profile.name}</span>
                  <span className="byline-cn">{profile.cnName}</span>
                </button>

                <div className="hero-links-annotated">
                  <div className="annotated-link">
                    <span className="annotation-inline">{isZh ? '我的代码仓库' : 'My GitHub'}</span>
                    <HandArrow variant="down-right" className="small-arrow" />
                    <a
                      href={profile.contacts.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="accent-link"
                    >
                      GitHub
                    </a>
                  </div>

                  <div className="annotated-link">
                    <button type="button" className="accent-link" onClick={handleCopyQq}>
                      QQ · {profile.contacts.qq}
                    </button>
                    <HandArrow variant="left-up" className="small-arrow" />
                    <span className="annotation-inline">
                      {isZh ? '点一下复制' : 'Click to copy'}
                    </span>
                  </div>

                  <div className="annotated-link">
                    <a href={`mailto:${profile.contacts.email}`} className="accent-link">
                      Email
                    </a>
                    <span className="annotation-inline muted-mono">{profile.contacts.email}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-intro-copy">
              <p>{profile.tagline[locale]}</p>
              <p className="hero-intro-sub">{profile.aboutNote[locale]}</p>
            </div>
          </div>

          {/* 右侧：超大 Hello. + 桌边台灯开关 */}
          <div className="hero-display">
            <div className="hello-lockup">
              <h1 className="hello-word">{profile.greeting}</h1>
              <div className="lamp-dock">
                <TableLamp
                  isDark={isDark}
                  onToggle={onToggleTheme}
                  ariaLabel={
                    isDark
                      ? isZh
                        ? '拉动台灯开关，点亮浅色模式'
                        : 'Switch lamp on for light mode'
                      : isZh
                        ? '拉动台灯开关，切换暗黑模式'
                        : 'Switch lamp off for dark mode'
                  }
                />
                <div className="annotation annotation-lamp">
                  <HandArrow variant="up-right" className="lamp-arrow" />
                  <span>
                    {isDark ? (isZh ? '点我开灯' : 'Lights on') : isZh ? '点我关灯' : 'Lights off'}
                  </span>
                </div>
              </div>
            </div>

            <div className="editorial-issue-meta">
              <span className="live-clock-row" aria-label={isZh ? '本地时间' : 'Local time'}>
                <span className="clock-pulse-dot" aria-hidden="true" />
                <span>{formatClock(now)}</span>
                <span>·</span>
                <span>{getTimeMood(now.getHours(), locale)}</span>
              </span>
              <span>·</span>
              <button
                type="button"
                className="inline-muyu-shortcut"
                onClick={() => onNavigate('/muyu')}
              >
                {isZh ? '先敲一下木鱼 ↗' : 'Tap Woodblock ↗'}
              </button>
            </div>
          </div>
        </section>

        {/* 核心杂志拼贴作品区（不规则图文环绕） */}
        <section
          className="editorial-spread"
          aria-label={isZh ? '作品与折腾记录' : 'Projects and Experiments'}
        >
          <ul className="spread-grid">
            {projects.map((project, index) => {
              const regularIndex = project.featured ? 0 : index - (projects[0]?.featured ? 1 : 0);
              return (
                <li
                  key={project.id}
                  className={`story-entry story-side-${project.side} ${
                    project.featured ? 'is-featured' : ''
                  } ${!project.featured && regularIndex % 2 === 1 ? 'is-offset' : ''}`}
                >
                  <article className="story-article">
                    <button
                      type="button"
                      className={`story-art shape-${project.illustration}`}
                      onClick={() => setSelectedProject(project)}
                      aria-label={isZh ? `查看 ${project.title}` : `Inspect ${project.title}`}
                    >
                      <ProjectIllustration
                        kind={project.illustration}
                        customImage={project.customImage}
                        alt={project.title}
                      />
                    </button>

                    <p className="story-prose">
                      <button
                        type="button"
                        className="story-title-inline"
                        onClick={() => setSelectedProject(project)}
                      >
                        <em>{project.title}</em>
                      </button>{' '}
                      {project.summary[locale]}
                      {project.internalRoute && (
                        <>
                          {' '}
                          <button
                            type="button"
                            className="story-quick-jump"
                            onClick={() => onNavigate(project.internalRoute!)}
                          >
                            {isZh ? '[去敲两下 →]' : '[Try it →]'}
                          </button>
                        </>
                      )}
                    </p>

                    {project.milestones && (
                      <ol
                        className="story-milestones"
                        aria-label={isZh ? '项目历程' : 'Project journey'}
                      >
                        {project.milestones[locale].map((step, stepIndex) => (
                          <li key={step} className="milestone-step">
                            <span
                              className={
                                stepIndex === project.milestones![locale].length - 1
                                  ? 'milestone-label is-current'
                                  : 'milestone-label'
                              }
                            >
                              {step}
                            </span>
                            {stepIndex < project.milestones![locale].length - 1 && (
                              <span className="milestone-sep" aria-hidden="true">
                                →
                              </span>
                            )}
                          </li>
                        ))}
                      </ol>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 好友链接专栏 */}
        <section className="friends-section" aria-label={isZh ? '好友链接' : 'Friends'}>
          <div className="section-heading">
            <div className="section-heading-main">
              <h2 className="section-serif-title">Friends &amp; Neighbors</h2>
              <span className="section-zh-note">
                {isZh ? '老朋友们的传送门' : 'Portals to friends'}
              </span>
            </div>
            <span className="section-count">
              {String(friends.length).padStart(2, '0')} {isZh ? '位邻里' : 'LINKS'}
            </span>
          </div>

          <ul className="friends-list">
            {friends.map((friend, index) => (
              <li key={friend.url} className="friend-row">
                <a
                  href={friend.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="friend-bookmark"
                >
                  <span className="friend-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="friend-name">{friend.name}</span>
                  <span className="friend-leader" aria-hidden="true" />
                  {friend.note && <span className="friend-host">{friend.note[locale]}</span>}
                  <span className="friend-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* 底部 Special Thanks / 爱好致谢墙 */}
        <footer id="special-thanks" className="thanks-section">
          <h2 className="thanks-title">Special Thanks</h2>
          <p className="thanks-subtitle">
            {isZh
              ? '一些给过我灵感、参与过或一直在用的开源项目、游戏与朋友们'
              : 'Open-source projects, games, and friends that inspired or powered my builds'}
          </p>

          <ul className="favorites-cloud">
            {favorites.map((fav) => {
              const iconNode = fav.icon ? (
                <img
                  src={fav.icon}
                  alt=""
                  className="fav-icon"
                  width={18}
                  height={18}
                  loading="lazy"
                  draggable={false}
                />
              ) : fav.mark ? (
                <span className="fav-mark">{fav.mark}</span>
              ) : null;

              return (
                <li key={fav.label}>
                  {fav.url ? (
                    <a
                      href={fav.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fav-item is-link"
                    >
                      {iconNode}
                      <span>{fav.label}</span>
                    </a>
                  ) : (
                    <span className="fav-item">
                      {iconNode}
                      <span>{fav.label}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="colophon">
            <span>
              © {new Date().getFullYear()} {profile.name} ({profile.cnName})
            </span>
            <span aria-hidden="true">·</span>
            <span>Built with Vite+</span>
            <span aria-hidden="true">·</span>
            <button type="button" className="colophon-link" onClick={() => onNavigate('/muyu')}>
              {isZh ? '敲电子木鱼' : 'Digital Woodblock'}
            </button>
          </div>

          <div className="shortcut-hints" aria-label={isZh ? '快捷键提示' : 'Keyboard shortcuts'}>
            <span>
              <kbd>L</kbd> {isZh ? '台灯' : 'Lamp'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <kbd>M</kbd> {isZh ? '木鱼' : 'Woodblock'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <kbd>F</kbd> {isZh ? '灵签' : 'Fortune'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <kbd>A</kbd> {isZh ? '白噪音' : 'Radio'}
            </span>
          </div>
        </footer>
      </main>

      {/* 回到顶部小按钮 */}
      <button
        type="button"
        className={`back-to-top ${showBackTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={isZh ? '回到顶部' : 'Back to top'}
        title={isZh ? '回到顶部' : 'Back to top'}
        tabIndex={showBackTop ? 0 : -1}
      >
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M9 14V4M4.5 8.5 9 4l4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* 项目详情抽屉 */}
      <ProjectSheet
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
        onNavigate={onNavigate}
      />

      {/* 轻提示 Toast */}
      {toast && (
        <div className="paper-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
