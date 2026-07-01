export function BotanicalIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 36C20 36 8 28 8 18C8 11.4 13.4 6 20 6C26.6 6 32 11.4 32 18C32 28 20 36 20 36Z"
        stroke="#BE9A4E"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M20 36V6" stroke="#BE9A4E" strokeWidth="1" strokeDasharray="2 2" />
      <path d="M20 22C20 22 13 18 12 12" stroke="#BE9A4E" strokeWidth="1" strokeLinecap="round" />
      <path d="M20 22C20 22 27 18 28 12" stroke="#BE9A4E" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
