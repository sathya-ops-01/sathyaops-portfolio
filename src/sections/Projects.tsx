import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '../components/FadeIn';
import SmartImage from '../components/SmartImage';
import { LIVE_DEMO_URL, PROJECTS, type Project, type Topic } from '../data';

const pill = 'shrink-0 rounded-full border-2 border-[#111115] px-6 py-2.5 text-xs font-medium uppercase tracking-widest transition-colors hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white sm:px-10 sm:py-3.5 sm:text-base';
const round = 'rounded-[24px] sm:rounded-[40px] md:rounded-[50px]';

function Card({ project: p, index, progress, onPreview }: { project: Project; index: number; progress: MotionValue<number>; onPreview: (t: Topic) => void }) {
  const total = PROJECTS.length;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.03]);
  return (
    <div className="sticky top-24 h-[85vh] md:top-28">
      <motion.article
        style={{ scale, top: index * 28 }}
        className="relative origin-top rounded-[32px] border-2 border-[#111115] bg-white/80 p-4 shadow-[0_20px_50px_rgba(236,72,153,0.10)] backdrop-blur-xl sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <div className="flex w-full min-w-0 items-center sm:w-auto sm:flex-1 gap-4 md:gap-8">
            <span className="font-black leading-none" style={{ fontSize: 'clamp(2.5rem, 7vw, 100px)' }}>0{index + 1}</span>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#DB2777]">{p.label}</p>
              <h3 className="text-xl font-bold uppercase sm:text-3xl">{p.name}</h3>
              <p className="hidden max-w-xl text-sm font-light leading-snug sm:block">{p.description}</p>
            </div>
          </div>
          {p.topic
            ? <button type="button" className={pill} onClick={() => onPreview(p.topic!)}>Preview Concept</button>
            : <a className={pill} href={LIVE_DEMO_URL} target="_blank" rel="noopener noreferrer">Live Project</a>}
          <p className="w-full text-sm font-light leading-snug sm:hidden">{p.description}</p>
        </header>
        <div className="grid grid-cols-[2fr_3fr] gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <SmartImage contain src={p.images[0]} alt={p.alts[0]} className={`${round} h-[clamp(100px,min(16vw,21vh),230px)]`} />
            <SmartImage contain src={p.images[1]} alt={p.alts[1]} className={`${round} h-[clamp(130px,min(22vw,28vh),340px)]`} />
          </div>
          <SmartImage contain src={p.images[2]} alt={p.alts[2]} className={`${round} h-full`} />
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects({ onPreview }: { onPreview: (t: Topic) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section id="projects" className="relative z-10 -mt-12 rounded-t-[40px] bg-[#FAFAFB] px-4 pb-10 pt-20 sm:px-8 md:rounded-t-[60px] md:px-10 md:pt-32">
      <FadeIn y={40}>
        <h2 className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Projects</h2>
      </FadeIn>
      <div ref={ref} className="mx-auto max-w-7xl">
        {PROJECTS.map((p, i) => <Card key={p.name} project={p} index={i} progress={scrollYProgress} onPreview={onPreview} />)}
      </div>
    </section>
  );
}
