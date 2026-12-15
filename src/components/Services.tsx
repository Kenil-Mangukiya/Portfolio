import {
  ArrowDown,
  ArrowRight,
  Check,
  Code2,
  Filter,
  Megaphone,
  PhoneCall,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Service {
  title: string;
  outcome: string;
  icon: LucideIcon;
  bullets: string[];
  footer?: string;
}

const flowSteps = ['Meta Ads', 'Funnel', 'CRM', 'Automated Follow-up', 'Customer'];

const services: Service[] = [
  {
    title: 'Meta Ads & Lead Generation',
    outcome: 'Get in front of the right people and fill your pipeline with qualified leads.',
    icon: Megaphone,
    bullets: [
      'Campaign setup and creative testing on Facebook and Instagram',
      'Accurate tracking with Meta Pixel and Conversions API',
      'Lead forms and landing pages that match the ad',
    ],
    footer: 'Tracked end to end, so every lead is measured',
  },
  {
    title: 'Funnels & CRM Setup',
    outcome: 'Capture every lead and always know where each one stands.',
    icon: Filter,
    bullets: [
      'High-converting funnels and landing pages',
      'Pipelines, calendars, and online booking',
      'Every contact, message, and deal in one place',
    ],
    footer: 'Works with GoHighLevel, HubSpot & more',
  },
  {
    title: 'Workflow Automations',
    outcome: 'Replace manual follow-up with systems that run themselves.',
    icon: Workflow,
    bullets: [
      'Instant lead routing and alerts',
      'Email and SMS follow-up sequences',
      'Your CRM, sheets, and tools connected',
    ],
    footer: 'Built in n8n, Make, Zapier, or custom code',
  },
  {
    title: 'AI Voice Agents & Chatbots',
    outcome: 'Respond to every lead in seconds, by phone and chat, around the clock.',
    icon: PhoneCall,
    bullets: [
      'Inbound and outbound AI voice agents',
      'WhatsApp, Instagram, and website chatbots',
      'Trained on your business, your offers, and your tone',
    ],
    footer: 'Built with Retell AI, Vapi, or a custom platform',
  },
];

const FlowStrip = () => (
  <>
    <div className="hidden flex-wrap items-center justify-center gap-3 sm:flex">
      {flowSteps.map((step, index) => (
        <div key={step} className="flex items-center gap-3">
          <span
            className={`rounded-full border px-4 py-2 text-sm ${
              index === flowSteps.length - 1
                ? 'border-[rgba(34,211,238,0.5)] bg-white/[0.04] text-[#22D3EE]'
                : 'border-[#1F2937] bg-white/[0.04] text-[#CBD5E1]'
            }`}
          >
            {step}
          </span>
          {index < flowSteps.length - 1 && (
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#22D3EE]/60"
            />
          )}
        </div>
      ))}
    </div>

    <div className="flex flex-col items-center gap-2 sm:hidden">
      {flowSteps.map((step, index) => (
        <div key={step} className="flex flex-col items-center gap-2">
          <span
            className={`rounded-full border px-4 py-2 text-sm ${
              index === flowSteps.length - 1
                ? 'border-[rgba(34,211,238,0.5)] bg-white/[0.04] text-[#22D3EE]'
                : 'border-[#1F2937] bg-white/[0.04] text-[#CBD5E1]'
            }`}
          >
            {step}
          </span>
          {index < flowSteps.length - 1 && (
            <ArrowDown
              aria-hidden="true"
              className="h-4 w-4 text-[#22D3EE]/60"
            />
          )}
        </div>
      ))}
    </div>
  </>
);

const Services = () => (
  <section
    id="services"
    className="scroll-mt-20 bg-[#0A0E1A] py-16 sm:scroll-mt-24 lg:py-24"
  >
    <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
      <header className="text-center">
        <h2 className="text-balance text-4xl font-bold text-[#F1F5F9] md:text-5xl">
          Everything you need to turn attention into customers
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[#94A3B8]">
          One team to bring in the leads, capture them, and follow up before they go cold.
        </p>
      </header>

      <div className="my-10">
        <FlowStrip />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className="flex h-full flex-col rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-[border-color,box-shadow] duration-200 hover:border-[rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.08)] sm:p-8"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(34,211,238,0.1)]">
                <Icon aria-hidden="true" className="h-6 w-6 text-[#22D3EE]" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[#F1F5F9]">
                {service.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#94A3B8]">
                {service.outcome}
              </p>
              <ul className="mt-5 mb-4 space-y-2">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              {service.footer && (
                <p className="mt-auto border-t border-[#1F2937] pt-4 text-[13px] text-[#64748B]">
                  {service.footer}
                </p>
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-[rgba(34,211,238,0.25)] bg-[rgba(34,211,238,0.05)] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <Code2 aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-[#22D3EE]" />
          <div>
            <h3 className="text-base font-semibold text-[#F1F5F9]">
              Need something off-the-shelf tools can't do?
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Custom APIs, integrations, and agent platforms built to fit your business.
            </p>
          </div>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(34,211,238,0.5)] bg-transparent px-5 py-2.5 text-sm font-medium text-[#22D3EE] transition-colors duration-200 hover:bg-[rgba(34,211,238,0.1)]"
        >
          Discuss a custom build
          <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>

      <div className="mt-10 flex flex-col items-center pb-16 text-center">
        <p className="max-w-xl text-lg font-medium text-[#F1F5F9]">
          Most clients start with the full system. Pick one piece or all four.
        </p>
        <p className="mt-2 max-w-xl text-base text-[#94A3B8]">
          Not sure what you need? Book a free call and we'll map it out together.
        </p>
        <a
          href="#contact"
          className="mt-6 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#22D3EE] px-7 py-3 text-base font-semibold text-[#04111A] shadow-[0_8px_30px_rgba(34,211,238,0.25)] transition-colors hover:bg-[#06B6D4]"
        >
          Book a Free Strategy Call
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
    </div>
  </section>
);

export default Services;
