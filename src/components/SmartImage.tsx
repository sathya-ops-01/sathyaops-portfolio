/** Image over a pink/white gradient: if the photo fails to load, the gradient stays. */
export default function SmartImage({ src, alt, className = '', contain = false }: { src: string; alt: string; className?: string; contain?: boolean }) {
  return (
    <div className={`overflow-hidden ${contain ? 'border border-[#EC4899]/20 bg-[#FEF9FB]' : 'bg-gradient-to-br from-white via-[#FCE7F3] to-[#F9A8D4]'} ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`h-full w-full ${contain ? 'object-contain' : 'object-cover'}`}
        onError={(e) => { e.currentTarget.style.display = 'none'; }} />
    </div>
  );
}
