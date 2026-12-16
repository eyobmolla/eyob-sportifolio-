import ContactForm from '../components/contact/ContactForm.jsx';
import ContactInfoCard from '../components/contact/ContactInfoCard.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { SECTION_IDS } from '../utils/scrollToSection.js';

export default function ContactSection({ contact }) {
  return (
    <section
      id={SECTION_IDS.CONTACT}
      aria-label="Contact section"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb-slow absolute -right-24 top-16 h-[22rem] w-[22rem] rounded-full bg-violet-600/12 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="animate-orb-slow-reverse absolute -left-24 bottom-12 h-[22rem] w-[22rem] rounded-full bg-cyan-500/10 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow={contact?.eyebrow || '05 // GET IN TOUCH'}
          title={contact?.heading || 'CONTACT ME'}
          subtitle={
            contact?.subtitle ||
            'Have a project idea, internship opportunity, or collaboration in mind? Send a message.'
          }
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ContactInfoCard contact={contact} />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
