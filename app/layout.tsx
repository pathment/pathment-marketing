import type { Metadata } from "next";
import { fontVariables } from "../lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Pathment | Run mentorship programs that actually deliver",
    template: "%s | Pathment",
  },
  description:
    "One workspace from the application form to the certificate. Admissions, learning roadmaps, mentor reviews, roadblocks, recognition and reporting for fellowships, bootcamps, universities and internal L&D.",
  metadataBase: new URL("https://pathment.me"),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      {
        url: "/assets/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: "Pathment | Run mentorship programs that actually deliver",
    description:
      "Admissions, learning roadmaps, mentor reviews, recognition and reporting on one record, with a workspace built for program leads, mentors and mentees.",
    url: "https://pathment.me",
    siteName: "Pathment",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pathment | Run mentorship programs that actually deliver",
    description:
      "One workspace from the application form to the certificate, for program leads, mentors and mentees.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
      // Font variables live on <html> so the theme tokens defined on :root
      // (--font-sans, --font-mono) can resolve them.
      className={fontVariables}
    >
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
