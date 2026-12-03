"use client";

/**
 * TradesHero: the first screen of /trades, the VSL and the quiz form.
 *
 * On phones the video docks: as soon as someone taps into the form, the video
 * shrinks and pins to the top of the screen, still playing, with the quiz
 * progress beside it, and the form runs underneath. It is the same <video>
 * element the whole time (only its wrapper changes size), so it never
 * restarts or pauses. Once the form is done it lets go and scrolls away with
 * the page. On desktop the video and form sit side by side as before.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { AdVideo } from "@/components/trades/AdVideo";
import { TradesQuizForm, type QuizStage } from "@/components/trades/TradesQuizForm";

const isPhone = () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;

export function TradesHero({ videoSrc, poster }: { videoSrc?: string; poster?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState<QuizStage>("contact");
  const [step, setStep] = useState({ n: 0, total: 1 });
  const [focused, setFocused] = useState(false);

  const docked = !!videoSrc && stage !== "done" && (stage === "quiz" || focused);

  const onProgress = useCallback((s: QuizStage, n: number, total: number) => {
    setStage(s);
    setStep({ n, total });
  }, []);
  const onFocusField = useCallback(() => setFocused(true), []);

  // Each new question: bring the form back up under the docked video if they've scrolled.
  useEffect(() => {
    if (step.n === 0 || !isPhone()) return;
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < -8) window.scrollBy({ top, behavior: "smooth" });
  }, [step.n]);

  // Done: the video lets go, so bring the typed note to the top of the screen.
  useEffect(() => {
    if (stage !== "done" || !isPhone()) return;
    const t = window.setTimeout(() => document.getElementById("get-started")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return () => window.clearTimeout(t);
  }, [stage]);

  return (
    <section ref={sectionRef} aria-label="Get started" className="relative mx-auto max-w-6xl px-3 pb-12 pt-3 sm:px-8 sm:pt-8 lg:pb-16">
      <div className={`grid items-start gap-3 sm:gap-6 ${videoSrc ? "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10" : "mx-auto max-w-md"}`}>
        {videoSrc ? (
          <div
            className={`z-30 transition-[padding,background-color] duration-300 lg:static lg:m-0 lg:bg-transparent lg:p-0 ${
              docked ? "sticky top-0 -mx-3 bg-paper/95 px-3 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-md sm:-mx-8 sm:px-8" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`shrink-0 transition-[width] duration-500 ease-out lg:w-full ${docked ? "w-[58%]" : "w-full"}`}>
                <AdVideo src={videoSrc} poster={poster} compact={docked} />
              </div>
              {docked ? (
                <div className="min-w-0 flex-1 lg:hidden" aria-hidden="true">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">Still playing</p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-ink-2">Keep watching while you fill it in.</p>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
        {/* On desktop the form stays in view while the visitor scrolls past the video. */}
        <div id="get-started" className="scroll-mt-4 lg:sticky lg:top-6">
          <TradesQuizForm onProgress={onProgress} onFocusField={onFocusField} />
        </div>
      </div>
    </section>
  );
}
