import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteDotField } from "@/components/SiteDotField";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "VGNet Lab — Decentralized AI, Edge Intelligence & Networks | IISER TVM",
  description:
    "VGNet Lab at the School of Data Science, IISER Thiruvananthapuram — research in Decentralized AI, Edge AI, 6G Networks, Security, Lightweight Models, Self-Learning AI, and Segmentation.",
  keywords: [
    "VGNet Lab",
    "IISER Thiruvananthapuram",
    "Decentralized AI",
    "Federated Learning",
    "Edge AI",
    "6G Networks",
    "Lightweight Models",
    "Dr. Mainak Adhikari",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col pt-24">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Header />
          <SiteDotField />
          <main className="flex-grow relative z-10">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
