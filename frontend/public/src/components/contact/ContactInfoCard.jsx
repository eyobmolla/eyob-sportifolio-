import { Clock, ExternalLink, Globe, Mail, MapPin, Sparkles } from 'lucide-react';
import TechIcon from '../skills/TechIcon.jsx';

export default function ContactInfoCard({ contact }) {
  const email = contact?.email || 'eyob.molla@example.com';
  const location = contact?.location || 'Ethiopia';
  const availability = contact?.availability || 'Open to internship & development opportunities.';
  const responseTime = contact?.responseTime || 'Usually responds within 24–48 hours';
  const socialLinks = (contact?.socialLinks || []).filter((social) => {
    const isDuplicateEmail =
      social.id === 'email' ||
      social.label?.toLowerCase() === 'email' ||
      social.url?.toLowerCase().startsWith('mailto:');
    return !isDuplicateEmail;
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
        <p className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
          Direct Channels
        </p>

        <div className="mt-5 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-zinc-400 uppercase">Email</p>
              <a
                href={`mailto:${email}`}
                className="break-all text-sm font-medium text-zinc-100 transition-colors hover:text-cyan-300"
              >
                {email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] text-zinc-400 uppercase">Location</p>
              <p className="text-sm font-medium text-zinc-100">{location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] text-zinc-400 uppercase">Availability</p>
              <p className="text-sm text-zinc-200">{availability}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] text-zinc-400 uppercase">Response Time</p>
              <p className="text-sm text-zinc-300">{responseTime}</p>
            </div>
          </div>
        </div>
      </div>

      {socialLinks.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
          <p className="font-mono text-xs tracking-[0.2em] text-violet-300 uppercase">
            Social & Developer Links
          </p>
          <div className="mt-4 flex flex-col gap-2.5">
            {socialLinks.map((social) => {
              const isExternal = /^https?:\/\//i.test(social.url || '');
              return (
                <a
                  key={social.id || social.label}
                  href={social.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-cyan-400/45 hover:bg-cyan-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
                >
                  <div className="flex items-center gap-3">
                    {social.id === 'github' ? (
                      <TechIcon iconKey="github" className="h-4 w-4 text-zinc-300" />
                    ) : social.id === 'linkedin' || social.label?.toLowerCase() === 'linkedin' ? (
                      <TechIcon iconKey="linkedin" className="h-4 w-4 text-cyan-300" />
                    ) : (
                      <Globe className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-zinc-100">{social.label}</p>
                      {social.handle && (
                        <p className="font-mono text-xs text-zinc-400">{social.handle}</p>
                      )}
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
