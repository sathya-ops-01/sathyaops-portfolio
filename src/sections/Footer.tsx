import { useState } from 'react';
import { ArrowUp, Check, Copy, ExternalLink, Github, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import { EMAIL, GITHUB_URL, HANDLE, HANDLE_URL, LINKEDIN_URL, LIVE_DEMO_URL, PHONE, TOPICS, WHATSAPP_URL, type Topic } from '../data';

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    return true;
  } catch {
    const input = document.createElement('textarea');
    input.value = EMAIL;
    input.setAttribute('readonly', '');
    input.style.position = 'absolute';
    input.style.left = '-9999px';
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand('copy');
    input.remove();
    return copied;
  }
}

function EmailCopyButton() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleCopy = async () => {
    const success = await copyEmail();
    setCopied(success);
    setFailed(!success);
    window.setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy email address"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:border-[#EC4899] hover:text-[#EC4899]"
    >
      {copied ? <Check size={17} /> : <Copy size={17} />}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied' : failed ? 'Could not copy email' : ''}
      </span>
    </button>
  );
}

const contactCards = [
  { label: 'WhatsApp', value: PHONE, href: WHATSAPP_URL, Icon: MessageCircle },
  { label: 'GitHub', value: 'sathya-ops-01', href: GITHUB_URL, Icon: Github },
  { label: 'LinkedIn', value: 'Connect professionally', href: LINKEDIN_URL, Icon: Linkedin },
  { label: 'Instagram', value: HANDLE, href: HANDLE_URL, Icon: Instagram },
];

function ExternalAnchor({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Footer({ onContact, onTopic }: { onContact: () => void; onTopic: (topic: Topic) => void }) {
  return (
    <footer className="relative z-20 -mt-12 min-h-screen rounded-t-[40px] bg-[#111115] px-5 pb-6 pt-20 text-[#FAFAFB] sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pt-28">
      <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl flex-col">
        <div className="flex-1">
          <FadeIn y={35}>
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
              <div>
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#EC4899]">Have a project in mind?</p>
                <h2 className="max-w-5xl font-black uppercase leading-[0.88] tracking-tight" style={{ fontSize: 'clamp(2.8rem, 11vw, 9rem)' }}>
                  Let&apos;s Build Together
                </h2>
                <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-white/65 sm:text-lg">
                  3D web experiences, cloud infrastructure and autonomous AI systems.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 md:pb-1">
                <ContactButton onClick={onContact} />
                <ExternalAnchor
                  href={WHATSAPP_URL}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#EC4899]/50 px-6 py-3 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:border-[#EC4899] hover:bg-[#EC4899] sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <MessageCircle size={17} /> WhatsApp Us
                </ExternalAnchor>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 lg:col-span-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EC4899]/15 text-[#EC4899]"><Mail size={18} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-widest text-white/45">Email</p>
                  <a className="break-all text-sm transition-colors hover:text-[#EC4899] sm:text-base" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
                <EmailCopyButton />
              </div>
              {contactCards.map(({ label, value, href, Icon }) => (
                <ExternalAnchor
                  key={label}
                  href={href}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#EC4899]/60 hover:bg-white/[0.07]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EC4899]/15 text-[#EC4899]"><Icon size={18} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs uppercase tracking-widest text-white/45">{label}</span>
                    <span className="block truncate text-sm transition-colors group-hover:text-[#EC4899]">{value}</span>
                  </span>
                  <ExternalLink size={14} className="shrink-0 text-white/35" />
                </ExternalAnchor>
              ))}
            </div>
          </FadeIn>

          <div className="my-12 border-t border-white/10 sm:my-16" />

          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1fr_1fr_2fr]">
            <FadeIn delay={0.15}>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#EC4899]">Pages</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li><a className="transition-colors hover:text-white" href="#about">About</a></li>
                <li><a className="transition-colors hover:text-white" href="#skills">Skills</a></li>
                <li><a className="transition-colors hover:text-white" href="#projects">Projects</a></li>
                <li><button type="button" className="transition-colors hover:text-white" onClick={onContact}>Contact</button></li>
              </ul>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#EC4899]">Products</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li><ExternalAnchor href={LIVE_DEMO_URL} className="transition-colors hover:text-white">TwinSnap3D <ExternalLink className="ml-1 inline" size={12} /></ExternalAnchor></li>
                <li><button type="button" className="transition-colors hover:text-white" onClick={() => onTopic(TOPICS[1])}>Kural Ledger</button></li>
                <li><button type="button" className="transition-colors hover:text-white" onClick={() => onTopic(TOPICS[2])}>NexusGTM</button></li>
              </ul>
            </FadeIn>
            <FadeIn delay={0.25} className="flex flex-col justify-end md:items-end">
              <p className="max-w-md text-sm font-light leading-relaxed text-white/50 md:text-right">
                Thoughtful digital experiences built to make ambitious ideas real.
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.13em] text-white/55 sm:text-xs">
            © 2026 SATHYAOPS • 3D WEB, CLOUD &amp; AI SYSTEMS
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-white/65 transition-colors hover:text-[#EC4899]"
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
