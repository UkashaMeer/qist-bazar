import { Header } from "@/components/Header/Header";
import "./globals.css";
import { Work_Sans } from "next/font/google"
import { InstallPrompt } from "./components/PWA/InstallPrompt";
import { OfflineIndicator } from "./components/PWA/OfflineIndicator";
import { UpdatePrompt } from "./components/PWA/UpdatePrompt";

const WorkSans = Work_Sans({
  subsets: ["latin"],
})

export const metadata = {
  title: "Qist Bazaar - Buy Digital Items in Installment",
  description: "Buy Digital Items in Installment - Your trusted marketplace for digital products with flexible payment options",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Qist Bazaar",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
  },
};

export const viewport = {
  themeColor: "#1D34A5",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

import { CartProvider } from "@/context/CartContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* PWA Meta Tags */}
        <meta name="application-name" content="Qist Bazaar" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Qist Bazaar" />
        <meta name="description" content="Buy Digital Items in Installment - Your trusted marketplace for digital products with flexible payment options" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#1D34A5" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#1D34A5" />
        
        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="167x167" href="/icons/icon-192x192.png" />
        
        {/* Safari Pinned Tab */}
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#1D34A5" />
        
        {/* Shortcut Icons */}
        <link rel="shortcut icon" href="/favicon.ico" />
        
        {/* Microsoft Tile Images */}
        <meta name="msapplication-square70x70logo" content="/icons/icon-192x192.png" />
        <meta name="msapplication-square150x150logo" content="/icons/icon-192x192.png" />
        <meta name="msapplication-wide310x150logo" content="/icons/icon-512x512.png" />
        <meta name="msapplication-square310x310logo" content="/icons/icon-512x512.png" />
      </head>
      <body className={`${WorkSans.className}`}>
        <CartProvider>
          <Header />
          {children}
          <InstallPrompt />
          <OfflineIndicator />
          <UpdatePrompt />
        </CartProvider>
      </body>
    </html>
  );
}
