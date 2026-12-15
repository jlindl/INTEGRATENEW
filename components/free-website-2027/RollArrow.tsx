/** An arrow that rolls away and is replaced on hover (CSS in app/free-website/free-website.css). */
export function RollArrow({ char = "→", up = false }: { char?: string; up?: boolean }) {
  return (
    <span aria-hidden="true" className={`fw-roll ${up ? "fw-roll--up" : ""}`}>
      <span>{char}</span>
      <span>{char}</span>
    </span>
  );
}
