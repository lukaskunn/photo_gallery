import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/css/globals.css";
import { Header, Footer, BackToTopButton } from "@/components";


const gloockFont = localFont({
  variable: "--font-gloock",
  src: [
    {
      path: "../../public/assets/fonts/gloock/Gloock-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ]
})

const aksharFont = localFont({
  variable: "--font-akshar",
  src: [
    {
      path: "../../public/assets/fonts/akshar/Akshar-VariableFont_wght.ttf",
      weight: "100 700",
      style: "normal",
    },
  ]
})

const robotoMonoFont = localFont({
  variable: "--font-roboto-mono",
  src: [
    {
      path: "../../public/assets/fonts/roboto-mono/RobotoMono-Italic-VariableFont_wght.ttf",
      weight: "100 700",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/roboto-mono/RobotoMono-VariableFont_wght.ttf",
      weight: "100 700",
      style: "normal",
    }
  ]
})

const robotoFont = localFont({
  variable: "--font-roboto",
  src: [
    {
      path: "../../public/assets/fonts/roboto/Roboto-VariableFont_wdth,wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/roboto/Roboto-Italic-VariableFont_wdth,wght.ttf",
      weight: "100 900",
      style: "italic",
    }
  ]
})


export const metadata: Metadata = {
  title: "Photo Gallery | A Collection of Captured Moments",
  description: "Explore a stunning collection of photographs organized by collections and years. A beautifully designed photo gallery showcasing captured moments.",
  keywords: ["photo gallery", "photography", "images", "collection", "portfolio"],
  openGraph: {
    title: "Photo Gallery",
    description: "A stunning collection of captured moments",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${gloockFont.variable} ${aksharFont.variable} ${robotoMonoFont.variable} ${robotoFont.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <BackToTopButton />
      </body>
    </html>
  );
}
