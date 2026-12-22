import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import LivingPortrait from '../components/LivingPortrait';

export default function Hero({ onContact }: { onContact: () => void }) {
  const link = 'transition-colors duration-200 hover:text-[#EC4899]';
  return (
    <section className="relative flex h-screen min-h-[560px] flex-col bg-[#FAFAFB]" style={{ overflowX: 'clip' }}>
      <FadeIn y={-20} className="relative z-30">
        <nav aria-label="Main" className="mx-6 mt-5 flex items-center justify-between rounded-full border border-[#EC4899]/20 bg-white/70 px-5 py-3.5 text-xs font-medium uppercase tracking-wider shadow-[0_8px_32px_rgba(236,72,153,0.08)] backdrop-blur-xl sm:px-8 sm:text-sm md:mx-10 md:text-lg">
          <a className={link} href="#about">About</a>
          <a className={link} href="#skills">Skills</a>
          <a className={link} href="#projects">Projects</a>
          <button type="button" className={`${link} uppercase tracking-wider`} onClick={onContact}>Contact</button>
        </nav>
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[13vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[14vw] md:text-[15vw] lg:text-[16.5vw]">
            SATHYA OPS
          </h1>
        </FadeIn>
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[min(430px,62vh)] max-w-[108vw] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:translate-y-0 md:w-[min(560px,70vh)] lg:w-[min(640px,76vh)]">
        <FadeIn delay={0.6}>
          <div aria-hidden="true" className="pointer-events-none absolute -inset-[10%]" style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.20) 0%, transparent 70%)' }} />
          <LivingPortrait />
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[170px] rounded-2xl bg-[#FAFAFB]/80 p-2 font-normal uppercase leading-snug tracking-wide backdrop-blur-md sm:max-w-[220px] sm:bg-transparent sm:p-0 sm:backdrop-blur-none md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.35rem)' }}>
            Architecting 3D web experiences, cloud infrastructure &amp; autonomous AI systems.
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton onClick={onContact} /></FadeIn>
      </div>
    </section>
  );
}
