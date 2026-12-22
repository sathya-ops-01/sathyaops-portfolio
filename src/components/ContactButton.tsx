export default function ContactButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="contact-btn shrink-0 rounded-full px-7 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform hover:scale-105 active:scale-95"
      style={{
        background: 'linear-gradient(123deg, #831843 5%, #DB2777 45%, #EC4899 80%, #F472B6 100%)',
        boxShadow: '0px 4px 14px rgba(236,72,153,0.35)',
        outline: '2px solid #fff',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </button>
  );
}
