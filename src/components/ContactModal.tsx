import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { EMAIL, HANDLE, TOPICS, WHATSAPP_URL, type Topic } from '../data';

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const t = document.createElement('textarea');
    t.value = text; document.body.appendChild(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); return ok;
  }
}

function CopyButton({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${value}`}
      onClick={async () => { if (await copyText(value)) { setDone(true); setTimeout(() => setDone(false), 1600); } }}
      className="flex items-center gap-2 rounded-full border border-[#EC4899]/30 bg-white/70 px-4 py-2 text-sm hover:bg-[#FCE7F3]">
      {done ? <Check size={15} className="text-[#DB2777]" /> : <Copy size={15} />}
      {done ? 'Copied' : value}
    </button>
  );
}

function Dialog({ initial, onClose }: { initial: Topic; onClose: () => void }) {
  const [topic, setTopic] = useState<Topic>(initial);
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLInputElement>('input')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('button, input, select, textarea, a');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = overflow; before?.focus(); };
  }, [onClose]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nTopic: ${topic}\n\n${d.get('message')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Inquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <motion.div className="fixed inset-0 z-50 flex overflow-y-auto bg-[#FCE7F3]/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div ref={panel} role="dialog" aria-modal="true" aria-labelledby="modal-title"
        className="glass relative m-auto w-full max-w-lg rounded-[32px] p-6 sm:p-8"
        initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, scale: 0.97 }}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 hover:bg-[#FCE7F3]"><X size={20} /></button>
        <h2 id="modal-title" className="hero-heading pr-8 text-2xl font-black uppercase sm:text-3xl">Start a Project / Early Access</h2>

        {sent ? (
          <motion.div className="py-10 text-center" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EC4899] text-white"><Check size={32} /></motion.div>
            <p className="text-xl font-semibold">Your email draft is ready</p>
            <p className="mt-2 font-light">Press send in your email app to deliver it. If nothing opened, copy the address below.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-4 underline">Back to the form</button>
          </motion.div>
        ) : null}

        <form onSubmit={submit} className={sent ? 'hidden' : 'mt-5 space-y-3'}>
          <label className="block text-sm">Name<input name="name" required autoComplete="name" className="field mt-1" /></label>
          <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className="field mt-1" /></label>
          <label className="block text-sm">Topic / Product
            <select value={topic} onChange={(e) => setTopic(e.target.value as Topic)} className="field mt-1">
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="block text-sm">Message<textarea name="message" required rows={3} className="field mt-1 resize-none" /></label>
          <button type="submit" className="w-full rounded-full bg-gradient-to-r from-[#DB2777] to-[#EC4899] py-3 font-medium uppercase tracking-widest text-white hover:brightness-110">Send Inquiry</button>
        </form>

        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
          className="mt-3 block rounded-full border-2 border-[#111115] py-2.5 text-center text-sm font-medium uppercase tracking-widest hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white">
          Chat on WhatsApp
        </a>

        <div className="mt-4 flex flex-wrap justify-center gap-2"><CopyButton value={EMAIL} /><CopyButton value={HANDLE} /></div>
      </motion.div>
    </motion.div>
  );
}

export default function ContactModal({ topic, onClose }: { topic: Topic | null; onClose: () => void }) {
  return <AnimatePresence>{topic && <Dialog initial={topic} onClose={onClose} />}</AnimatePresence>;
}
