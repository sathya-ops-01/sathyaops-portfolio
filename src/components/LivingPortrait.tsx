import { useEffect, useRef } from 'react';
import { startPortrait } from '../portrait/engine';

const files = import.meta.glob('../assets/face/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
const FACES = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]));

export default function LivingPortrait() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<HTMLImageElement>(null);

  const fly = useRef<SVGSVGElement>(null);
  const hand = useRef<SVGSVGElement>(null);

  useEffect(() => startPortrait({ wrap: wrap.current!, canvas: canvas.current!, fallback: fallback.current!, fly: fly.current!, hand: hand.current!, FACES }), []);

  return (
    <div ref={wrap} className="relative touch-pan-y select-none">
      <img ref={fallback} src={FACES.rest} alt="SathyaOps 3D creator avatar wearing pink headphones" draggable={false}
        className="block w-full [mask-image:linear-gradient(#000_82%,transparent)] sm:[mask-image:none]" />
      <canvas ref={canvas} aria-hidden="true"
        className="pointer-events-none absolute left-[-35%] top-[-35%] h-[170%] w-[170%] max-w-none [mask-image:linear-gradient(#000_69%,transparent_80%)] sm:[mask-image:none]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <svg ref={fly} id="faceFly" viewBox="0 0 32 32"><path className="wing" d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z"/><path className="wing r" d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z"/><ellipse cx="16" cy="19.500" rx="4" ry="6.500"/><circle cx="16" cy="11.500" r="3.300"/></svg>
        <svg ref={hand} id="faceHand" viewBox="0 0 32 32"><path className="open" d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z"/><path className="grab" d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z"/></svg>
      </div>
    </div>
  );
}
