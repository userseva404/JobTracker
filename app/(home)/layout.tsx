import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "JobTracker",
  description: "Track your job applications",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}
