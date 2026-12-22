import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';

const grad = (id: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#FCE7F3" /><stop offset=".55" stopColor="#EC4899" /><stop offset="1" stopColor="#831843" />
  </linearGradient>
);

const Sphere = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="g-s" cx=".32" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#F472B6" /><stop offset="1" stopColor="#831843" /></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#g-s)" /></svg>
);
const Cube = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6 90 28 50 50 10 28Z" fill="#FBCFE8" /><path d="M10 28 50 50V94L10 72Z" fill="#EC4899" /><path d="M90 28 50 50V94L90 72Z" fill="#9D174D" /></svg>
);
const Torus = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><defs>{grad('g-t')}</defs><ellipse cx="50" cy="50" rx="33" ry="28" fill="none" stroke="url(#g-t)" strokeWidth="20" transform="rotate(-25 50 50)" /></svg>
);
const Pyramid = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 8 76 58 92Z" fill="#F472B6" /><path d="M50 8 58 92 92 68Z" fill="#9D174D" /></svg>
);

const ACCENTS = [
  { Shape: Sphere, pos: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[80px] sm:w-[140px] md:w-[190px]', delay: 0.1, x: -80 },
  { Shape: Cube, pos: 'bottom-[5%] left-[3%] sm:left-[6%] md:left-[10%] w-[64px] sm:w-[120px] md:w-[160px]', delay: 0.25, x: -80 },
  { Shape: Torus, pos: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[80px] sm:w-[140px] md:w-[190px]', delay: 0.15, x: 80 },
  { Shape: Pyramid, pos: 'bottom-[5%] right-[3%] sm:right-[6%] md:right-[10%] w-[72px] sm:w-[140px] md:w-[180px]', delay: 0.3, x: 80 },
];

export default function About({ onContact }: { onContact: () => void }) {
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center gap-16 overflow-hidden bg-[#FAFAFB] px-5 py-28 sm:gap-20 sm:px-8 md:gap-24 md:px-10">
      {ACCENTS.map(({ Shape, pos, delay, x }, i) => (
        <FadeIn key={i} delay={delay} duration={0.9} x={x} y={0} className={`pointer-events-none absolute ${pos}`}>
          <div className="floaty drop-shadow-[0_18px_24px_rgba(236,72,153,0.25)]" style={{ animationDelay: `${-i * 1.4}s` }}><Shape /></div>
        </FadeIn>
      ))}
      <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn y={40}>
          <h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>About</h2>
        </FadeIn>
        <AnimatedText
          className="max-w-[560px] text-center font-medium leading-relaxed text-[#111115] [font-size:clamp(1rem,2vw,1.35rem)]"
          text="I combine interactive 3D web engineering, scalable AWS cloud DevOps, and autonomous n8n AI agents to build products that sell and operate 24/7. From real-time 3D real estate suites to intelligent finance and GTM automation tools, let's build something unforgettable together!"
        />
      </div>
      <ContactButton onClick={onContact} />
    </section>
  );
}
