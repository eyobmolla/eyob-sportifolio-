import { Download } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import AboutNarrative from '../components/about/AboutNarrative.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { RESUME_SUMMARY } from '../data/portfolioExtrasData.js';
import { SECTION_IDS } from '../utils/scrollToSection.js';

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() || 'http://localhost:5000/api';

function downloadFallbackCv(email) {
  const cvText = [
    `${RESUME_SUMMARY.fullName.toUpperCase()}`,
    `${RESUME_SUMMARY.headline}`,
    `Location: ${RESUME_SUMMARY.location} | Email: ${email}`,
    '',
    'EDUCATION',
    `- ${RESUME_SUMMARY.education}`,
    '',
    'CORE TECHNICAL STACK',
    `- ${RESUME_SUMMARY.coreSkills.join(', ')}`,
    '',
    'KEY HIGHLIGHTS',
    ...RESUME_SUMMARY.highlights.map((h) => `- ${h}`),
  ].join('\n');

  const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Eyob_Molla_CV.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function AboutSection() {
  const { portfolio } = usePortfolio();
  const aboutData = portfolio.about;
  const resumeUrl = portfolio.resume?.url
    ? `${API_BASE_URL}/portfolio/resume/download`
    : null;
  const email = portfolio.contact?.email || 'eyob.molla@example.com';

  return (
    <section
      id={SECTION_IDS.ABOUT}
      aria-label="About Me section"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Seamless transition divider from Hero section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      {/* Subtle connected ambient lighting & grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb-slow absolute -right-24 top-12 h-[22rem] w-[22rem] rounded-full bg-violet-600/12 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="animate-orb-slow-reverse absolute -left-24 bottom-8 h-[20rem] w-[20rem] rounded-full bg-blue-600/12 blur-[120px] sm:h-[26rem] sm:w-[26rem]" />
        <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <SectionHeader
          eyebrow={aboutData.eyebrow}
          title={aboutData.heading}
          className="mb-10 lg:mb-12"
        />

        <AboutNarrative
          introduction={aboutData.introduction}
          additionalParagraph={aboutData.additionalParagraph}
          careerGoalLabel={aboutData.careerGoalLabel}
          careerGoal={aboutData.careerGoal}
        />

        <div className="mt-8 flex justify-center lg:justify-start">
          {resumeUrl ? (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={portfolio.resume?.fileName || 'Eyob_Molla_CV.pdf'}
              className="inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/45 bg-gradient-to-r from-violet-600/80 to-cyan-500/80 px-6 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)] transition-all hover:from-violet-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => downloadFallbackCv(email)}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-cyan-400/45 bg-gradient-to-r from-violet-600/80 to-cyan-500/80 px-6 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)] transition-all hover:from-violet-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
