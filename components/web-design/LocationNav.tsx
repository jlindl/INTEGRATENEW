/**
 * LocationNav: the header on the light /web-design/<place> pages. Same
 * "Integrate Web Design" lockup and links as the dark portfolio nav, so every
 * route goes back into the web design section (work, studio, contact), not the
 * main agency site.
 */
import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";

const LINKS = [
  { label: "Work", href: "/web-design#work" },
  { label: "About", href: "/web-design#studio" },
  { label: "Contact", href: "#contact" },
];

export function LocationNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="container-x flex items-center justify-between py-5" aria-label="Main">
        <Link href="/web-design" className="flex items-center gap-2.5" aria-label="Integrate Web Design, home">
          <LogoMark className="h-7 w-7" />
          <span className="text-[1.15rem] font-semibold tracking-tight text-ink sm:text-[1.25rem]">Integrate Web Design</span>
        </Link>

        <div className="flex items-center gap-6 md:gap-9">
          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[0.95rem] text-ink-2 transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/web-design#work"
            className="rounded-full bg-ink px-5 py-2.5 text-[0.85rem] font-medium text-paper transition-opacity hover:opacity-85"
          >
            See our work
          </Link>
        </div>
      </nav>
    </header>
  );
}
