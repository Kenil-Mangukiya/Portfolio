import { useState } from 'react';
import {
  Megaphone,
  MessageSquareText,
  PanelsTopLeft,
  PhoneCall,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  SiElevenlabs,
  SiMake,
  SiMeta,
  SiN8N,
  SiOpenai,
  SiInstagram,
  SiMessenger,
  SiSlack,
  SiTelegram,
  SiTwilio,
  SiWhatsapp,
  SiZapier,
} from 'react-icons/si';
import type { IconType } from 'react-icons';

interface Tool {
  name: string;
  logo?: IconType;
  extraLogos?: IconType[];
  lucideIcon?: LucideIcon;
  logoSrc?: string;
  logoSizeClass?: string;
  cropToMark?: boolean;
  mutedLogo?: boolean;
  logoClass?: string;
  logoBackgroundClass?: string;
  extraLogoClass?: string;
  heightClass?: string;
  highlight?: boolean;
}

interface BuildCategory {
  title: string;
  benefit: string;
  icon: LucideIcon;
  tools: Tool[];
}

const categories: BuildCategory[] = [
  {
    title: 'Traffic & Ads',
    benefit: 'Qualified leads from Facebook and Instagram',
    icon: Megaphone,
    tools: [
      { name: 'Meta Ads', logo: SiMeta, logoClass: 'text-[#0866FF]' },
      { name: 'Meta Pixel' },
      { name: 'Conversions API' },
    ],
  },
  {
    title: 'CRM & Funnels',
    benefit: 'Capture, organize, and nurture every lead',
    icon: PanelsTopLeft,
    tools: [
      { name: 'GoHighLevel', logoSrc: '/GHL.png', cropToMark: true },
      { name: 'HubSpot', logoSrc: '/hubspot-icon.svg' },
      { name: 'Funnels' },
      { name: 'Pipelines' },
      {
        name: 'Calendars',
        logoSrc: '/Google_Calendar-Logo.svg',
        logoSizeClass: 'h-6',
      },
    ],
  },
  {
    title: 'Automation',
    benefit: 'Workflows that run without you',
    icon: Workflow,
    tools: [
      { name: 'n8n', logo: SiN8N, logoClass: 'text-[#EA4B71]' },
      { name: 'Make', logo: SiMake, logoClass: 'text-[#6E5BFF]' },
      { name: 'Zapier', logo: SiZapier, logoClass: 'text-[#FF4F00]' },
      {
        name: 'Gmail',
        logoSrc: '/google-gmail.svg',
        heightClass: 'min-h-9',
      },
      {
        name: 'Webhooks & APIs',
        logoSrc: '/webhook.svg',
        mutedLogo: true,
        logoBackgroundClass: 'bg-[#22D3EE]',
      },
      {
        name: 'Slack alerts',
        logo: SiSlack,
        logoClass: 'text-[#E01E5A]',
        heightClass: 'min-h-9',
      },
      { name: 'Custom code' },
    ],
  },
  {
    title: 'AI Voice Agents',
    benefit: 'Agents that answer and call in seconds',
    icon: PhoneCall,
    tools: [
      { name: 'Retell AI', logoSrc: '/retell_ai.svg' },
      { name: 'Vapi', logoSrc: '/vapi.svg' },
      { name: 'Twilio', logo: SiTwilio, logoClass: 'text-[#F22F46]' },
      { name: 'ElevenLabs', logo: SiElevenlabs, logoClass: 'text-[#F1F5F9]' },
      { name: 'Custom-built platform', highlight: true },
    ],
  },
  {
    title: 'AI Chat & Messaging',
    benefit: 'Instant replies on the channels customers use',
    icon: MessageSquareText,
    tools: [
      {
        name: 'WhatsApp Business API',
        logo: SiWhatsapp,
        logoClass: 'text-[#25D366]',
        heightClass: 'min-h-9',
      },
      {
        name: 'Instagram & Messenger DMs',
        logo: SiInstagram,
        extraLogos: [SiMessenger],
        logoClass: 'text-[#E4405F]',
        extraLogoClass: 'text-[#0084FF]',
        heightClass: 'min-h-9',
      },
      {
        name: 'Telegram',
        logo: SiTelegram,
        logoClass: 'text-[#26A5E4]',
        heightClass: 'min-h-9',
      },
      {
        name: 'SMS',
        lucideIcon: MessageSquareText,
        logoClass: 'text-[#FACC15]',
        heightClass: 'min-h-9',
      },
      {
        name: 'OpenAI',
        logo: SiOpenai,
        logoClass: 'text-[#F1F5F9]',
        heightClass: 'min-h-9',
      },
      {
        name: 'Claude',
        logoSrc: '/claude.svg',
        heightClass: 'min-h-9',
      },
    ],
  },
];

const ToolPill = ({ tool }: { tool: Tool }) => {
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  const Logo = tool.logo;
  const LucideLogo = tool.lucideIcon;

  return (
    <span
      className={`group inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] text-[#CBD5E1] transition-colors duration-200 ${tool.heightClass ?? ''} ${
        tool.highlight
          ? 'border-[rgba(34,211,238,0.5)] bg-white/[0.04] text-[#22D3EE]'
          : 'border-[#1F2937] bg-white/[0.04]'
      }`}
    >
      {Logo && (
        <Logo
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 ${tool.logoClass ?? 'text-[#94A3B8]'}`}
        />
      )}
      {tool.extraLogos?.map((ExtraLogo, index) => (
        <ExtraLogo
          key={index}
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 ${tool.extraLogoClass ?? tool.logoClass ?? 'text-[#94A3B8]'}`}
        />
      ))}
      {LucideLogo && (
        <LucideLogo
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 ${tool.logoClass ?? 'text-[#94A3B8]'}`}
        />
      )}
      {tool.logoSrc && tool.mutedLogo && (
        <span
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 ${tool.logoBackgroundClass ?? 'bg-[#94A3B8]'} transition-colors duration-200 ${tool.logoClass ?? ''}`}
          style={{
            maskImage: `url("${tool.logoSrc}")`,
            WebkitMaskImage: `url("${tool.logoSrc}")`,
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
          }}
        />
      )}
      {tool.logoSrc && !tool.mutedLogo && !logoUnavailable && (
        <img
          src={tool.logoSrc}
          alt=""
          aria-hidden="true"
          className={`${tool.logoSizeClass ?? 'h-5'} shrink-0 ${
            tool.cropToMark ? 'w-5 object-cover object-left' : 'w-auto object-contain'
          }`}
          onError={() => setLogoUnavailable(true)}
        />
      )}
      {tool.name}
    </span>
  );
};

const TechStack = () => {
  return (
    <section
      id="stack"
      className="border-y border-[#1F2937] bg-[#0D1220] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#F1F5F9] md:text-5xl">
            The full stack behind your growth
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#94A3B8]">
            Every tool needed to bring in, capture, and follow up with leads, under one roof.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-6">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;
            const desktopPosition =
              index === 3 ? 'xl:col-start-2' : index === 4 ? 'xl:col-start-4' : '';

            return (
              <article
                key={category.title}
                className={`h-full rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-colors duration-200 hover:border-[rgba(34,211,238,0.4)] md:col-span-1 xl:col-span-2 ${desktopPosition}`}
              >
                <CategoryIcon
                  aria-hidden="true"
                  className="h-6 w-6 text-[#22D3EE]"
                />
                <h3 className="mt-4 text-lg font-semibold text-[#F1F5F9]">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">{category.benefit}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.tools.map((tool) => (
                    <ToolPill key={tool.name} tool={tool} />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
