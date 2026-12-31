import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dotapp-official.vercel.app"),
  title: "DOT — Train. Fuel. Connect.",
  description:
    "Workouts, nutrition, and coaching—built for Personal, Coaches, and Gym Owners.",
  openGraph: {
    title: "DOT — Train. Fuel. Connect.",
    description:
      "Workouts, nutrition, and coaching—built for Personal, Coaches, and Gym Owners.",
    url: "https://dotapp-official.vercel.app",
    siteName: "DOT",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "DOT — Train. Fuel. Connect.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DOT — Train. Fuel. Connect.",
    description:
      "Workouts, nutrition, and coaching—built for Personal, Coaches, and Gym Owners.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F3F6FA] text-[#0F172A] selection:bg-[#0EA5E9]/15 selection:text-[#0F172A]"
      >
        {children}
      </body>
    </html>
  );
}
