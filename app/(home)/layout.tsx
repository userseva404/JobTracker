import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { Container } from "@/components/layout/Container";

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
      <main className="pt-[125px] flex-1 flex">
        <Container className="max-w-[1050px]">{children}</Container>
      </main>
    </>
  );
}
