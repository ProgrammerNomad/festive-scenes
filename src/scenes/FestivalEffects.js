import { useEffect, useRef } from "react";
import Sleigh from "./Sleigh";
import styles from "./Festival.module.css";

export const palettes = {
  spring: ["#ff7ca6", "#efa4ce", "#c68feb"],
  summer: ["#ffad21", "#ffdb77"],
  monsoon: ["#5ab9ec", "#518cd4"],
  autumn: ["#dd7334", "#ce9b31", "#ae462a"],
  tricolour: ["#ff8526", "#fafafa", "#15924b"],
  peace: ["#a3bdc6", "#f4edd8"],
  embers: ["#ff6333", "#ffb230"],
  kites: ["#f12c53", "#008dea", "#ffb91a"],
  gold: ["#ffb115", "#f57822"],
  moon: ["#e6b646", "#31b8ad"],
  holi: ["#f32386", "#8e46fa", "#00c9c5", "#ffbb00"],
  red: ["#eb3039", "#ffd665"],
  peacock: ["#1cac90", "#3e74d9", "#8b62e9"],
  lotus: ["#ed8eb0", "#ffbf89"],
  flowers: ["#ff9748", "#eb4372", "#fab80c"],
  leaves: ["#49a26b", "#a6bd45"],
  threads: ["#d52a53", "#ff9f25"],
  lights: ["#ffc85e", "#519cff"],
  lamps: ["#ffc85e", "#fb8530"],
  diwali: ["#ffab22", "#ffea7d", "#ff562d"],
  newyear: ["#ffd456", "#ffc69e", "#60cfff", "#ea83ff"],
};
const tau = 2 * Math.PI;
const random = Math.random;

function fireworks(ctx, w, h, colors, compact) {
  // Precompute each shell once, then use drag and gravity to curve the trails.
  const scale = Math.min(w * 0.36, h * 0.34);
  const count = compact ? 65 : 125;
  // One cached halo per colour avoids a blur filter on every ember.
  const halos = new Map(
    colors.map((color) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 24;
      const brush = sprite.getContext("2d");
      const glow = brush.createRadialGradient(12, 12, 0, 12, 12, 12);
      glow.addColorStop(0, "#fff");
      glow.addColorStop(0.18, color);
      glow.addColorStop(1, color + "00");
      brush.fillStyle = glow;
      brush.fillRect(0, 0, 24, 24);
      return [color, sprite];
    }),
  );
  const shells = [0.23, 0.77, 0.49, 0.14, 0.86, 0.61, 0.35].map((x, i) => ({
    x: x * w,
    y: h * (0.27 + ((i * 7) % 5) * 0.085),
    start: i * 0.82,
    sparks: Array.from({ length: count }, (_, j) => {
      const angle = j * 2.4;
      const speed = scale * ((j % 5 === 0 ? 0.48 : 0.95) + 0.21 * random());
      return {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[(i + (j % 6 === 0 ? 1 : 0)) % colors.length],
        life: 1.1 + random() * 1.32,
      };
    }),
  }));
  return (t) => {
    ctx.lineCap = "round";
    for (const { x, y, start, sparks } of shells) {
      const age = t - start;
      if (age < 0 || age > 3.5) continue;
      if (age < 0.94) {
        const trail = (p) => y + (h - y) * Math.pow(1 - p, 1.65);
        for (let i = 0; i < 14; i++) {
          const p = age / 0.94 - i * 0.009;
          ctx.globalAlpha = 1 - i / 14;
          ctx.strokeStyle = i ? "#fba42c" : "#fff6d4";
          ctx.lineWidth = i ? 1.6 : 3;
          ctx.beginPath();
          ctx.moveTo(x + 11 * p, trail(p));
          ctx.lineTo(x + 11 * p - 1, trail(p - 0.012));
          ctx.stroke();
        }
        continue;
      }
      const a = age - 0.94;
      if (a < 0.23) {
        const glow = ctx.createRadialGradient(
          x + 11,
          y,
          0,
          x + 11,
          y,
          scale * 0.47,
        );
        glow.addColorStop(0, "#fff9db");
        glow.addColorStop(1, "#ffb32400");
        ctx.globalAlpha = 0.75 * (1 - a / 0.23);
        ctx.fillStyle = glow;
        ctx.fillRect(x - scale, y - scale, scale * 2, scale * 2);
      }
      const segments = compact ? 4 : 6;
      const path = Array.from({ length: segments + 1 }, (_, i) => {
        const age = Math.max(0, a - (i * 0.37) / segments);
        return {
          drag: 1 - Math.exp(-2.25 * age),
          drop: scale * 0.24 * age * age,
        };
      });
      for (const { vx, vy, color, life } of sparks) {
        if (a >= life) continue;
        const fade =
          Math.min(1, (life - a) * 1.55) *
          (0.82 + 0.18 * Math.sin(vx + a * 22));
        ctx.strokeStyle = color;
        for (let k = 0; k < segments; k++) {
          const p = path[k],
            q = path[k + 1];
          if (!p.drag) break;
          ctx.globalAlpha = fade * (1 - k / segments) ** 2;
          ctx.lineWidth = (compact ? 1.8 : 2.4) * (1 - k / segments);
          ctx.beginPath();
          ctx.moveTo(x + 11 + vx * p.drag, y + vy * p.drag + p.drop);
          ctx.lineTo(x + 11 + vx * q.drag, y + vy * q.drag + q.drop);
          ctx.stroke();
        }
        ctx.globalAlpha = fade;
        const r = compact ? 5 : 8;
        ctx.drawImage(
          halos.get(color),
          x + 11 + vx * path[0].drag - r,
          y + vy * path[0].drag + path[0].drop - r,
          r * 2,
          r * 2,
        );
      }
    }
  };
}

