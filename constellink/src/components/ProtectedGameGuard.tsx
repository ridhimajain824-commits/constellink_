import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';

interface ProtectedGameGuardProps {
  allowedRoutes: string[];
  children: ReactNode;
}

export function ProtectedGameGuard({ allowedRoutes, children }: ProtectedGameGuardProps) {
  const activeGame = useGameStore((s) => s.activeGame);
  const location = useLocation();

  if (!activeGame || activeGame.phase === 'SETUP' || activeGame.phase === 'ABANDONED') {
    return <Navigate to="/play" replace />;
  }

  const expectedRoute = getRouteForPhase(activeGame.phase);
  if (!allowedRoutes.includes(expectedRoute) && location.pathname !== expectedRoute) {
    return <Navigate to={expectedRoute} replace />;
  }

  return <>{children}</>;
}
