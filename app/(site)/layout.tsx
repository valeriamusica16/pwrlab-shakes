import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TopBanner } from "@/components/site/top-banner";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
