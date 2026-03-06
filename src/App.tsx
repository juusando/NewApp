import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAnalytics } from '../utils/analytics';

import ErrorBoundary from './components/ErrorBoundary';
import SwipeNav from './components/SwipeNav';
import { useLocalNotifications } from './hooks/useLocalNotifications';
import AboutPage from './pages/AboutPage';
import AboutTheApp from './pages/AboutTheApp';
import AboutZilapp from './pages/AboutZilapp';
import DesignSystem from './pages/DesignSystem';
import OtherApps from './pages/OtherApps';
import QuickTips from './pages/QuickTips';
import RoadmapPage from './pages/Roadmap';
import HomeGate from './components/HomeGate';
import SettingsPage from './pages/SettingsPage';
import WalkthroughPage from './pages/WalkthroughPage';
import WebBrowserPage from './pages/WebBrowser';
import './styles/app.scss';

function App() {
  useAnalytics();

  const { ensurePermissionsAndChannel } = useLocalNotifications();
  useEffect(() => {
    ensurePermissionsAndChannel();
  }, [ensurePermissionsAndChannel]);

  useEffect(() => {
    const configureStatusBar = async () => {
      try {
        await StatusBar.setStyle({ style: Style.Light });
        await StatusBar.setBackgroundColor({ color: '#ffffff00' }); // Transparent
        await StatusBar.setOverlaysWebView({ overlay: true });
        setTimeout(() => {
          SplashScreen.hide();
        }, 200);
      } catch (err) {
        console.warn('StatusBar config failed', err);
      }
    };
    configureStatusBar();
  }, []);

  // Initialize theme (light/dark) once
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const preferDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (preferDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  // Prevent right-click context menu and image drag (CSS handles drag; this reinforces)
  useEffect(() => {
    const preventContextMenu = (e: Event) => e.preventDefault();
    document.addEventListener('contextmenu', preventContextMenu);
    const setImgNoDrag = () => {
      document.querySelectorAll('img').forEach((el) => {
        (el as HTMLImageElement).draggable = false;
      });
    };
    setImgNoDrag();
    const observer = new MutationObserver(setImgNoDrag);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener('contextmenu', preventContextMenu);
      observer.disconnect();
    };
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <SwipeNav />
        <Routes>
          <Route path="/" element={<HomeGate />} />
          <Route path="/walkthrough" element={<WalkthroughPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-zilapp" element={<AboutZilapp />} />
          <Route path="/about-the-app" element={<AboutTheApp />} />
          <Route path="/other-apps" element={<OtherApps />} />
          <Route path="/quick-tips" element={<QuickTips />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/design" element={<DesignSystem />} />
          <Route path="/design-system" element={<DesignSystem />} />
          <Route path="/browser" element={<WebBrowserPage />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
