import type { Metadata, Viewport } from "next";
import { pageMeta, shareImage, siteUrl } from "@/lib/seo";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import { AppChrome, AppLaunch } from "@/components/AppChrome";
import { Chat } from "@/components/Chat";
import { NoticeBar } from "@/components/NoticeBar";
import { PageMeta } from "@/components/PageMeta";
import { Footer, Header } from "@/components/Chrome";
import { HexField } from "@/components/HexField";
import { RegisterSw } from "@/components/RegisterSw";
import { SiteGate } from "@/components/SiteGate";
import { AuthProvider } from "@/lib/auth";
import { I18nProvider } from "@/lib/i18n";
import { OpsProvider } from "@/lib/ops";
import { CampusProvider } from "@/lib/campus-store";
import { DeskProvider } from "@/lib/desk-store";
import { PharmacyIntakeProvider } from "@/lib/pharmacy-intake-store";
import { CvProvider } from "@/lib/cv-store";
import { AtsProvider } from "@/lib/ats-store";
import { ShowcaseProvider } from "@/lib/showcase-store";
import { MandateProvider } from "@/lib/store";
import "./globals.css";
import "./editorial.css";
import "./polish.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
});

const latin = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-en",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMeta("/"),
  title: {
    default: "PSF-NNU | اتحاد طلاب الصيدلة",
    template: "%s",
  },
  openGraph: {
    ...pageMeta("/").openGraph,
    images: [shareImage],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, title: "اتحاد الصيدلة", statusBarStyle: "default" },
  applicationName: "PSF-NNU",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1E97EA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} ${latin.variable}`} suppressHydrationWarning>
      <body>
        <AppLaunch />
        <HexField />
        <div className="site-layer">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('psf-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t;var l=localStorage.getItem('psf-lang');if(l==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr'}else if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl'}}catch(e){}",
          }}
        />
        <I18nProvider>
          <AuthProvider>
          <MandateProvider>
            <OpsProvider>
              <ShowcaseProvider>
              <DeskProvider>
              <PharmacyIntakeProvider>
              <CvProvider>
              <AtsProvider>
              <CampusProvider>
                <SiteGate>
                  <PageMeta />
                  <Header />
                  <NoticeBar />
                  {children}
                  <Footer />
                  <Chat />
                  <AppChrome />
                  <RegisterSw />
                </SiteGate>
              </CampusProvider>
              </AtsProvider>
              </CvProvider>
              </PharmacyIntakeProvider>
              </DeskProvider>
              </ShowcaseProvider>
            </OpsProvider>
          </MandateProvider>
          </AuthProvider>
        </I18nProvider>
        </div>
      </body>
    </html>
  );
}
