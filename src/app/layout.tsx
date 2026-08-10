import type { Metadata } from "next";
import { Outfit, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saad Tariq - Full Stack Software Engineer",
  description: "Full Stack Software Engineer focused on building reliable, scalable web applications and backend systems, with hands-on experience across modern JavaScript/TypeScript stacks, cloud technologies, databases, CI/CD, and automated testing.",
  keywords: ["Full Stack Developer", "Software Engineer", "Backend Developer", "Next.js", "React", "Node.js", "TypeScript", "JavaScript", "MongoDB", "Supabase", "CI/CD", "Playwright"],
  authors: [{ name: "Saad Tariq" }],
  openGraph: {
    title: "Saad Tariq - Full Stack Software Engineer",
    description: "Full Stack Software Engineer focused on building reliable, scalable web applications and backend systems.",
    type: "website",
    url: "https://saadtariq.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saad Tariq - Full Stack Software Engineer",
    description: "Full Stack Software Engineer focused on building reliable, scalable web applications and backend systems.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${outfit.variable} ${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-forest-deep text-text-primary font-sans">
        {children}
      </body>
    </html>
  );
}
