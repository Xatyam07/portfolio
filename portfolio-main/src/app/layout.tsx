import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Lora, Space_Grotesk } from "next/font/google";
import { siteConfig } from "~/data/site-config";
import { personalInfo } from "~/data/personal";
import { projects } from "~/data/projects";
import { ModeProvider } from "~/components/providers/ModeProvider";
import { SmoothScroll } from "~/components/providers/SmoothScroll";
import { ScrollProgress } from "~/components/ui/ScrollProgress";
import { Navbar } from "~/components/ui/Navbar";
import { CommandPalette } from "~/components/ui/CommandPalette";
import { Footer } from "~/components/ui/Footer";
import { CustomCursor } from "~/components/ui/CustomCursor";
import { PortfolioLoader } from "~/components/ui/PortfolioLoader";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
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
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${lora.variable} antialiased bg-[#0B0B0F] text-[#F4F2EA]`}
      >
        <PortfolioLoader />
        <CustomCursor />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ModeProvider>
          <SmoothScroll>
            <ScrollProgress />
            <Navbar />
            <CommandPalette />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </ModeProvider>
      </body>
    </html>
  );
}
