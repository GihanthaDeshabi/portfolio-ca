"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Reveal from "@/components/ui/Reveal";
import { Send, Mail, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success("Message sent! I'll be in touch soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-pad" style={{ background: "var(--cream)" }}>
      <div className="site-container">
        <Reveal className="text-center mb-14">
          <span className="eyebrow mb-2">Get In Touch</span>
          <h2 className="font-serif font-semibold" style={{ fontSize: "clamp(32px,3.5vw,44px)" }}>
            Contact Me
          </h2>
          <span className="gold-rule mx-auto mt-2" />
        </Reveal>

        <Reveal>
          <div
            className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] shadow-premium"
            style={{ border: "1px solid var(--line-light)" }}
          >
            {/* Info panel */}
            <div
              className="flex flex-col justify-between p-8 sm:p-10 lg:p-12"
              style={{ background: "var(--ink-dark)" }}
            >
              <div>
                <h3 className="font-serif font-semibold mb-4" style={{ fontSize: "26px", color: "#fff" }}>
                  Let's start a conversation
                </h3>
                <p className="font-sans mb-10" style={{ fontSize: "14px", lineHeight: 1.85, color: "rgba(255,255,255,0.65)" }}>
                  I'm always open to discussing new opportunities, collaborations, or
                  just chatting about finance and data. Feel free to reach out.
                </p>

                <div className="flex flex-col gap-6">
                  {[
                    { icon: Mail, label: "Email", value: "hello@lifebynumbers.ca" },
                    { icon: MapPin, label: "Location", value: "Toronto, Ontario, Canada" },
                    { icon: Clock, label: "Response Time", value: "Within 24–48 hours" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4">
                      <span
                        className="flex items-center justify-center w-11 h-11 shrink-0"
                        style={{ border: "1px solid rgba(255,255,255,0.18)" }}
                      >
                        <Icon size={16} style={{ color: "var(--lavender-light)" }} />
                      </span>
                      <div>
                        <p className="font-sans font-semibold uppercase" style={{ fontSize: "9.5px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.45)" }}>
                          {label}
                        </p>
                        <p className="font-sans" style={{ fontSize: "14px", color: "#fff", marginTop: "2px" }}>
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-10 pt-8 hidden sm:block"
                style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
              >
                <p className="font-serif italic" style={{ fontSize: "15px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
                  "Numbers tell stories, drive decisions, and build futures."
                </p>
              </div>
            </div>

            {/* Form panel */}
            <div className="p-8 sm:p-10 lg:p-12" style={{ background: "var(--white)" }}>
              <form onSubmit={submit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="eyebrow mb-2" style={{ fontSize: "9.5px" }}>Name</label>
                    <input
                      className="input-base"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handle}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="eyebrow mb-2" style={{ fontSize: "9.5px" }}>Email</label>
                    <input
                      className="input-base"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handle}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="eyebrow mb-2" style={{ fontSize: "9.5px" }}>Subject</label>
                  <input
                    className="input-base"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handle}
                    placeholder="What's this about?"
                    required
                  />
                </div>
                <div>
                  <label className="eyebrow mb-2" style={{ fontSize: "9.5px" }}>Message</label>
                  <textarea
                    className="input-base resize-none"
                    name="message"
                    value={form.message}
                    onChange={handle}
                    rows={5}
                    placeholder="Your message..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-sage self-start mt-2"
                  style={{ opacity: loading ? 0.7 : 1 }}
                >
                  <Send size={14} />
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
