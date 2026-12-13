import localFont from "next/font/local";
export const kohinoorBangla = localFont({
  src: [
    {
      path: "../public/font/KohinoorBangla-Regular.otf",
    },
  ],
  variable: "--font-kohinoor-bangla",
  display: "swap",
});

export const hindSiliguri= localFont({
  src: [
    {
      path: "../public/font/HindSiliguri-Regular.ttf",
    },
  ],
  variable: "--font-hindSiliguri",
  display: "swap",
});
