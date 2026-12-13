'use client';

import { createContext, useContext, useState } from 'react';
import type { SolutionKey } from '@/types/content';

interface SolutionSelectionContextValue {
  selectedSolution: SolutionKey;
  selectAndScrollToContact: (solution: SolutionKey) => void;
  setSelectedSolution: (solution: SolutionKey) => void;
}

const SolutionSelectionContext =
  createContext<SolutionSelectionContextValue | null>(null);

export function SolutionSelectionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedSolution, setSelectedSolution] =
    useState<SolutionKey>('custom');

  function selectAndScrollToContact(solution: SolutionKey) {
    setSelectedSolution(solution);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <SolutionSelectionContext.Provider
      value={{
        selectedSolution,
        selectAndScrollToContact,
        setSelectedSolution,
      }}
    >
      {children}
    </SolutionSelectionContext.Provider>
  );
}

export function useSolutionSelection() {
  const context = useContext(SolutionSelectionContext);
  if (!context) {
    throw new Error(
      'useSolutionSelection must be used within SolutionSelectionProvider'
    );
  }
  return context;
}
