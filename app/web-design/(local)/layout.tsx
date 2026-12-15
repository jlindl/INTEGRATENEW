import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";

/**
 * Location pages (/web-design/wigan and so on) read like blog posts, so they
 * use the main site's light theme, nav and footer, the same as /blog. The
 * dark /web-design portfolio and trade pages keep their own layouts.
 */
export default function WebDesignLocationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
