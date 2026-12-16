import { useEffect } from 'react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import InteractiveTerminal from './InteractiveTerminal.jsx';

export default function TerminalWidget({
  isOpen,
  onToggle,
  onClose,
  hero,
  about,
  skills,
  projects,
  contact,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Floating Terminal Toggle Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close interactive terminal' : 'Open interactive terminal'}
        title={isOpen ? 'Close Terminal' : 'Open Interactive Terminal'}
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border border-cyan-400/45 bg-[#070812]/90 text-cyan-300 shadow-[0_8px_30px_rgba(34,211,238,0.25)] backdrop-blur-xl transition-transform hover:scale-105 hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <TerminalIcon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Small Toggleable Terminal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Developer Terminal"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-20 right-4 left-4 z-50 mx-auto max-w-2xl sm:left-auto sm:right-5 sm:w-[600px]"
          >
            <div data-preserve-dark="true" className="relative rounded-2xl shadow-2xl">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal window"
                className="absolute -top-3 -right-3 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b0d1b] text-zinc-300 shadow-lg hover:border-cyan-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <InteractiveTerminal
                hero={hero}
                about={about}
                skills={skills}
                projects={projects}
                contact={contact}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
