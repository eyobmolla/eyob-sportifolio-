import { Award, GraduationCap, Rocket, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { EXPERIENCE_TIMELINE } from '../data/portfolioExtrasData.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const TYPE_META = {
  Education: { icon: GraduationCap, badge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200' },
  Milestone: { icon: Rocket, badge: 'border-violet-400/35 bg-violet-500/15 text-violet-200' },
  Hackathon: { icon: Trophy, badge: 'border-amber-400/35 bg-amber-500/15 text-amber-200' },
  Certification: { icon: Award, badge: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200' },
  Internship: { icon: Rocket, badge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200' },
  'Full-Time': { icon: Rocket, badge: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200' },
};

export default function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const { portfolio } = usePortfolio();
  const items = (portfolio.experiences || EXPERIENCE_TIMELINE).map((item) => ({
    id: item._id || item.id,
    type: item.employmentType || item.type || 'Milestone',
    period: item.period || `${item.startDate} – ${item.current ? 'Present' : item.endDate || 'Present'}`,
    title: item.title,
    organization: item.organization,
    summary: item.description || item.summary || '',
    highlights: item.responsibilities || item.highlights || [],
  }));

  return (
    <section
      id="experience"
      aria-label="Experience and Education timeline"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow="03.5 // JOURNEY & EDUCATION"
          title="EXPERIENCE & MILESTONES"
          subtitle="4th-year Software Engineering foundation paired with hands-on MERN builds, hackathons, and certifications."
          className="mb-12 lg:mb-14"
        />

        <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/50 before:via-violet-500/40 before:to-transparent md:before:left-1/2">
          {items.map((item, idx) => {
            const meta = TYPE_META[item.type] || TYPE_META.Milestone;
            const Icon = meta.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`relative flex flex-col md:flex-row ${
                  isEven ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/45 bg-[#070812] text-cyan-300 md:left-1/2"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div
                  className={`ml-12 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6 md:ml-0 md:w-[calc(50%-2rem)]`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${meta.badge}`}>
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{item.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-cyan-300">{item.organization}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{item.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
