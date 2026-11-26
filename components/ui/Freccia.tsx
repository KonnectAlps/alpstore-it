/** La freccia dei pulsanti di KonnectAlps, dentro il tondo pieno. */
export function Freccia({ className = '' }: { className?: string }) {
  return (
    <span className={`btn-icona ${className}`} aria-hidden="true">
      <svg width="14" height="12" viewBox="0 0 10 9" fill="none" stroke="currentColor">
        <path d="M2.18561 0.812464L8.52535 1.36712L7.9707 7.70686M8.04658 1.76886L1.05643 7.6343"
          strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="square" />
      </svg>
    </span>
  );
}
