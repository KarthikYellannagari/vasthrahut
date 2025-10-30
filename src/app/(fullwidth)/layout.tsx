import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import { notFound } from "next/navigation";

export default function FullWidthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
