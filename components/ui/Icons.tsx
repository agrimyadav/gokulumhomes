type P = { className?: string };
const base = { "aria-hidden": true, focusable: false } as const;

export const ArrowRight = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.25">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.25">
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
);
export const Plus = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.25">
    <path d="M12 4v16M4 12h16" />
  </svg>
);
export const Close = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.25">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);
export const Phone = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M5 3.5h3.2l1.6 4.3-2.1 1.4a11 11 0 0 0 7.1 7.1l1.4-2.1 4.3 1.6V19a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
  </svg>
);
export const WhatsApp = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="currentColor">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.9-3-.2-.31a8.2 8.2 0 1 1 6.85 3.74zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.37-2.95c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.42l-.76-1.83c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2.02 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.13 3.65c1.54.66 2.14.72 2.9.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.46-.29z" />
  </svg>
);
export const Instagram = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.3">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);
