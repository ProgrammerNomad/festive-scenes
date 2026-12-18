import { useEffect, useRef, useState } from "react";
import s from "./Winter.module.css";

function Pine({ x, y, size, interactive, lights }) {
  return (
    <g
      transform={"translate(" + x + " " + y + ") scale(" + size + ")"}
      className={s.pine}
      onPointerDown={(e) =>
        interactive &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        e.currentTarget
          .querySelectorAll("circle[data-powder]")
          .forEach((dot, i) =>
            dot.animate(
              [
                { opacity: 1, transform: "translateY(0)" },
                {
                  opacity: 0,
                  transform: "translate(" + (i % 2 ? 14 : -14) + "px,36px)",
                },
              ],
              450 + i * 55,
            ),
          )
      }
    >
      <g className={s.breeze} style={{ animationDelay: -(x % 7) + "s" }}>
        <path stroke="#684952" strokeWidth="7" d="M0 0v-25" />
        {[0, 1, 2].map((i) => (
          <g
            key={i}
            transform={
              "translate(0 " + (-7 - i * 22) + ") scale(" + (1 - i * 0.18) + ")"
            }
          >
            <path
              fill={["#124675", "#18659a", "#2084b0"][i]}
              d="M-36 0Q-14-22 0-62Q14-22 36 0Q0 10-36 0"
            />
            <path
              fill="#d7efff"
              d="M-33-4Q-15-29 0-62Q14-29 33-4Q28 0 21-6Q16 4 9-6Q1 7-7-5Q-16 3-22-6Q-28 0-33-4"
            />
            <path
              fill="white"
              d="M-30-8L0-63 27-11Q12-18 6-12L0-20Q-12-8-30-8"
            />
            {lights &&
              [-18, 0, 18].map((k) => (
                <circle
                  key={k}
                  cx={k}
                  cy={k ? -3 : 1}
                  r="2.7"
                  fill={k === 18 ? "#ff8877" : "#ffe497"}
                  className={s.light}
                />
              ))}
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <circle
            key={i}
            data-powder=""
            opacity="0"
            fill="white"
            r="2.6"
            cx={i % 2 ? 14 : -14}
            cy={-65 + i * 7}
          />
        ))}
      </g>
    </g>
  );
}

