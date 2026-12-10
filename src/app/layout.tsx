import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Avenir Book: the face embodiedflow.com ships, and the closest match to the
// light geometric letterforms of the Embodied Flow logo. One family site-wide.
const avenir = localFont({
  src: "./fonts/avenir-book.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-avenir",
  fallback: ["Avenir", "Avenir Next", "Century Gothic", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Embodied Flow | Somatic Yoga & Teacher Training",
  description:
    "The School of Embodied Flow: somatic yoga and teacher training where yoga, somatics and consciousness converge. 200h and 300h trainings, immersions and retreats with Tara Judelle.",
  icons: { icon: "/brand/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: "#F7F0EB",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${avenir.variable} antialiased`}>
      <head>
        {/* lets CSS hold reveal start states only when JS will run them */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
