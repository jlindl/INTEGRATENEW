import { LocationNav } from "@/components/web-design/LocationNav";
import { WebDesignFooter } from "@/components/web-design/WebDesignFooter";

/**
 * Location pages (/web-design/wigan and so on) read like blog posts, in the
 * light theme, but belong to Integrate Web Design: its header and its footer,
 * so every route leads back into the web design section and the portfolio.
 */
export default function WebDesignLocationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <LocationNav />
      <main id="main">{children}</main>
      <WebDesignFooter />
    </>
  );
}
