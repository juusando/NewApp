import { StatusBar, Style } from '@capacitor/status-bar';
import { useEffect } from 'react';

export default function useStatusBarStyle(style: 'light' | 'dark') {
  useEffect(() => {
    StatusBar.setStyle({ style: style === 'dark' ? Style.Dark : Style.Light }).catch(() => {});
    return () => {
      StatusBar.setStyle({ style: Style.Light }).catch(() => {});
    };
  }, [style]);
}
