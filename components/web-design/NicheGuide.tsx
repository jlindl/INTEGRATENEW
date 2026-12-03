/**
 * NicheGuide: the long-form, search-facing write-up on a niche page (copy in
 * lib/nicheGuides.ts). Sits between the design write-up and the FAQ, in the
 * same dark /web-design styling. Links in the copy are written [text](/path).
 */
import Link from "next/link";
import { Fragment } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { NicheGuide as Guide } from "@/lib/nicheGuides";

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function Rich({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(<Fragment key={`t${i}`}>{text.slice(last, i)}</Fragment>);
    out.push(
      <Link key={`l${i}`} href={m[2]} className="text-ivory underline underline-offset-4 hover:text-halo">
        {m[1]}
      </Link>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key="end">{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

/** Plain text of a guide paragraph (links flattened), for schema. */
export function plainGuideText(text: string): string {
  return text.replace(LINK, "$1");
}

export function NicheGuide({ guide }: { guide: Guide }) {
  return (
    <section aria-labelledby="niche-guide-heading" className="container-x border-t border-graphite py-20 md:py-28">
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <p className="eyebrow text-halo-dim">The guide</p>
          <h2
            id="niche-guide-heading"
            className="mt-4 font-display-tuned text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight text-ivory"
          >
            {guide.heading}
          </h2>
          {guide.intro.map((p) => (
            <p key={p} className="mt-5 text-[1.05rem] leading-relaxed text-mist">
              <Rich text={p} />
            </p>
          ))}
        </Reveal>

        {guide.sections.map((s) => (
          <Reveal key={s.title} className="mt-14">
            <h3 className="font-display-tuned text-[clamp(1.3rem,2.2vw,1.7rem)] font-medium leading-snug text-ivory">
              {s.title}
            </h3>
            {s.paras.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-mist">
                <Rich text={p} />
              </p>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
