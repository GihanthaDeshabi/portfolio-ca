"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BotanicalIcon } from "@/components/ui/BotanicalIcon";

const links = [
  { href: "/",         label: "Home" },
  { href: "/#about",   label: "About Me" },

  { href: "/#projects", label: "Projects" },
  
  
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(12px)", borderColor: "var(--line-light)" }}
    >
      <nav className="site-container flex items-center justify-between h-[90px] md:h-[120px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          {/* <BotanicalIcon className="w-9 h-9" /> */}
          <div>
            <div
              className="font-serif font-semibold leading-none"
              style={{ fontSize: "20px", color: "var(--ink-dark)", letterSpacing: "0.05rem" }}
            >
              Life By Numbers
            </div>
            <span
              className="block mt-0.5 font-sans font-semibold uppercase"
              style={{ fontSize: "8px", letterSpacing: "0.2em", color: "var(--ink-muted)" }}
            >
              Accounting · Analysis · Leadership
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <div className="hidden lg:flex items-center gap-6 lg:gap-8">
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href.replace("/#", "/")));
            return (
              <Link
                key={l.href}
                href={l.href}
                className="relative pb-1 font-sans font-semibold uppercase transition-colors duration-200"
                style={{
                  fontSize: "11.5px",
                  letterSpacing: "0.1em",
                  color: active ? "var(--ink-dark)" : "var(--ink-body)",
                }}
              >
                {l.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-0.5"
                    style={{ background: "var(--lavender)" }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <Link
          href="/#contact"
          className="btn btn-sage hidden lg:inline-flex"
          style={{ fontSize: "11.5px", padding: "10px 22px" }}
        >
          Let's Connect
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden flex items-center justify-center w-10 h-10 shrink-0"
          style={{ color: "var(--ink-dark)", background: "none", border: "none", cursor: "pointer" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div
          className="lg:hidden border-t"
          style={{ background: "var(--white)", borderColor: "var(--line-light)" }}
        >
          <div className="site-container flex flex-col py-4">
            {links.map((l) => {
              const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href.replace("/#", "/")));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-sans font-semibold uppercase py-3 border-b"
                  style={{
                    fontSize: "12.5px",
                    letterSpacing: "0.08em",
                    color: active ? "var(--sage-dark)" : "var(--ink-body)",
                    borderColor: "var(--line-light)",
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn btn-sage justify-center mt-5"
              style={{ fontSize: "11.5px" }}
            >
              Let's Connect
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