export default function WinterVillage({ season, dark, interactive }) {
  const scene = useRef(null),
    eyes = useRef(null);
  const [visible, setVisible] = useState(false);
  const festive = season === "christmas" || season === "advent";
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || !interactive) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function follow(e) {
      if (motion.matches) return;
      eyes.current?.setAttribute(
        "transform",
        "translate(" +
          Math.max(-2, Math.min(2, (e.clientX - innerWidth / 2) / 85)) +
          " " +
          ((e.clientY / innerHeight) * 3 - 2) +
          ")",
      );
    }
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [visible, interactive]);
  return (
    <div
      ref={scene}
      className={s.village}
      aria-hidden="true"
      data-visible={visible}
      data-interactive={interactive}
      data-dark={dark}
      data-scene={season}
    >
      <svg viewBox="0 0 1800 240" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="drift" x2="0" y2="1">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#a4d5ff" />
          </linearGradient>
          <radialGradient id="chimney-smoke">
            <stop stopColor="#fff" stopOpacity=".95" />
            <stop offset=".55" stopColor="#fff" stopOpacity=".64" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="halo">
            <stop stopColor="#ffca62" stopOpacity=".65" />
            <stop offset="1" stopColor="#ffd489" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          fill="#75ade2"
          opacity=".28"
          d="M0 80Q190 210 390 112T810 138T1280 110T1800 85V240H0Z"
        />
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            transform={
              "translate(" + i * 47 + " " + (162 + Math.sin(i * 5) * 15) + ")"
            }
            fill="#548dc4"
            opacity=".42"
            d="M-22 0L0-57 22 0Z"
          />
        ))}
        <path
          fill="url(#drift)"
          d="M0 115Q290 195 540 137T1050 149T1500 128T1800 160V240H0Z"
        />
        {[
          [265, 157, 1.5],
          [338, 164, 1],
          [560, 160, 0.85],
          [677, 168, 1.4],
          [740, 162, 0.8],
          [1010, 143, 0.6],
          [1090, 161, 1.32],
          [1150, 171, 0.86],
          [1330, 146, 1],
          [1450, 166, 1.6],
          [1520, 155, 0.88],
        ].map(([x, y, size], i) => (
          <Pine
            interactive={interactive}
            key={x}
            x={x}
            y={y}
            size={size}
            lights={festive && i % 2 === 0}
          />
        ))}
        <g transform="translate(837 154)" className={s.cabin}>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              className={s.smoke}
              style={{ animationDelay: -i * 1.5 + "s" }}
              cx="41"
              cy="-94"
              r="7"
              fill="url(#chimney-smoke)"
            />
          ))}
          <path fill="#9f4e42" d="M34-94h14v45H34z" />
          <path
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            d="M32-94h18"
          />
          <path fill="#c06545" d="M-59 0v-57l35-38 38 38V0Z" />
          <path fill="#893e3d" d="M14 0v-56h52V0Z" />
          <path fill="#235181" d="M-24-99H42L78-54H11Z" />
          <path
            fill="none"
            stroke="#fff"
            strokeWidth="10"
            strokeLinejoin="round"
            strokeLinecap="round"
            d="M-70-53L-24-100H41L76-55H14L-24-100"
          />
          <path fill="#482e42" d="M-34 0v-37h21V0Z" />
          {[-23, 31, 52].map((x, i) => (
            <g
              key={x}
              transform={"translate(" + x + " " + (i ? -28 : -58) + ")"}
            >
              <circle r="30" fill="url(#halo)" className={s.glow} />
              <rect
                x="-7"
                y="-9"
                width="14"
                height="18"
                rx="2"
                fill="#ffdc84"
              />
              <path stroke="#8d4a30" d="M0-9V9M-7 0H7" />
            </g>
          ))}
        </g>
        <path
          fill="url(#drift)"
          d="M0 194Q225 104 600 172T1060 166T1540 175L1800 141V240H0Z"
        />
        <g transform="translate(964 185)" strokeLinecap="round">
          <ellipse rx="40" ry="5" fill="#79aee1" opacity=".5" />
          <path
            stroke="#654335"
            strokeWidth="4"
            d="M-8-28L-40-47m63 21 16-22"
          />
          <circle cy="-25" r="27" fill="url(#drift)" />
          <circle cy="-61" r="21" fill="url(#drift)" />
          <path fill="#24477a" stroke="#80b7ef" d="M-17-76v-21H14v21Z" />
          <path stroke="#143258" strokeWidth="7" d="M-24-76H22" />
          <path
            stroke="#0275e7"
            strokeWidth="9"
            fill="none"
            d="M-18-46Q0-38 19-46M11-42l9 19"
          />
          <g ref={eyes}>
            <g className={s.blink} fill="#10274a">
              <circle cx="-8" cy="-64" r="2.7" />
              <circle cx="7" cy="-64" r="2.7" />
            </g>
          </g>
          <path fill="#ff8833" d="M0-61L-14-57 0-55Z" />
          <circle cy="-28" r="3" fill="#163b60" />
          <circle cy="-15" r="3" fill="#163b60" />
        </g>
        <path
          fill="url(#drift)"
          d="M0 178Q240 237 590 192T1120 202T1800 172V240H0Z"
        />
        {Array.from({ length: 30 }, (_, i) => (
          <circle
            key={i}
            className={s.snowStar}
            style={{ animationDelay: -i * 0.42 + "s" }}
            cx={(i * 179) % 1800}
            cy={12 + ((i * 23) % 94)}
            r={(i % 3) + 1}
            fill="white"
          />
        ))}
      </svg>
      <span className={s.star} />
    </div>
  );
}
