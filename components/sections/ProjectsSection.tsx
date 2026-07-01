import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const projects = [
  {
    tag:   "Financial Analysis",
    title: "Apple Inc. Financial Analysis",
    desc:  "Comprehensive analysis of financial performance, ratios, and future outlook.",
    img:   "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
    href:  "#",
  },
  {
    tag:   "Excel Dashboard",
    title: "Financial Dashboard",
    desc:  "Interactive dashboard for tracking financial performance and KPIs.",
    img:   "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    href:  "#",
  },
  {
    tag:   "Accounting Project",
    title: "Budgeting & Forecasting Model",
    desc:  "Budget planning and forecasting model with variance analysis.",
    img:   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    href:  "#",
  },
  {
    tag:   "Case Study",
    title: "Business Case Study",
    desc:  "Strategic analysis and recommendations for business growth and efficiency.",
    img:   "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    href:  "#",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-pad" style={{ background: "var(--white)" }}>
      <div className="site-container">
        {/* Header */}
        <Reveal className="text-center mb-12">
          <span className="eyebrow mb-2">Featured Projects</span>
          <h2 className="font-serif font-semibold" style={{ fontSize: "clamp(32px,3.5vw,44px)" }}>
            My Work
          </h2>
          <span className="gold-rule mx-auto mt-2" />
        </Reveal>

        {/* Grid */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <div className="card group flex flex-col h-full">
                {/* Image — NO border-radius */}
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
                    className="group-hover:scale-[1.04]"
                  />
                </div>
                {/* Body */}
                <div className="flex flex-col flex-1 p-5">
                  <span
                    className="block font-sans font-bold uppercase mb-2"
                    style={{ fontSize: "9.5px", letterSpacing: "0.14em", color: "var(--lavender-text)" }}
                  >
                    {p.tag}
                  </span>
                  <h3
                    className="font-serif font-semibold mb-2 leading-snug"
                    style={{ fontSize: "18px", color: "var(--ink-dark)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="font-sans mb-4 flex-1" style={{ fontSize: "13px", lineHeight: 1.65, color: "var(--ink-body)" }}>
                    {p.desc}
                  </p>
                  <Link href={p.href} className="view-btn self-start">
                    View Project <span className="arr">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* View all */}
        <Reveal className="text-center mt-12">
          <Link href="/projects" className="btn btn-sage">
            View All Projects <span className="arr">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
