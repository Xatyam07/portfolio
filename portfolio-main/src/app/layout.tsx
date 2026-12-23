import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import { siteConfig } from "~/data/site-config";
import { personalInfo } from "~/data/personal";
import { projects } from "~/data/projects";
import { SmoothScroll } from "~/components/providers/SmoothScroll";
import { ScrollProgress } from "~/components/ui/ScrollProgress";
import { Navbar } from "~/components/ui/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.author,
    images: [{ url: siteConfig.ogImage }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: personalInfo.name,
        jobTitle: personalInfo.title,
        url: siteConfig.url,
        email: personalInfo.email,
        sameAs: personalInfo.socials.map((s) => s.url),
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Pranveer Singh Institute of Technology",
          },
          {
            "@type": "EducationalOrganization",
            name: "S.R. Education Centre",
          },
        ],
      },
      ...projects.slice(0, 5).map((p) => ({
        "@type": "SoftwareApplication",
        name: p.title,
        description: p.description,
        url: p.liveUrl ?? p.websiteUrl ?? siteConfig.url,
        applicationCategory: p.category ?? "DeveloperApplication",
        author: {
          "@type": "Person",
          name: personalInfo.name,
        },
      })),
    ],
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} antialiased bg-[#0a0a0f] text-[#f5f2ea]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
