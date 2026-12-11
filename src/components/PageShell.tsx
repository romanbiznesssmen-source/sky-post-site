import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";

export function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="subpage">{children}</main>
      <Footer />
    </>
  );
}
