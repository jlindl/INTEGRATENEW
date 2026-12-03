"use client";

/**
 * TypedNote: the /trades thank you message, typed out like a text from Jack
 * so people actually read it. A short "typing" pause, then each line types
 * at reading pace, with a beat at every full stop. Screen readers get the
 * whole message at once; reduced motion shows it straight away.
 */
import { useEffect, useMemo, useState } from "react";

const CHAR_MS = 34;
const PAUSE_MS: Record<string, number> = { ".": 520, ",": 220, "\n": 650 };

export function TypedNote({ lines, highlight, sign }: { lines: string[]; highlight?: string; sign?: string }) {
  const [reduce] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const full = useMemo(() => lines.join("\n"), [lines]);
  const [typing, setTyping] = useState(!reduce);
  const [count, setCount] = useState(reduce ? full.length : 0);
  const done = count >= full.length;

  useEffect(() => {
    if (reduce) {
      setTyping(false);
      setCount(full.length);
      return;
    }
    let i = 0;
    let t: number;
    const step = () => {
      i += 1;
      setCount(i);
      if (i >= full.length) return;
      const ch = full[i - 1];
      t = window.setTimeout(step, PAUSE_MS[ch] ?? CHAR_MS);
    };
    t = window.setTimeout(() => {
      setTyping(false);
      step();
    }, 1100);
    return () => window.clearTimeout(t);
  }, [full, reduce]);

  const shown = full.slice(0, count);

  const render = (text: string) => {
    if (!highlight || !text.includes(highlight)) return text;
    const [a, ...b] = text.split(highlight);
    return (
      <>
        {a}
        <span className="whitespace-nowrap font-medium text-ink">{highlight}</span>
        {b.join(highlight)}
      </>
    );
  };

  return (
    <div>
      <p className="sr-only" role="status">
        {full} {sign}
      </p>
      <div aria-hidden="true" className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display-tuned text-[1rem] font-medium text-paper">
          J
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.8rem] font-medium text-ink-3">{typing ? "Jack is typing…" : "Jack"}</p>
          {typing ? (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-ink/[0.06] px-4 py-3.5">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-ink-3" style={{ animationDelay: `${d * 140}ms` }} />
              ))}
            </div>
          ) : (
            <div className="mt-2 rounded-2xl rounded-tl-md bg-ink/[0.06] px-4 py-3.5">
              {shown.split("\n").map((line, i, arr) => (
                <p key={i} className={`font-display-tuned text-[1.22rem] leading-[1.4] text-ink ${i ? "mt-2.5" : ""}`}>
                  {render(line)}
                  {i === arr.length - 1 && !done ? (
                    <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-ink" />
                  ) : null}
                </p>
              ))}
            </div>
          )}
          {done && sign ? <p className="mt-3 pl-1 text-[0.95rem] text-ink-2 transition-opacity duration-700">{sign}</p> : null}
        </div>
      </div>
    </div>
  );
}
