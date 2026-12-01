import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';

const NAV_LINKS = [
  { to: '/how-to-play', label: 'How to Play' },
  { to: '/explore', label: 'Explore' },
  { to: '/universe', label: 'My Universe' },
  { to: '/settings', label: 'Settings' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const activeGame = useGameStore((s) => s.activeGame);

  const hasActiveSession =
    activeGame &&
    activeGame.phase !== 'COMPLETED' &&
    activeGame.phase !== 'PARTIAL_COMPLETION' &&
    activeGame.phase !== 'ABANDONED' &&
    activeGame.phase !== 'SETUP';

  const resumeRoute = hasActiveSession ? getRouteForPhase(activeGame.phase) : '/play';
  const isGameplayScreen = location.pathname.startsWith('/game/');

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(155,124,255,0.2)] bg-[#080B18]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg transition-opacity hover:opacity-90"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative px-1 py-1.5 font-heading text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#F4F5FF]'
                    : 'text-[#A3AEC9] hover:text-[#F4F5FF]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#9B7CFF] to-[#42E8F5]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {!isGameplayScreen && (
            <Link
              to={hasActiveSession ? resumeRoute : '/play'}
              className="btn-primary !px-5 !py-2.5 !text-sm"
            >
              <Sparkles size={15} />
              {hasActiveSession ? 'Resume Session' : 'Start Playing'}
            </Link>
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(155,124,255,0.3)] bg-[#131A2E]/90 text-[#F4F5FF] transition-colors hover:border-[#42E8F5] md:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[rgba(155,124,255,0.2)] bg-[#131A2E]/95 px-5 py-5 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 font-heading text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-[rgba(66,232,245,0.35)] bg-[rgba(66,232,245,0.08)] text-[#F4F5FF]'
                      : 'text-[#A3AEC9] hover:bg-[rgba(155,124,255,0.1)] hover:text-[#F4F5FF]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={hasActiveSession ? resumeRoute : '/play'}
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              <Sparkles size={15} />
              {hasActiveSession ? 'Resume Session' : 'Start Playing'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
