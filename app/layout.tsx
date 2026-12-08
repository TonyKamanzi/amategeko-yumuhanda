import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import PwaRegister from "@/components/PwaRegister";
import {
  SITE_DEFAULT_TITLE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE_TEMPLATE,
  SITE_URL,
} from "@/lib/seo";
import { TEXT_SIZE_STYLES } from "@/lib/text-size";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_DEFAULT_TITLE,
    template: SITE_TITLE_TEMPLATE,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  manifest: "/manifest.webmanifest",
  applicationName: SITE_NAME,
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: SITE_DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "rw_RW",
    alternateLocale: ["en_RW"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

// Next.js 14+ requires theme colours in the viewport export, not metadata.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#00a3e0" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1220" },
  ],
};

/**
 * Applies the persisted theme and text size before first paint so users never
 * see a flash of the wrong colors or font size.
 */
const appInitScript = `
try {
  var storedTheme = localStorage.getItem("quiz-theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if ((storedTheme && storedTheme === "dark") || (!storedTheme && prefersDark)) {
    document.documentElement.classList.add("dark");
  }
  var storedSize = localStorage.getItem("quiz-text-size");
  var sizeStyles = ${JSON.stringify(TEXT_SIZE_STYLES)};
  if (storedSize === "large" || storedSize === "xlarge") {
    document.documentElement.dataset.textSize = storedSize;
    document.documentElement.style.fontSize = sizeStyles[storedSize];
  }
} catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="rw"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: appInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <PwaRegister />
      </body>
    </html>
  );
}
