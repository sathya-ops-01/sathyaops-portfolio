import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { CAPABILITIES, SKILLS } from '../data';

export default function Capabilities() {
  return (
    <section id="skills" className="rounded-t-[40px] bg-[#111115] px-5 pb-32 pt-20 text-[#FAFAFB] sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pt-32">
      <h2 className="mb-12 text-center font-black uppercase leading-none" style={{ fontSize: 'clamp(2.6rem, 11vw, 150px)' }}>Capabilities</h2>

      <ul className="mx-auto mb-16 flex max-w-4xl flex-wrap justify-center gap-3 sm:mb-24">
        {SKILLS.map((s, i) => (
          <motion.li key={s}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }} viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.06, borderColor: '#EC4899', boxShadow: '0 0 26px rgba(236,72,153,0.65)', transition: { duration: 0.2 } }}
            className="cursor-default rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm uppercase tracking-wide sm:text-base">
            {s}
          </motion.li>
        ))}
      </ul>

      <div className="mx-auto max-w-5xl">
        {CAPABILITIES.map(([title, text], i) => (
          <FadeIn key={title} delay={i * 0.1}>
            <div className={`flex items-center gap-5 py-8 sm:gap-10 sm:py-10 md:py-12 ${i ? 'border-t border-white/15' : ''}`}>
              <span className="w-[1.4em] shrink-0 font-black leading-none text-[#EC4899]" style={{ fontSize: 'clamp(2.6rem, 9vw, 130px)' }}>0{i + 1}</span>
              <div>
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{title}</h3>
                <p className="mt-2 max-w-2xl font-light leading-relaxed text-[#D7E2EA]/75" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.2rem)' }}>{text}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
