import { useEffect, useRef, useState } from 'react';
import { GripHorizontal, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { motion, useDragControls } from 'motion/react';
import { useTheme } from '../../context/ThemeContext.jsx';
import { BLOG_POSTS, EXPERIENCE_TIMELINE, RESUME_SUMMARY } from '../../data/portfolioExtrasData.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { SECTION_IDS, scrollToSection } from '../../utils/scrollToSection.js';

const QUICK_COMMANDS = ['help', 'neofetch', 'whoami', 'experience', 'resume', 'theme', 'clear'];

const ALL_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'resume',
  'github',
  'blog',
  'theme',
  'neofetch',
  'sudo hire-me',
  'contact',
  'socials',
  'goto',
  'status',
  'date',
  'clear',
];

const INITIAL_HISTORY = [
  {
    id: 'boot-1',
    type: 'system',
    lines: [
      'EYOB_OS v2.4 // Interactive Developer Terminal initialized.',
      'Type "help" to view available commands or drag the title bar to reposition.',
    ],
  },
];

export default function InteractiveTerminal({ hero, about, skills, projects, contact }) {
  const { theme, setTheme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const dragControls = useDragControls();
  const containerRef = useRef(null);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  const [input, setInput] = useState('');
  const [entries, setEntries] = useState(INITIAL_HISTORY);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [dragKey, setDragKey] = useState(0);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const appendEntry = (command, lines, type = 'output') => {
    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        command,
        type,
        lines,
      },
    ]);
  };

  const executeCommand = (rawCommand) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1]?.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    switch (cmd) {
      case 'clear':
        setEntries([]);
        return;

      case 'help':
        appendEntry(trimmed, [
          'Available safe commands (press Tab to autocomplete, Up/Down for history):',
          '  help              Show this command list',
          '  neofetch          Display system & developer spec sheet',
          '  whoami            Display developer profile summary',
          '  about             Show bio and career focus',
          '  skills            List technical stack categories',
          '  projects          List featured portfolio projects',
          '  experience        Show engineering milestones & hackathons',
          '  education         Show 4th-year Software Engineering status',
          '  resume            Display resume summary & scroll to CV',
          '  github            Show GitHub profile & recent activity',
          '  blog              List latest Learning Journal notes',
          '  theme [dark|light] Toggle or switch dark/light mode',
          '  contact           Show contact email and availability',
          '  socials           Display social & developer links',
          '  goto <section>    Scroll to: hero, about, experience, skills, projects, resume, contact',
          '  status            Show current availability & workspace status',
          '  date              Print current local timestamp',
          '  sudo hire-me      Unlock recruiter easter egg',
          '  clear             Clear terminal output',
        ]);
        return;

      case 'whoami':
        appendEntry(trimmed, [
          `${hero?.name || 'Eyob Molla'} — ${hero?.title || 'Full-Stack Developer'}`,
          `Location: ${hero?.location || 'Ethiopia'}`,
          `Status: ${hero?.availability || 'Open to internship and development opportunities.'}`,
        ]);
        return;

      case 'about':
        appendEntry(trimmed, [
          about?.introduction || 'Full-Stack Developer building modern web applications.',
          about?.careerGoal ? `Goal: ${about.careerGoal}` : '',
        ].filter(Boolean));
        return;

      case 'skills': {
        const categories = skills?.categories || [];
        const lines = categories.map(
          (cat) => `• ${cat.title}: ${(cat.skills || []).map((s) => s.name).join(', ')}`
        );
        appendEntry(trimmed, lines.length > 0 ? lines : ['No skill categories loaded.']);
        return;
      }

      case 'projects': {
        const list = projects?.projects || [];
        const lines = list.map(
          (proj, idx) => `${idx + 1}. ${proj.name} [${proj.status}] — ${proj.description}`
        );
        appendEntry(trimmed, lines.length > 0 ? lines : ['No projects loaded.']);
        return;
      }

      case 'contact':
        appendEntry(trimmed, [
          `Email: ${contact?.email || 'Not configured'}`,
          `Location: ${contact?.location || hero?.location || 'Ethiopia'}`,
          `Availability: ${contact?.availability || hero?.availability || 'Open to opportunities'}`,
        ]);
        return;

      case 'socials': {
        const links = contact?.socialLinks || [];
        const lines = links.map((s) => `• ${s.label}: ${s.handle || s.url}`);
        appendEntry(trimmed, lines.length > 0 ? lines : ['No social links configured.']);
        return;
      }

      case 'status':
        appendEntry(trimmed, [
          'System: ONLINE',
          `Availability: ${hero?.availability || 'Available'}`,
          'Stack: React + Vite + Express + MongoDB',
        ]);
        return;

      case 'date':
        appendEntry(trimmed, [new Date().toString()]);
        return;

      case 'experience': {
        const lines = EXPERIENCE_TIMELINE.map(
          (item) => `• [${item.period}] ${item.title} — ${item.organization}`
        );
        appendEntry(trimmed, lines);
        return;
      }

      case 'education':
        appendEntry(trimmed, [
          `Degree: ${RESUME_SUMMARY.education}`,
          'Focus: Full-Stack Web Engineering, Algorithms, Databases, System Design',
          'Location: Ethiopia',
        ]);
        return;

      case 'resume':
        appendEntry(trimmed, [
          `${RESUME_SUMMARY.fullName} — ${RESUME_SUMMARY.headline}`,
          `Core Stack: ${RESUME_SUMMARY.coreSkills.join(', ')}`,
          'Scrolling to About section (use Download CV button)...',
        ]);
        scrollToSection(SECTION_IDS.ABOUT, prefersReducedMotion);
        return;

      case 'github': {
        const gh = (contact?.socialLinks || []).find((s) => s.id === 'github');
        appendEntry(trimmed, [
          `GitHub: ${gh?.handle || 'github.com/eyob-molla'}`,
          `URL: ${gh?.url || 'https://github.com/eyob-molla'}`,
          'Jumping to GitHub Activity section...',
        ]);
        scrollToSection('github', prefersReducedMotion);
        return;
      }

      case 'blog':
        appendEntry(
          trimmed,
          BLOG_POSTS.map((p) => `• [${p.date}] (${p.tag}) ${p.title}`)
        );
        return;

      case 'theme': {
        if (arg === 'dark' || arg === 'light') {
          setTheme(arg);
          appendEntry(trimmed, [`Theme switched to ${arg} mode.`]);
        } else {
          const next = theme === 'dark' ? 'light' : 'dark';
          toggleTheme();
          appendEntry(trimmed, [`Theme toggled to ${next} mode.`]);
        }
        return;
      }

      case 'neofetch':
        appendEntry(trimmed, [
          '       /\\         eyob@portfolio',
          '      /  \\        ------------------',
          `     / /\\ \\       OS: EYOB_OS v2.4 (MERN Edition)`,
          `    / ____ \\      Host: ${hero?.location || 'Ethiopia'}`,
          `   /_/    \\_\\     Role: ${hero?.title || 'Full-Stack Developer'}`,
          `                  Stack: React • Vite • Node • Express • MongoDB`,
          `                  Theme: ${theme} | 3D: R3F Ready`,
          `                  Status: Open to Software Engineering Internships`,
        ]);
        return;

      case 'sudo':
        if (parts.slice(1).join(' ').toLowerCase() === 'hire-me') {
          appendEntry(trimmed, [
            '[sudo] password for recruiter: ********',
            '✔ Access granted! Initiating internship onboarding protocol...',
            `✔ Candidate: ${hero?.name || 'Eyob Molla'} (4th-Year SWE, MERN + AI Builder)`,
            `✔ Direct Email: ${contact?.email || 'eyob.molla@example.com'}`,
            '✔ Navigating to Contact section so you can say hello!',
          ]);
          scrollToSection(SECTION_IDS.CONTACT, prefersReducedMotion);
          return;
        }
        appendEntry(trimmed, ['Permission denied. Try: sudo hire-me'], 'error');
        return;

      case 'goto': {
        const validSections = Object.values(SECTION_IDS);
        if (!arg || !validSections.includes(arg)) {
          appendEntry(
            trimmed,
            [`Usage: goto <${validSections.join('|')}>`],
            'error'
          );
          return;
        }
        scrollToSection(arg, prefersReducedMotion);
        appendEntry(trimmed, [`Navigating to #${arg}...`]);
        return;
      }

      default:
        appendEntry(
          trimmed,
          [`Command not recognized: "${cmd}". Type "help" for valid commands.`],
          'error'
        );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const query = input.trim().toLowerCase();
      if (!query) return;
      const matches = ALL_COMMANDS.filter((c) => c.startsWith(query));
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        appendEntry(input, [`Suggestions: ${matches.join('   ')}`], 'system');
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-4xl">
      <motion.div
        key={dragKey}
        drag={!prefersReducedMotion}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={containerRef}
        dragElastic={0.08}
        dragMomentum={false}
        className="overflow-hidden rounded-2xl border border-white/15 bg-[#070710]/95 shadow-[0_24px_80px_-20px_rgba(34,211,238,0.22)] backdrop-blur-xl"
      >
        {/* Draggable Header Bar */}
        <div
          onPointerDown={(e) => {
            if (!prefersReducedMotion) {
              dragControls.start(e);
            }
          }}
          className={`flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3 select-none ${
            prefersReducedMotion ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
              <TerminalIcon className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>eyob@portfolio:~</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!prefersReducedMotion && (
              <span className="hidden items-center gap-1 font-mono text-[11px] text-zinc-500 sm:inline-flex">
                <GripHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Drag</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => setDragKey((k) => k + 1)}
              title="Reset terminal position"
              aria-label="Reset terminal position"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-white/[0.015] px-4 py-2.5">
          <span className="mr-1 font-mono text-[11px] text-zinc-500">Quick:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                executeCommand(cmd);
                inputRef.current?.focus();
              }}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Window */}
        <div
          ref={outputRef}
          onClick={() => inputRef.current?.focus()}
          role="log"
          aria-live="polite"
          className="h-72 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:h-80 sm:p-5 sm:text-sm"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-3 last:mb-0">
              {entry.command && (
                <div className="flex items-center gap-2 text-cyan-300">
                  <span className="text-violet-400">$</span>
                  <span>{entry.command}</span>
                </div>
              )}
              <div
                className={`mt-1 space-y-0.5 pl-4 ${
                  entry.type === 'error'
                    ? 'text-rose-300'
                    : entry.type === 'system'
                      ? 'text-cyan-200/85'
                      : 'text-zinc-300'
                }`}
              >
                {entry.lines.map((line, i) => (
                  <p key={i} className="whitespace-pre-wrap break-words">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Command Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#04040a] px-4 py-3 sm:px-5"
        >
          <label htmlFor="terminal-command-input" className="font-mono text-sm text-violet-400">
            $
          </label>
          <input
            ref={inputRef}
            id="terminal-command-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Type a command (e.g. "help")...'
            autoComplete="off"
            spellCheck="false"
            className="w-full bg-transparent font-mono text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
          >
            Run
          </button>
        </form>
      </motion.div>
    </div>
  );
}