function motifs(ctx, w, h, kind, colors, compact) {
  const floatUp = [
    "embers",
    "lamps",
    "summer",
    "moon",
    "diwali",
    "kites",
  ].includes(kind);
  const rain = kind === "monsoon";
  const particles = Array.from({ length: compact ? 17 : 35 }, (_, i) => ({
    x: random() * w,
    phase: random(),
    size: 3 + random() * 5,
    color: colors[i % colors.length],
  }));
  return (t) => {
    if (kind === "moon") {
      ctx.save();
      ctx.translate(w * 0.85, compact ? 104 : h * 0.19);
      if (compact) ctx.scale(0.58, 0.58);
      ctx.fillStyle = "#edb32e";
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0.25, 4.65);
      ctx.arc(11, -11, 27, 4.32, 0.88, true);
      ctx.fill();
      ctx.restore();
    }
    if (kind === "moon" || kind === "lamps" || kind === "diwali") {
      for (const pos of compact && kind === "moon" ? [0.96] : [0.075, 0.925]) {
        ctx.save();
        ctx.translate(w * pos, kind === "moon" ? 0 : h - 94);
        const zoom = compact ? (kind === "moon" ? 0.54 : 0.68) : 1;
        ctx.scale(zoom, zoom);
        ctx.fillStyle = "#fcb62c";
        ctx.strokeStyle = "#c98715";
        ctx.lineWidth = 2;
        if (kind === "moon") {
          ctx.rotate(Math.sin(t * 1.6 + pos) * 0.08);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, 150);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, 145);
          ctx.lineTo(21, 165);
          ctx.lineTo(15, 203);
          ctx.lineTo(0, 213);
          ctx.lineTo(-15, 203);
          ctx.lineTo(-21, 165);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#fffaac";
          ctx.fillRect(-8, 166, 16, 34);
          ctx.fillStyle = "#00756c";
          ctx.fillRect(-22, 161, 44, 5);
          ctx.fillRect(-17, 200, 34, 5);
        } else {
          ctx.shadowColor = "#ff9c13";
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(-18, -6, Math.sin(t * 6) * 4, -34);
          ctx.quadraticCurveTo(19, -7, 0, 0);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#b8391b";
          ctx.beginPath();
          ctx.ellipse(0, 0, 31, 18, 0, 0, Math.PI);
          ctx.fill();
          ctx.fillStyle = "#f7b229";
          ctx.fillRect(-32, -2, 64, 4);
        }
        ctx.restore();
      }
    }
    particles.forEach(({ x, phase, size: r, color }, i) => {
      const progress = (phase + t * (rain ? 0.56 : 0.066 + r * 0.008)) % 1;
      ctx.save();
      ctx.translate(
        x + Math.sin(t + phase * 20) * 28,
        (floatUp ? 1 - progress : progress) * (h + 60) - 30,
      );
      ctx.globalAlpha =
        (kind === "peace" ? 0.25 : 0.63) * Math.sin(progress * Math.PI);
      ctx.fillStyle = ctx.strokeStyle = color;
      ctx.rotate(rain ? 0.24 : Math.sin(phase * 15 + t) * 0.65);
      ctx.beginPath();
      if (rain) {
        ctx.fillRect(0, 0, 1.3, r * 3);
      } else if (kind === "kites" || kind === "threads") {
        ctx.scale(1.65, 1.65);
        ctx.moveTo(0, -r);
        ctx.lineTo(r, 0);
        ctx.lineTo(0, r * 1.4);
        ctx.lineTo(-r, 0);
        ctx.closePath();
        ctx.fill();
        ctx.moveTo(0, r);
        ctx.quadraticCurveTo(-r, r * 2, 0, r * 3);
        ctx.stroke();
      } else if (kind === "holi" || kind === "summer") {
        const size = r * (kind === "holi" ? 8 : 4),
          g = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
        g.addColorStop(0, color + "99");
        g.addColorStop(1, color + "00");
        ctx.fillStyle = g;
        ctx.fillRect(-size, -size, size * 2, size * 2);
      } else if (
        ["moon", "lights", "gold", "embers", "lamps", "diwali"].includes(kind)
      ) {
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.22, -r * 0.22);
        ctx.lineTo(r, 0);
        ctx.lineTo(r * 0.22, r * 0.22);
        ctx.lineTo(0, r);
        ctx.lineTo(-r * 0.22, r * 0.22);
        ctx.lineTo(-r, 0);
        ctx.lineTo(-r * 0.22, -r * 0.22);
        ctx.fill();
      } else if (
        ["flowers", "lotus", "red", "spring"].includes(kind) &&
        i % 3 === 0
      ) {
        for (let j = 0; j < 6; j++) {
          ctx.rotate(tau / 6);
          ctx.beginPath();
          ctx.ellipse(0, r * 0.8, r * 0.43, r * 0.8, 0, 0, tau);
          ctx.fill();
        }
        ctx.fillStyle = "#ffd782";
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.4, 0, tau);
        ctx.fill();
      } else {
        ctx.ellipse(0, 0, r * 0.46, r, phase + t, 0, tau);
        ctx.fill();
      }
      ctx.restore();
    });
  };
}

