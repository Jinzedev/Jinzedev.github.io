import { useCallback, useEffect, useState } from 'react';
import { AmbientRadio } from './components/AmbientRadio';
import { FortuneModal } from './components/FortuneModal';
import type { Locale } from './data/siteConfig';
import { HomePage } from './pages/HomePage';
import { MuyuPage } from './pages/MuyuPage';
import { playLampClick } from './utils/sound';

type RouteView = 'home' | 'muyu';

function resolveRoute(pathname: string, hash: string): RouteView {
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const normalizedHash = hash.toLowerCase();
  if (normalizedPath === '/muyu' || normalizedHash === '#/muyu' || normalizedHash === '#muyu') {
    return 'muyu';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<RouteView>(() =>
    resolveRoute(window.location.pathname, window.location.hash),
  );

  const [isDark, setIsDark] = useState<boolean>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr !== 'light';
  });

  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('jinze-locale');
      return saved === 'en' ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  });

  const [fortuneOpen, setFortuneOpen] = useState(false);
  const [radioOpen, setRadioOpen] = useState(false);

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#1c1c1e' : '#f5f3ef');
    }
    try {
      localStorage.setItem('jinze-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    try {
      localStorage.setItem('jinze-locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    document.title =
      route === 'muyu'
        ? locale === 'zh'
          ? '电子木鱼 · Jinze'
          : 'Digital Woodblock · Jinze'
        : locale === 'zh'
          ? 'Jinze · 槿泽'
          : 'Jinze';
  }, [route, locale]);

  const navigate = useCallback((path: string) => {
    const nextRoute = resolveRoute(path, '');
    const targetPath = nextRoute === 'muyu' ? '/muyu' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const nextIsDark = !prev;
      playLampClick(!nextIsDark);
      return nextIsDark;
    });
  }, []);

  // 全局隐藏快捷键暗号：L 开关台灯，M 电子木鱼，F 赛博灵签，A 白噪音电台
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === 'l') {
        event.preventDefault();
        toggleTheme();
      } else if (key === 'm') {
        event.preventDefault();
        setFortuneOpen(false);
        navigate(route === 'muyu' ? '/' : '/muyu');
      } else if (key === 'f') {
        event.preventDefault();
        setFortuneOpen((prev) => !prev);
      } else if (key === 'a') {
        event.preventDefault();
        setRadioOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, route, toggleTheme]);

  return (
    <>
      {route === 'muyu' ? (
        <MuyuPage
          isDark={isDark}
          onToggleTheme={toggleTheme}
          locale={locale}
          onNavigate={navigate}
        />
      ) : (
        <HomePage
          isDark={isDark}
          onToggleTheme={toggleTheme}
          locale={locale}
          onChangeLocale={setLocale}
          onNavigate={navigate}
          onOpenFortune={() => setFortuneOpen(true)}
        />
      )}

      {/* 全局跨页不断流的纸感白噪音小电台 */}
      <AmbientRadio
        locale={locale}
        open={radioOpen}
        onToggleOpen={() => setRadioOpen((prev) => !prev)}
        onClose={() => setRadioOpen(false)}
      />

      {/* 全局可随时呼出的赛博灵签弹窗 */}
      <FortuneModal open={fortuneOpen} locale={locale} onClose={() => setFortuneOpen(false)} />
    </>
  );
}
