import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Life By Numbers | Accounting. Analysis. Leadership.",
  description:
    "Portfolio of an aspiring finance professional — financial analysis, dashboards, forecasting models, and case studies built for real-world impact.",
  keywords: ["accounting", "finance", "financial analysis", "portfolio", "excel dashboard"],
  openGraph: {
    title: "Life By Numbers",
    description: "Accounting. Analysis. Leadership.",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Life By Numbers",
    description: "Accounting. Analysis. Leadership.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              fontFamily: "var(--font-jakarta)",
              fontSize: "13px",
              borderRadius: "0px",
              background: "#211F19",
              color: "#fff",
            },
          }}
        />
      </body>
    </html>
  );
}
