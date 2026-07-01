"use client";

import Link from "next/link";
import { BotanicalIcon } from "@/components/ui/BotanicalIcon";
import { Linkedin, Instagram, Mail, MapPin } from "lucide-react";

const quickLinks = ["Home", "About Me", "Projects", "Contact"];
const anchors    = ["/", "/#about", "/#projects", "/#contact"];

export default function Footer() {
  return (
    <footer style={{ background: "var(--ink-dark)" }}>
      <div className="site-container">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] gap-12 py-16 lg:py-20">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              
              <span
                className="font-serif font-semibold"
                style={{ fontSize: "18px", color: "#fff" }}
              >
                Life By Numbers
              </span>
            </div>
            <p className="font-sans mb-6" style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, maxWidth: "300px" }}>
              Life By Numbers is more than a name — it's my mindset. I believe numbers tell stories, drive decisions, and build futures.
            </p>
            <div className="flex gap-2">
              {[
                { href: "#", icon: <Linkedin size={14} />, label: "LinkedIn" },
                { href: "#", icon: <Instagram size={14} />, label: "Instagram" },
                { href: "#", icon: <Mail size={14} />, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex items-center justify-center w-10 h-10 transition-all duration-300"
                  style={{ border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.7)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "var(--sage-btn)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--sage-btn)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.18)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h5
              className="font-sans font-bold uppercase mb-5"
              style={{ fontSize: "10.5px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.9)" }}
            >
              Quick Links
            </h5>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((label, i) => (
                <li key={label}>
                  <Link
                    href={anchors[i]}
                    className="font-sans transition-colors duration-300"
                    style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.55)" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--lavender-light)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)")}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Let's Connect */}
          <div>
            <h5
              className="font-sans font-bold uppercase mb-5"
              style={{ fontSize: "10.5px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.9)" }}
            >
              Let's Connect
            </h5>
            <div className="flex flex-col gap-3.5 mb-6">
              <div className="flex items-center gap-2.5">
                <Mail size={14} style={{ color: "var(--lavender-light)", flexShrink: 0 }} />
                <span className="font-sans" style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
                  hello@lifebynumbers.ca
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin size={14} style={{ color: "var(--lavender-light)", flexShrink: 0 }} />
                <span className="font-sans" style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
                  Toronto, Canada
                </span>
              </div>
            </div>
            <Link
              href="/#contact"
              className="btn btn-lavender"
              style={{ fontSize: "11.5px", padding: "10px 18px" }}
            >
              Send a Message →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex justify-between items-center py-6 flex-wrap gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <span className="font-sans" style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)" }}>
            © {new Date().getFullYear()} Life By Numbers. All Rights Reserved.{" "}
            <span style={{ color: "var(--gold)" }}>♥</span>
          </span>
          <span className="font-sans" style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)" }}>
            Design &amp; Developed by{" "}
            <a
              href="https://nozentic.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--lavender-light)", fontWeight: 600 }}
            >
              Nozentic Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
