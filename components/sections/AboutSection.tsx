import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { Mail, Phone, User, Globe, Building2 } from "lucide-react";

const contactRows = [
  { icon: Mail, text: "hello@lifebynumbers.ca" },
  { icon: Phone, text: "+1 (647) 555-0198" },
  { icon: User, text: "Alexis Carter" },
  { icon: Globe, text: "Toronto, Ontario, Canada" },
  { icon: Building2, text: "Toronto Metropolitan University" },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-pad" style={{ background: "var(--cream)" }}>
      <div
        className="site-container grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16"
        style={{ alignItems: "start" }}
      >
        {/* LEFT */}
        <Reveal>
          <span className="eyebrow mb-2">About</span>
          <h2 className="font-serif font-semibold mb-0" style={{ fontSize: "clamp(32px,3.5vw,44px)" }}>
            About Me
          </h2>
          <span className="gold-rule mt-3 mb-5" />
          <p className="font-sans mb-7" style={{ fontSize: "14.5px", lineHeight: 1.8, maxWidth: "420px", color: "var(--ink-body)" }}>
            I'm an aspiring finance leader with a strong foundation in accounting, financial
            analysis, and technology. I enjoy turning data into insights, solving complex
            problems, and creating strategies that drive growth.
          </p>

          {/* Contact rows */}
          <div className="flex flex-col gap-3.5 mb-8">
            {contactRows.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3.5">
                <span
                  className="flex items-center justify-center w-8 h-8 shrink-0"
                  style={{ background: "var(--lavender-tint)" }}
                >
                  <Icon size={14} style={{ color: "var(--lavender-text)" }} />
                </span>
                <span className="font-sans" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>

          <Link href="/#about" className="btn btn-sage" style={{ fontSize: "11.5px" }}>
            Read More About Me <span className="arr">→</span>
          </Link>
        </Reveal>

        {/* RIGHT — education card */}
        <Reveal delay={2}>
          <div
            className="border overflow-hidden"
            style={{ borderColor: "var(--line-light)", boxShadow: "var(--shadow-card)" }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_0.9fr]">
              {/* Education info panel */}
              <div
                className="flex flex-col p-8 lg:p-9"
                style={{ background: "var(--lavender-band)" }}
              >
                <div
                  className="flex items-center justify-center w-[52px] h-[52px] mb-5"
                  style={{ background: "var(--lavender-tint)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--lavender-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/>
                    <path d="M6 12v5c3.3 1.7 8.7 1.7 12 0v-5"/>
                  </svg>
                </div>

                <span className="eyebrow mb-2" style={{ fontSize: "10px" }}>Education</span>
                <h3 className="font-serif font-semibold" style={{ fontSize: "21px", color: "var(--ink-dark)", lineHeight: 1.25 }}>
                  Bachelor of Commerce
                </h3>
                <p className="font-sans mt-1 mb-6" style={{ fontSize: "13.5px", color: "var(--ink-body)" }}>
                  Finance &amp; Accounting
                </p>

                <div style={{ height: "1px", background: "rgba(124,100,168,0.2)" }} className="mb-6" />

                <div className="flex flex-col gap-4 mb-6">
                  <div>
                    <span className="eyebrow" style={{ fontSize: "9px", color: "var(--ink-muted)" }}>Institution</span>
                    <p className="font-sans font-semibold mt-1" style={{ fontSize: "13.5px", color: "var(--ink-dark)" }}>
                      Toronto Metropolitan University
                    </p>
                  </div>
                  <div>
                    <span className="eyebrow" style={{ fontSize: "9px", color: "var(--ink-muted)" }}>Expected Graduation</span>
                    <p className="font-sans font-semibold mt-1" style={{ fontSize: "13.5px", color: "var(--ink-dark)" }}>
                      2026
                    </p>
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mt-auto pt-2">
                  <span className="font-serif font-semibold" style={{ fontSize: "30px", color: "var(--sage-dark)", lineHeight: 1 }}>
                    3.85
                  </span>
                  <span className="font-sans" style={{ fontSize: "12.5px", color: "var(--ink-muted)" }}>
                    / 4.00 GPA
                  </span>
                </div>
              </div>

              {/* Photo */}
              <div className="relative overflow-hidden" style={{ minHeight: "300px" }}>
                <Image
                  src="/about.jpg"
                  alt="Professional desk setup"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
