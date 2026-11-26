/** The site mark: a query point with its attention lines to three keys. */
export default function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 15 Q11 6 19 5" stroke="#3fb8af" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M7 15 Q13 12 20 13" stroke="#e3d658" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M7 15 Q10 19 15 20" stroke="#9ed36a" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="19" cy="5" r="1.6" fill="#3fb8af" />
      <circle cx="20" cy="13" r="1.6" fill="#e3d658" />
      <circle cx="15" cy="20" r="1.6" fill="#9ed36a" />
      <circle cx="7" cy="15" r="3.2" stroke="#f5a83b" strokeWidth="1.3" />
      <circle cx="7" cy="15" r="1.2" fill="#f5a83b" />
    </svg>
  );
}
