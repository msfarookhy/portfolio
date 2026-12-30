import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Misbah Farooqui — Software Engineer | Backend & AI-Augmented Development",
  description:
    "Portfolio of Misbah Farooqui — Software Engineer with 3+ years building scalable backend systems with Node.js, Express.js, MongoDB. Specializing in AI-assisted development, system design, and high-performance APIs.",
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "AI Development",
    "System Design",
    "Full Stack",
    "Portfolio",
  ],
  openGraph: {
    title: "Misbah Farooqui — Software Engineer",
    description:
      "Building scalable systems. Thinking in architecture. Shipping with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className='dark'>
      <head>
        <link
          href='https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap'
          rel='stylesheet'
        />
      </head>
      <body className='noise-bg grid-bg min-h-screen antialiased'>
        {children}
      </body>
    </html>
  );
}
