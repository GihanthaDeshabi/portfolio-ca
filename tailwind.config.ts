import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream:        "#FAF7F1",
        "cream-alt":  "#F2EDE3",
        white:        "#FFFFFF",
        sage: {
          DEFAULT:    "#6B7F5E",
          btn:        "#56684A",
          dark:       "#3F4A35",
          band:       "#7C8F6E",
          tint:       "#EEF2E7",
        },
        lavender: {
          DEFAULT:    "#9683B8",
          light:      "#B7A6D9",
          dark:       "#6F5A96",
          tint:       "#F1EBFA",
          band:       "#EFE8F7",
          text:       "#7C64A8",
        },
        values:       "#7C8F6E",
        gold:         "#BE9A4E",
        "gold-line":  "#C9A768",
        ink: {
          dark:       "#211F19",
          body:       "#5F5A4E",
          muted:      "#9C9488",
        },
        line: {
          DEFAULT:    "#E4DED2",
          light:      "#EFEAE0",
        },
      },
      fontFamily: {
        serif:  ["var(--font-fraunces)", "Georgia", "serif"],
        sans:   ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero":  ["clamp(42px,5vw,62px)", { lineHeight: "1.02", fontWeight: "600" }],
        "h2":    ["clamp(32px,3.5vw,44px)", { lineHeight: "1.1",  fontWeight: "600" }],
        "h3":    ["clamp(20px,2vw,26px)",   { lineHeight: "1.2",  fontWeight: "600" }],
      },
      borderRadius: {
        none:   "0px",
        sm:     "0px",
        DEFAULT:"0px",
        md:     "0px",
        lg:     "0px",
        xl:     "0px",
        "2xl":  "0px",
        full:   "9999px",
      },
      boxShadow: {
        card:       "0 2px 8px rgba(33,31,25,0.04), 0 12px 32px rgba(33,31,25,0.06)",
        "card-hover":"0 8px 16px rgba(33,31,25,0.06), 0 24px 56px rgba(33,31,25,0.12)",
        nav:        "0 1px 0 #EFEAE0",
        premium:    "0 30px 80px -20px rgba(33,31,25,0.18)",
      },
      maxWidth: {
        site: "1400px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
