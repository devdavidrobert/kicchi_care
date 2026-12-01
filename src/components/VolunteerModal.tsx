import { useEffect } from 'react';
import { X, HeartHandshake } from 'lucide-react';
import { useVolunteerModal } from '../context/VolunteerModalContext';
import { VolunteerForm } from './VolunteerForm';

export function VolunteerModal() {
  const { isOpen, closeVolunteerModal } = useVolunteerModal();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeVolunteerModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeVolunteerModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink-900/60 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="volunteer-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeVolunteerModal();
        }
      }}
    >
      <div className="relative w-full max-w-2xl my-auto bg-white rounded-2xl border border-brand-900/15 shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-cream border-b border-brand-900/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="volunteer-modal-title" className="text-xl font-semibold text-ink-900">
                Apply to Volunteer
              </h2>
              <p className="text-xs sm:text-sm text-ink-700 mt-0.5">
                Offer vetted mentoring, teaching, counselling, or administrative support across Kisii County.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeVolunteerModal}
            aria-label="Close volunteer application popup"
            className="p-2 rounded-full text-ink-700 hover:text-ink-900 hover:bg-brand-900/10 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <VolunteerForm />
        </div>
      </div>
    </div>
  );
}
