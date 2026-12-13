import GlobalProvider from "@/components/Application/GlobalProvider";
import "./globals.css";
import { hindSiliguri, kohinoorBangla } from "@/lib/fonts";
import { siteUrl } from "@/lib/seo";

export const generateMetadata = async () => {
  try {
    const baseUrl = siteUrl;
    const imageBaseUrl = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL || baseUrl).replace(/\/$/, "");
    const siteTitle = "ক্ষুদে বিজ্ঞানী | বিজ্ঞানের সহজ পাঠ";
    const description = "ক্ষুদে বিজ্ঞানী—বাংলা ভাষায় বিজ্ঞান, প্রযুক্তি, উদ্ভাবন ও জ্ঞানচর্চার নির্ভরযোগ্য প্ল্যাটফর্ম।";
    const iconUrl = `${imageBaseUrl || baseUrl}/favicon.png`;

    return {
      metadataBase: new URL(siteUrl),
      title: siteTitle,
      description,

      keywords: ["ক্ষুদে বিজ্ঞানী", "বাংলা বিজ্ঞান", "বিজ্ঞান বিষয়ক লেখা", "বিজ্ঞান ও প্রযুক্তি", "বিজ্ঞান শিক্ষা"],

      creator: "ক্ষুদে বিজ্ঞানী",

      icons: {
        icon: iconUrl,
      },

      alternates: { canonical: "/" },
      openGraph: {
        title: siteTitle,
        description,
        url: baseUrl,
        siteName: "ক্ষুদে বিজ্ঞানী",
        images: [
          {
            url: `${imageBaseUrl}/logo2.png`,
            alt: siteTitle,
          },
        ],
        locale: "bn_BD",
        type: "website",
      },

      twitter: {
        card: "summary_large_image",
        title: siteTitle,
        description,
        images: [`${imageBaseUrl}/logo2.png`],
      },

      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  } catch (error) {
    return {
      title: "ক্ষুদে বিজ্ঞানী | বিজ্ঞানের সহজ পাঠ",
      description: "বাংলা ভাষায় বিজ্ঞান, প্রযুক্তি ও উদ্ভাবনের জ্ঞানভিত্তিক প্ল্যাটফর্ম।",
    };
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={` 
                ${kohinoorBangla.variable}
                ${hindSiliguri.variable}
                antialiased
              `}
        suppressHydrationWarning
      >
        <GlobalProvider suppressHydrationWarning>{children}</GlobalProvider>
      </body>
    </html>
  );
}
