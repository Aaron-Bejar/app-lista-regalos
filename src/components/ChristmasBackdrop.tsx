import type { CSSProperties } from "react";

interface ParticleConfig {
  id: number;
  left: string;
  size: number;
  kind: "ivory" | "gold";
  fallDuration: string;
  fallDelay: string;
  driftX: string;
  twinkleDuration?: string;
  twinkleDelay?: string;
  staticTop: string;
}

const PARTICLES: readonly ParticleConfig[] = [
  { id: 1, left: "5%", size: 4, kind: "ivory", fallDuration: "19s", fallDelay: "-4s", driftX: "14px", staticTop: "14%" },
  { id: 2, left: "11%", size: 3, kind: "gold", fallDuration: "24s", fallDelay: "-11s", driftX: "-12px", twinkleDuration: "4.2s", twinkleDelay: "-1s", staticTop: "28%" },
  { id: 3, left: "18%", size: 5, kind: "ivory", fallDuration: "22s", fallDelay: "-16s", driftX: "18px", staticTop: "62%" },
  { id: 4, left: "24%", size: 3, kind: "ivory", fallDuration: "17s", fallDelay: "-7s", driftX: "-10px", staticTop: "41%" },
  { id: 5, left: "31%", size: 3.5, kind: "gold", fallDuration: "26s", fallDelay: "-19s", driftX: "16px", twinkleDuration: "5.1s", twinkleDelay: "-2.5s", staticTop: "18%" },
  { id: 6, left: "38%", size: 4.5, kind: "ivory", fallDuration: "21s", fallDelay: "-2s", driftX: "-16px", staticTop: "77%" },
  { id: 7, left: "44%", size: 3, kind: "ivory", fallDuration: "18s", fallDelay: "-13s", driftX: "12px", staticTop: "33%" },
  { id: 8, left: "51%", size: 3, kind: "gold", fallDuration: "25s", fallDelay: "-8s", driftX: "-14px", twinkleDuration: "3.8s", twinkleDelay: "-0.8s", staticTop: "12%" },
  { id: 9, left: "57%", size: 5, kind: "ivory", fallDuration: "23s", fallDelay: "-21s", driftX: "15px", staticTop: "54%" },
  { id: 10, left: "63%", size: 3.5, kind: "ivory", fallDuration: "16s", fallDelay: "-5s", driftX: "-12px", staticTop: "82%" },
  { id: 11, left: "69%", size: 3.5, kind: "gold", fallDuration: "27s", fallDelay: "-14s", driftX: "18px", twinkleDuration: "4.8s", twinkleDelay: "-3.1s", staticTop: "24%" },
  { id: 12, left: "75%", size: 4, kind: "ivory", fallDuration: "20s", fallDelay: "-9s", driftX: "-15px", staticTop: "47%" },
  { id: 13, left: "82%", size: 3, kind: "ivory", fallDuration: "18s", fallDelay: "-17s", driftX: "11px", staticTop: "69%" },
  { id: 14, left: "88%", size: 3, kind: "gold", fallDuration: "23s", fallDelay: "-3s", driftX: "-13px", twinkleDuration: "4.4s", twinkleDelay: "-1.9s", staticTop: "19%" },
  { id: 15, left: "94%", size: 4.5, kind: "ivory", fallDuration: "21s", fallDelay: "-12s", driftX: "14px", staticTop: "38%" },
  { id: 16, left: "15%", size: 2.5, kind: "gold", fallDuration: "28s", fallDelay: "-23s", driftX: "10px", twinkleDuration: "5.4s", twinkleDelay: "-2.2s", staticTop: "85%" },
  { id: 17, left: "48%", size: 4, kind: "ivory", fallDuration: "24s", fallDelay: "-15s", driftX: "-14px", staticTop: "72%" },
  { id: 18, left: "79%", size: 2.5, kind: "gold", fallDuration: "26s", fallDelay: "-6s", driftX: "12px", twinkleDuration: "4.0s", twinkleDelay: "-1.4s", staticTop: "90%" },
];

export function ChristmasBackdrop() {
  return (
    <>
      <div className="christmas-ambient-glows" aria-hidden="true" />
      <div className="christmas-particles-layer" aria-hidden="true">
        {PARTICLES.map((particle) => {
          const style: CSSProperties & Record<string, string> = {
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            "--fall-duration": particle.fallDuration,
            "--fall-delay": particle.fallDelay,
            "--drift-x": particle.driftX,
            "--static-top": particle.staticTop,
          };

          if (particle.twinkleDuration) {
            style["--twinkle-duration"] = particle.twinkleDuration;
          }
          if (particle.twinkleDelay) {
            style["--twinkle-delay"] = particle.twinkleDelay;
          }

          return (
            <span
              key={particle.id}
              className={`christmas-particle ${
                particle.kind === "gold"
                  ? "christmas-particle--gold"
                  : "christmas-particle--ivory"
              }`}
              style={style}
            />
          );
        })}
      </div>
    </>
  );
}
