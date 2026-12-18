import { useRef } from "react";
import { palettes } from "./FestivalEffects";
const shapes = {
  ripple: {
    border: "2px solid currentColor",
    borderRadius: "50%",
    width: 28,
    height: 9,
    background: "transparent",
  },
  petal: { borderRadius: "80% 0 80% 0", height: 7, width: 12 },
  star: {
    clipPath:
      "polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)",
    height: 15,
    width: 15,
  },
  kite: {
    clipPath: "polygon(50% 0,100% 42%,50% 100%,0 42%)",
    height: 16,
    width: 12,
  },
  powder: { borderRadius: "50%", filter: "blur(2px)", width: 16, height: 16 },
  spark: { width: 3, height: 11, borderRadius: 4 },
  ribbon: { width: 5, height: 12, borderRadius: 1 },
  leaf: { borderRadius: "100% 0", width: 15, height: 8 },
  snow: { borderRadius: "50%", width: 6, height: 6 },
};
const styles = {
  monsoon: "ripple",
  spring: "petal",
  autumn: "leaf",
  flowers: "petal",
  lotus: "petal",
  leaves: "leaf",
  holi: "powder",
  embers: "spark",
  diwali: "spark",
  lamps: "spark",
  kites: "kite",
  tricolour: "ribbon",
  threads: "ribbon",
  red: "ribbon",
  winter: "snow",
  advent: "snow",
  christmas: "snow",
};
const overrides = {
  onam: "ripple",
  chhath: "ripple",
  cheti: "ripple",
  saptami: "ripple",
  pongal: "leaf",
  ugadi: "leaf",
  vasant: "petal",
  durga: "petal",
  dol: "petal",
  navratri: "ribbon",
  vaisakhi: "leaf",
  dussehra: "spark",
  bhai: "petal",
  rakhi: "star",
};
const particles = Object.fromEntries(
  Object.entries(shapes).map(([name, shape]) => [
    name,
    { ...shape, width: shape.width + "px", height: shape.height + "px" },
  ]),
);
export default function Reactions({
  scene,
  effect,
  dark,
  children,
  interactive,
}) {
  const layer = useRef(null),
    last = useRef(-Infinity);
  function scatter(e) {
    const host = layer.current,
      tap = e.type === "pointerdown";
    if (
      !host ||
      !host.animate ||
      !e.isPrimary ||
      document.hidden ||
      (!tap && e.pointerType === "touch") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const now = performance.now();
    if (now - last.current < (tap ? 30 : 72)) return;
    last.current = now;
    const rect = host.getBoundingClientRect();
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    const kind = overrides[scene] || styles[effect] || "star";
    const ripple = kind === "ripple";
    const colors = ripple
      ? dark
        ? ["#acf6ff", "#fff"]
        : ["#e3fbff", "#00778c"]
      : palettes[effect] || ["#ffffff", "#99d8ff"];
    const burst = scene === "newyear" || scene === "diwali";
    const count = ripple ? (tap ? 3 : 1) : tap ? 12 : 4;
    const cap = rect.width < 600 ? 24 : 44;
    for (let i = 0; i < count; i++) {
      if (host.childElementCount >= cap) host.firstChild.remove();
      const dot = document.createElement("i");
      const color = colors[i % colors.length];
      const angle = burst
        ? (2 * Math.PI * i) / count + Math.random() * 0.4
        : Math.random() * 2.4 - 1.2;
      const distance = (tap ? 78 : 45) * (0.5 + Math.random() * 0.55);
      const dx = Math.sin(angle) * distance,
        dy = -Math.cos(angle) * distance;
      Object.assign(dot.style, {
        position: "absolute",
        left: x + "px",
        top: y + "px",
        color,
        background: color,
        boxShadow: dark ? "0 0 6px currentColor" : "0 1px 2px #12255266",
        ...particles[kind],
      });
      host.appendChild(dot);
      const path = ripple
        ? [
            { transform: "translate(-50%,-50%) scale(.25)", opacity: 0 },
            { opacity: 1, offset: 0.18 },
            { transform: "translate(-50%,-50%) scale(3.6)", opacity: 0 },
          ]
        : [
            { transform: "translate(-50%,-50%) scale(.4)", opacity: 0.95 },
            {
              transform:
                "translate(" +
                dx * 0.65 +
                "px," +
                dy * 0.85 +
                "px) rotate(" +
                angle +
                "rad)",
              opacity: 1,
              offset: 0.43,
            },
            {
              transform:
                "translate(" +
                dx +
                "px," +
                (dy + (burst ? 19 : 58)) +
                "px) rotate(" +
                (angle + 2) +
                "rad) scale(" +
                (kind === "powder" ? 2 : 0.5) +
                ")",
              opacity: 0,
            },
          ];
      const animation = dot.animate(path, {
        duration: 560 + Math.random() * 320,
        delay: ripple ? i * 110 : 0,
        fill: "both",
        easing: "ease-out",
      });
      animation.onfinish = animation.oncancel = () => dot.remove();
    }
  }
  if (!interactive) return children;
  return (
    <div
      style={{ position: "relative" }}
      onPointerMove={scatter}
      onPointerDown={scatter}
    >
      {children}
      <div
        key={scene}
        aria-hidden="true"
        data-reactions={scene}
        ref={layer}
        style={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          zIndex: 1,
        }}
      />
    </div>
  );
}
