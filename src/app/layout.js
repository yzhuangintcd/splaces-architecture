import { ReactLenis } from "lenis/react";
import "./globals.css";

export const metadata = {
  title: "SPLACES Architecture Studio",
  description: "The partner to bring your dream into reality.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <ReactLenis root>
        <body className="min-h-full bg-stone-50 font-sans text-stone-900 antialiased">
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}
