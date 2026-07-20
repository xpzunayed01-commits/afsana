/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { AuroraBackground } from './components/AuroraBackground';
import { AudioPlayer } from './components/AudioPlayer';
import { Scene1 } from './components/scenes/Scene1';
import { Scene2 } from './components/scenes/Scene2';
import { Scene3 } from './components/scenes/Scene3';
import { Scene4 } from './components/scenes/Scene4';
import { Scene5 } from './components/scenes/Scene5';
import { Scene6 } from './components/scenes/Scene6';
import { Scene7 } from './components/scenes/Scene7';
import { FinalScene } from './components/scenes/FinalScene';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);

  // Force scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full bg-midnight min-h-screen text-white font-sans selection:bg-pink-500/30">
      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <LoadingScreen key="loading" onComplete={() => setHasStarted(true)} />
        ) : (
          <div key="experience" className="relative w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth">
            <AuroraBackground />
            <AudioPlayer autoPlay={true} />
            
            {/* Scrollable Scenes container */}
            <div className="relative z-10 w-full flex flex-col">
              <Scene1 />
              <Scene2 />
              <Scene3 />
              <Scene4 />
              <Scene5 />
              <Scene6 />
              <Scene7 />
              <FinalScene />
            </div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
