import { useEffect, useRef } from 'react';
import SmartImage from '../components/SmartImage';
import { ROW_1, ROW_2 } from '../data';

export default function Marquee() {
  const section = useRef<HTMLElement>(null);
  const one = useRef<HTMLDivElement>(null);
  const two = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      if (!section.current || !one.current || !two.current) return;
      const top = section.current.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - top + window.innerHeight) * 0.3;
      one.current.style.transform = `translateX(${offset - 200}px)`;
      two.current.style.transform = `translateX(${-(offset - 200)}px)`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const row = (images: string[], ref: React.RefObject<HTMLDivElement>) => (
    <div className="flex justify-center">
      <div ref={ref} className="flex shrink-0 gap-3" style={{ willChange: 'transform' }}>
        {[...images, ...images, ...images].map((src, i) => (
          <div key={i} className="relative shrink-0">
            <SmartImage src={src} alt="" className="h-[270px] w-[420px] rounded-2xl border border-[#EC4899]/20" />
            <span className="absolute bottom-2 right-2 rounded-full bg-white/85 px-2 py-0.5 text-[10px] uppercase tracking-widest text-[#DB2777]">Concept UI</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section ref={section} aria-hidden="true" className="flex flex-col gap-3 overflow-hidden bg-[#FAFAFB] pb-10 pt-24 sm:pt-32 md:pt-40">
      {row(ROW_1, one)}
      {row(ROW_2, two)}
    </section>
  );
}
