import type { Metadata } from "next";
import Script from "next/script";
import { auth } from "@/auth";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { site } from "@/lib/data";
import "@/styles/next-adaptations.css";
import "@/styles/brand.css";
import "@/styles/cloud.css";
import "@/styles/vendor-platforms.css";
import "@/styles/cloudthat-layout.css";
import "@/styles/google-paths.css";
import "@/styles/azure-paths.css";
import "@/styles/aws-paths.css";
import "@/styles/finops-paths.css";
import "@/styles/alibaba-paths.css";
import "@/styles/chat.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  icons: {
    icon: [{ url: "/intelliafrica-logo.png", type: "image/png" }],
    shortcut: "/intelliafrica-logo.png",
    apple: "/intelliafrica-logo.png",
  },
  other: {
    "google-adsense-account": "ca-pub-7414525382831012",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const user = session?.user?.role
    ? {
        name: session.user.name ?? "",
        role: session.user.role,
      }
    : null;

  return (
    <html lang="en" style={{ colorScheme: "light dark" }}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-C0RSTS7LET"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-C0RSTS7LET');
          `}
        </Script>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7414525382831012"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/intelliafrica-logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/intelliafrica-logo.png" />
        <link
          href="https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900"
          rel="stylesheet"
        />
        <link href="/assets/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/fontawesome.css" rel="stylesheet" />
        <link href="/assets/css/templatemo-edu-meeting.css" rel="stylesheet" />
        <link href="/assets/css/owl.css" rel="stylesheet" />
      </head>
      <body className="ia-site">
        <SiteChrome user={user}>{children}</SiteChrome>
      </body>
    </html>
  );
}
