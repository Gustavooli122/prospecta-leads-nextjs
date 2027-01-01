import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";



export const metadata = {
  title: "Fichilo Leads",
  description: "Ferramenta de leads",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-br"
      className={` h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
