import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.abenezertamene.com"),
  title: {
    default: "Abenezer Tamene — Software Development Specialist",
    template: "%s | Abenezer Tamene",
  },
  description:
    "Software Development Specialist at Ethio Telecom. Enterprise full-stack developer specializing in Next.js, React, TypeScript, NestJS, PostgreSQL, and Prisma.",
  keywords: [
    "Abenezer Tamene",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "Ethio Telecom",
  ],
  authors: [{ name: "Abenezer Tamene" }],
  openGraph: {
    title: "Abenezer Tamene — Software Development Specialist",
    description: "Enterprise full-stack developer at Ethio Telecom.",
    type: "website",
    url: "https://www.abenezertamene.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main className="min-h-[calc(100vh-4rem)] pt-24">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
