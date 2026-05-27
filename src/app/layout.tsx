import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Saloon 7 - Oklahoma City\'s Favorite Country Bar & Grill',
  description: 'Experience the best of Oklahoma City\'s nightlife at Saloon 7! Enjoy killer burgers, cold drinks, karaoke nights, country dancing, pool tables, and an LGBTQ+ friendly atmosphere. Your ultimate destination for fun and unforgettable nights in OKC.',
  keywords: ["Oklahoma City bar, country bar OKC, karaoke bar Oklahoma City, happy hour OKC, burgers and beer Oklahoma City, western saloon OKC, nightlife OKC, Saloon 7, OKC"],
  openGraph: {
    "title": "Saloon 7 - Oklahoma City's Favorite Country Bar & Grill",
    "description": "Experience the best of Oklahoma City's nightlife at Saloon 7! Enjoy killer burgers, cold drinks, karaoke nights, country dancing, pool tables, and an LGBTQ+ friendly atmosphere.",
    "url": "https://www.saloon7okc.com",
    "siteName": "Saloon 7",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/long-mirror-dance-studio_23-2148169365.jpg",
        "alt": "Country bar interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Saloon 7 - Oklahoma City's Favorite Country Bar & Grill",
    "description": "Experience the best of Oklahoma City's nightlife at Saloon 7! Enjoy killer burgers, cold drinks, karaoke nights, country dancing, pool tables, and an LGBTQ+ friendly atmosphere.",
    "images": [
      "http://img.b2bpic.net/free-photo/long-mirror-dance-studio_23-2148169365.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