export default function FestivalEffects({ effect, dark }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const colors = palettes[effect];
    if (!colors) return;
    const show = effect === "newyear" || effect === "diwali";
    let frame,
      timeout,
      draw,
      lamps,
      w,
      h,
      elapsed = 0,
      last = 0,
      compact;
    function size() {
      w = innerWidth;
      h = innerHeight;
      compact = w < 768 || navigator.hardwareConcurrency <= 4;
      const ratio = Math.min(
        devicePixelRatio || 1,
        compact ? 1 : 1.5,
        Math.sqrt(2400000 / (w * h)),
      );
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (effect === "diwali")
        lamps = motifs(ctx, w, h, effect, colors, compact);
      draw = show
        ? fireworks(ctx, w, h, colors, compact)
        : motifs(ctx, w, h, effect, colors, compact);
    }
    function tick(now) {
      if (document.hidden) return;
      const delta = now - last;
      if (delta >= (compact || !show ? 32 : 16)) {
        elapsed += Math.min(delta, 65) / 1000;
        last = now;
        ctx.clearRect(0, 0, w, h);
        if (elapsed > 9) {
          elapsed = 0;
          timeout = setTimeout(resume, show ? 48000 : 90000);
          return;
        }
        ctx.globalAlpha = Math.min(1, elapsed * 3, 9 - elapsed);
        if (!dark && show) {
          ctx.fillStyle = "rgba(10,29,61,.12)";
          ctx.fillRect(0, 0, w, h);
        }
        ctx.save();
        draw(elapsed);
        ctx.restore();
        if (effect === "diwali") lamps(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    size();
    resume();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", resume);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [effect, dark]);
  if (effect === "christmas") return <Sleigh />;
  return (
    <canvas
      aria-hidden="true"
      className={styles.overlay}
      ref={ref}
      data-festival={effect}
    />
  );
}
