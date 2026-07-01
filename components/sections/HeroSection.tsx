import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function HeroSection() {
  return (
    <section id="home" className="bg-white overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-0 grid grid-cols-1 md:grid-cols-2">
        {/* LEFT — photo */}
        <div className="relative overflow-hidden min-h-[340px] sm:min-h-[420px] md:min-h-[580px]">
          <Image
            src="/hero.jpg"
            alt="Professional portrait"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "top center" }}
          />

          {/* Thin gold corner accent */}
          <div
            className="absolute top-8 left-8 hidden sm:block"
            style={{ width: "38px", height: "38px", borderTop: "1.5px solid var(--gold)", borderLeft: "1.5px solid var(--gold)", opacity: 0.85 }}
            aria-hidden="true"
          />

          {/* Floating credential card */}
          <Reveal delay={2} className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:bottom-8">
            <div
              className="flex items-center gap-3.5 px-5 py-4"
              style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(10px)", boxShadow: "var(--shadow-hover)" }}
            >
              <span
                className="flex items-center justify-center w-10 h-10 shrink-0"
                style={{ background: "var(--sage-tint)" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--sage-dark)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/>
                  <path d="M6 12v5c3.3 1.7 8.7 1.7 12 0v-5"/>
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-sans font-semibold truncate" style={{ fontSize: "13px", color: "var(--ink-dark)" }}>
                  B.Comm, Finance &amp; Accounting
                </p>
                <p className="font-sans truncate" style={{ fontSize: "12px", color: "var(--ink-muted)" }}>
                  Toronto Metropolitan University
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* RIGHT — content */}
        <Reveal className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 md:px-16 md:py-20 bg-transparent">
          <span className="eyebrow mb-4 flex items-center gap-2">
            <span style={{ width: "22px", height: "1px", background: "var(--gold)" }} />
            Welcome to
          </span>
          <h1
            className="font-serif font-semibold mb-3"
            style={{ fontSize: "clamp(36px,5vw,64px)", lineHeight: "1.04", color: "var(--ink-dark)", letterSpacing: "-0.01em" }}
          >
            Life By{" "}
            <span style={{ color: "var(--sage)", fontStyle: "italic" }}>Numbers</span>
          </h1>
          <p
            className="font-sans mb-6"
            style={{ fontSize: "16px", color: "var(--ink-dark)", fontWeight: 500 }}
          >
            Accounting. Analysis. Leadership.{" "}
            <span style={{ color: "var(--gold)" }}>♥</span>
          </p>

          <p
            className="font-sans mb-9 max-w-[420px]"
            style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--ink-body)" }}
          >
            Finance student at Toronto Metropolitan University with a passion for
            turning raw numbers into clear, actionable stories — building skills
            in financial modeling, analytics, and strategic reporting.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link href="/#projects" className="btn btn-sage">
              View Portfolio <span className="arr">→</span>
            </Link>
            <Link href="/#resume" className="btn btn-lavender">
              View Resume ↓
            </Link>
            <Link href="/#contact" className="btn btn-outline">
              Let's Connect ✉
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
