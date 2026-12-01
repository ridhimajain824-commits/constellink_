import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { ProtectedGameGuard } from '@/components/ProtectedGameGuard';
import { StarfieldCanvas } from '@/components/StarfieldCanvas';
import { saveSessionLastRoute } from '@/engine/storage';
import { AnswerPage } from '@/pages/AnswerPage';
import { ExplorePage } from '@/pages/ExplorePage';
import { GuessPage } from '@/pages/GuessPage';
import { HandoffPage } from '@/pages/HandoffPage';
import { HowToPlayPage } from '@/pages/HowToPlayPage';
import { LandingPage } from '@/pages/LandingPage';
import { ResultsPage } from '@/pages/ResultsPage';
import { RevealPage } from '@/pages/RevealPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { SetupPage } from '@/pages/SetupPage';
import { UniversePage } from '@/pages/UniversePage';
import { useGameStore } from '@/store/useGameStore';

function ScrollAndSessionTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    saveSessionLastRoute(pathname);
  }, [pathname]);
  return null;
}

export function App() {
  const settings = useGameStore((s) => s.settings);

  return (
    <BrowserRouter>
      <div
        className={`relative min-h-screen bg-[#080B18] text-[#F4F5FF] ${
          settings.reducedMotion ? 'reduced-motion' : ''
        }`}
      >
        <div aria-hidden="true" className="nebula-backdrop" />
        <StarfieldCanvas reducedMotion={settings.reducedMotion} />
        <ScrollAndSessionTracker />
        <Navbar />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/play" element={<SetupPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/how-to-play" element={<HowToPlayPage />} />
          <Route path="/universe" element={<UniversePage />} />
          <Route path="/settings" element={<SettingsPage />} />

          <Route
            path="/game/handoff"
            element={
              <ProtectedGameGuard allowedRoutes={['/game/handoff']}>
                <HandoffPage />
              </ProtectedGameGuard>
            }
          />
          <Route
            path="/game/answer"
            element={
              <ProtectedGameGuard allowedRoutes={['/game/answer']}>
                <AnswerPage />
              </ProtectedGameGuard>
            }
          />
          <Route
            path="/game/guess"
            element={
              <ProtectedGameGuard allowedRoutes={['/game/guess']}>
                <GuessPage />
              </ProtectedGameGuard>
            }
          />
          <Route
            path="/game/reveal"
            element={
              <ProtectedGameGuard allowedRoutes={['/game/reveal']}>
                <RevealPage />
              </ProtectedGameGuard>
            }
          />
          <Route path="/results" element={<ResultsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
