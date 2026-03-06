import React from 'react';
import { useNavigate } from 'react-router-dom';

import Walkthrough, { type WalkthroughPage } from '../components/Walkthrough';
import { setWalkthroughSeen } from '../utils/walkthroughStorage';

const WALKTHROUGH_PAGES: WalkthroughPage[] = [
  {
    title: 'ZILPP!',
    subtitle: 'Beautifully Designed!',
    // icon: 'zilapp',
    contentBoxIcon: 'tips01',
    text: 'Text here! Text here! Text here! Text here! Text here! Text here! Text here! Text here! Text here! Text here! Text here! Text here!',
  },
  {
    title: 'Simple',
    subtitle: 'Easy to use',
    // icon: 'zilapp',
    contentBoxIcon: 'tips02',
    text: 'Get started in seconds. Everything you need, nothing you don’t.',
  },
  {
    title: 'Fast',
    subtitle: 'Lightweight',
    // icon: 'zilapp',
    contentBoxIcon: 'tips03',
    text: 'Built for speed and clarity. Works great on any device.',
  },
  {
    title: 'Yours',
    subtitle: 'Your data, your way',
    // icon: 'zilapp',
    contentBoxIcon: 'tips04',
    text: 'Stay in control. Your information stays private and secure.',
  },
  {
    title: 'Ready?',
    subtitle: 'Let’s go',
    // icon: 'zilapp',
    contentBoxIcon: 'tips05',
    text: 'You’re all set. Tap Start to begin.',
  },
];

const WalkthroughPageComponent: React.FC = () => {
  const navigate = useNavigate();

  const completeOrSkip = () => {
    setWalkthroughSeen().then(() => navigate('/', { replace: true }));
  };

  return (
    <Walkthrough
      pages={WALKTHROUGH_PAGES}
      onComplete={completeOrSkip}
      onSkip={completeOrSkip}
      startLabel="START"
      skipLabel="Skip"
    />
  );
};

export default WalkthroughPageComponent;
