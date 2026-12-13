import type { Metadata } from "next";
import { Amiri, Cairo, Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AtelierProvider } from "@/context/AtelierContext";
import { MotionProvider } from "@/components/MotionProvider";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { AtelierNavbar } from "@/components/AtelierNavbar";
import { OriginalFooter } from "@/components/OriginalFooter";
import { MobileConciergeDock } from "@/components/MobileConciergeDock";
import { AtelierCaseModal } from "@/components/AtelierCaseModal";
import { AtelierCallbackModal } from "@/components/AtelierCallbackModal";
import { GuidedJourneyModal } from "@/components/GuidedJourneyModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-ar-serif",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ar-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Money Makers Egypt | Bank Financing, Made Clearer.",
  description:
    "Money Makers Egypt is an independent financing facilitation company helping individuals and businesses understand relevant bank financing options, prepare their applications and follow up with banks.",
  openGraph: {
    title: "Money Makers Egypt | Bank Financing, Made Clearer.",
    description:
      "Your Needs. The Right Financing Options. Independent bank financing facilitation for individuals and businesses in Greater Cairo, Egypt.",
    type: "website",
    locale: "en_EG",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Money Makers Egypt",
  description:
    "Independent bank-loan facilitation and documentation advisory partner in Cairo, Egypt serving B2C individuals and B2B companies. Not a bank or direct lender.",
  areaServed: "EG",
  email: "info@moneymakerseg.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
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
      dir="ltr"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${amiri.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#060605] text-[#F5F1E6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AtelierProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <AtelierNavbar />
              <main className="relative">
                <PageTransition>{children}</PageTransition>
              </main>
              <OriginalFooter />
              <MobileConciergeDock />
              <GuidedJourneyModal />
              <AtelierCaseModal />
              <AtelierCallbackModal />
            </SmoothScrollProvider>
          </MotionProvider>
        </AtelierProvider>
      </body>
    </html>
  );
}
