import React, { createContext, useContext, useState } from 'react';

interface VolunteerModalContextValue {
  isOpen: boolean;
  openVolunteerModal: () => void;
  closeVolunteerModal: () => void;
}

const VolunteerModalContext = createContext<VolunteerModalContextValue | undefined>(undefined);

export function VolunteerModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <VolunteerModalContext.Provider
      value={{
        isOpen,
        openVolunteerModal: () => setIsOpen(true),
        closeVolunteerModal: () => setIsOpen(false),
      }}
    >
      {children}
    </VolunteerModalContext.Provider>
  );
}

export function useVolunteerModal() {
  const ctx = useContext(VolunteerModalContext);
  if (!ctx) {
    throw new Error('useVolunteerModal must be used within VolunteerModalProvider');
  }
  return ctx;
}
