import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import Header from '../components/Header';
import useStatusBarStyle from '../hooks/useStatusBarStyle';
import '../styles/App.scss';

export default function WebBrowserPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { url, title, options } = location.state || { url: '', title: 'Browser', options: {} };
  const toolbar = options?.toolbar ?? true;
  const backgroundColor = options?.backgroundColor as string | undefined;
  const statusBarStyle = (options?.statusBarStyle as 'light' | 'dark' | undefined) ?? 'light';

  // On native platforms, open full-screen in-app browser (no bottom sheet, no theming)
  useEffect(() => {
    const openNative = async () => {
      if (!url) return;
      if (Capacitor.getPlatform() !== 'web') {
        try {
          await Browser.open({
            url,
            presentationStyle: 'fullscreen',
          });
        } catch {
          // no-op
        } finally {
          navigate(-1);
        }
      }
    };
    openNative();
  }, [url, navigate]);

  useEffect(() => {
    if (backgroundColor) {
      document.documentElement.style.setProperty('--browser-bg', backgroundColor);
    }
    return () => {
      if (backgroundColor) document.documentElement.style.removeProperty('--browser-bg');
    };
  }, [backgroundColor]);
  useStatusBarStyle(statusBarStyle);

  return (
    <div className="page-container browser-safe">
      {toolbar && (
        <Header
          title={title || 'Browser'}
          LeftIcon="back"
          onLeftClick={() => navigate(-1)}
          className="browser-header"
        />
      )}

      <div className="browser-container">
        <iframe src={url} title={title || 'Browser'} className="browser-frame" />
      </div>
    </div>
  );
}
