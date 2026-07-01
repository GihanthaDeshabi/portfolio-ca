import Reveal from "@/components/ui/Reveal";

const values = [
  {
    title: "Analytical Mindset",
    desc: "Turning data into actionable insights",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3M12 2v2M12 20v2M2 12H4M20 12h2"/>
      </svg>
    ),
  },
  {
    title: "Detail Oriented",
    desc: "Accuracy, precision, and integrity",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
  },
  {
    title: "Leadership Driven",
    desc: "Leading with purpose and impact",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
  {
    title: "Future Focused",
    desc: "Building a legacy in finance and business",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3"/>
      </svg>
    ),
  },
];

export default function ValuesSection() {
  return (
    <section id="values" style={{ background: "var(--values-bg)" }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x lg:divide-y-0 lg:divide-x divide-white/15 ">
        {values.map((v, i) => (
          <Reveal
            key={v.title}
            delay={(i % 4) as 0 | 1 | 2 | 3}
            className="flex flex-col gap-4 px-8 py-14"
          >
            <div
              className="flex items-center justify-center w-[50px] h-[50px]"
              style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}
            >
              {v.icon}
            </div>
            <h4
              className="font-sans font-bold"
              style={{ fontSize: "16px", color: "#fff", marginTop: "4px" }}
            >
              {v.title}
            </h4>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.78)", lineHeight: 1.65 }}>
              {v.desc}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
