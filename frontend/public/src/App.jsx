import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import IntroScreen from './sections/IntroScreen.jsx';

const PortfolioHome = lazy(() => import('./pages/PortfolioHome.jsx'));

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] w-full overflow-x-hidden bg-[#030307] text-zinc-100">
        <AnimatePresence mode="wait">
          {!hasEntered ? (
            <IntroScreen key="intro" onEnter={() => setHasEntered(true)} />
          ) : (
            <Suspense fallback={<div className="min-h-[100dvh] bg-[#030307]" />}>
              <PortfolioHome key="portfolio-home" />
            </Suspense>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
