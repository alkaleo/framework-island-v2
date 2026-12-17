import type { Metadata } from "next";
import Script from "next/script";
import { Poppins, Lexend, Newsreader, Instrument_Serif } from "next/font/google";
import { ChatGptPixelPageView } from "@/components/chatgpt-pixel-page-view";
import { MetaPixelPageView } from "@/components/meta-pixel-page-view";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import PostHogPageView from "@/components/posthog-page-view";
import TypePreview from "@/components/type-preview";
import "./globals.css";

const compact = Instrument_Serif({ variable: "--font-compact", weight: "400", subsets: ["latin"] });
const reader = Newsreader({ variable: "--font-reader", weight: "400", subsets: ["latin"] });

const poppins = Poppins({
  variable: "--font-pop",
  weight: "500",
  subsets: ["latin"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frameworkisland.com"),
  title: {
    default: "Framework Island",
    template: "%s — Framework Island",
  },
  description:
    "Venture studio building AI-powered companies on a shared infrastructure of technology, frameworks, and culture.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://frameworkisland.com",
    siteName: "Framework Island",
    title: "Framework Island",
    description:
      "Venture studio building AI-powered companies on a shared infrastructure of technology, frameworks, and culture.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Framework Island — venture studio building AI-powered companies on shared infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Framework Island",
    description:
      "Venture studio building AI-powered companies on a shared infrastructure of technology, frameworks, and culture.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://frameworkisland.com/#organization",
      name: "Framework Island",
      url: "https://frameworkisland.com",
      logo: {
        "@type": "ImageObject",
        url: "https://frameworkisland.com/logo.svg",
      },
      description:
        "Venture studio building AI-powered companies on a shared infrastructure of technology, frameworks, and culture.",
      sameAs: ["https://www.linkedin.com/company/framework-island/"],
    },
    {
      "@type": "WebSite",
      "@id": "https://frameworkisland.com/#website",
      url: "https://frameworkisland.com",
      name: "Framework Island",
      publisher: { "@id": "https://frameworkisland.com/#organization" },
    },
    {
      "@type": "Service",
      "@id": "https://frameworkisland.com/groundwork/#service",
      name: "Groundwork",
      serviceType: "AI implementation and operational infrastructure",
      description:
        "AI-native systems that combine proven infrastructure with custom software to help founder-led companies work smarter and scale faster.",
      provider: { "@id": "https://frameworkisland.com/#organization" },
      areaServed: "Worldwide",
      audience: {
        "@type": "Audience",
        audienceType: "Founder-led, operationally complex companies",
      },
      url: "https://frameworkisland.com/groundwork",
    },
  ],
};

const META_PIXEL_ID = "1751071939444460"
const LINKEDIN_PARTNER_ID = "9736490"
const CHATGPT_PIXEL_ID = "RVp3t9dkr7frDvwbcPcdDr"
const GTM_CONTAINER_ID = "GTM-TRKPN265"
const FACEBOOK_APP_ID = "1671368667677370"
const FACEBOOK_SDK_VERSION = "v21.0"

const facebookSdkInitScript = `
window.fbAsyncInit = function() {
  FB.init({
    appId      : '${FACEBOOK_APP_ID}',
    cookie     : true,
    xfbml      : true,
    version    : '${FACEBOOK_SDK_VERSION}'
  });

  FB.AppEvents.logPageView();
};
`.trim()

const gtmScript = `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');
`.trim()

const chatgptPixelScript = `
!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
oaiq("init",{pixelId:"${CHATGPT_PIXEL_ID}",debug:true});
oaiq("measure","page_viewed",{type:"contents",contents:[{id:location.pathname||"/",name:document.title,content_type:"page"}]});
`.trim()

const linkedinInsightScript = `
_linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
(function(l) {
if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}
var s = document.getElementsByTagName("script")[0];
var b = document.createElement("script");
b.type = "text/javascript";b.async = true;
b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b, s);})(window.lintrk);
`.trim()

const metaPixelScript = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`.trim()

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${poppins.variable} ${compact.variable} ${reader.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{ __html: gtmScript }}
        />
        {/* End Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{ __html: chatgptPixelScript }}
        />
        <Script id="meta-pixel" strategy="beforeInteractive">
          {metaPixelScript}
        </Script>
        <noscript>
          {/* Meta Pixel fallback for browsers with JavaScript disabled */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <script
          dangerouslySetInnerHTML={{ __html: facebookSdkInitScript }}
        />
        <Script
          src="https://connect.facebook.net/en_US/sdk.js"
          strategy="afterInteractive"
        />
        <PostHogProvider>
          <PostHogPageView />
          <MetaPixelPageView />
          <ChatGptPixelPageView />
          {children}
        <TypePreview />
        </PostHogProvider>
        <Script
          id="hs-script-loader"
          src="//js.hs-scripts.com/43199990.js"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{ __html: linkedinInsightScript }}
        />
        <noscript>
          {/* LinkedIn Insight Tag fallback for browsers with JavaScript disabled */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            alt=""
            src={`https://px.ads.linkedin.com/collect/?pid=${LINKEDIN_PARTNER_ID}&fmt=gif`}
          />
        </noscript>
      </body>
    </html>
  );
}
