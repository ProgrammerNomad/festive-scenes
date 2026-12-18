import s from "./Scenes.module.css";
export const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const pair = (distance, f) =>
  [-1, 1].map((k) => (
    <g key={k} transform={"translate(" + k * distance + " 0)"}>
      {f(k)}
    </g>
  ));
export function Place({
  x = 0,
  y = 0,
  size = 1,
  angle = 0,
  motion,
  delay = 0,
  children,
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <g className={s[motion]} style={{ animationDelay: delay + "s" }}>
        {children}
      </g>
    </g>
  );
}
export function Wheel({ r = 32, count = 14, color = "#ffd777" }) {
  return (
    <g className={s.turn} stroke={color} fill="none" strokeWidth="3">
      <circle r={r} strokeWidth="5" />
      <circle r={r * 0.8} strokeWidth="1.5" />
      {many(count, (i) => (
        <path
          key={i}
          transform={"rotate(" + (360 * i) / count + ")"}
          d={"M0 0V-" + r}
        />
      ))}
      <circle r={r * 0.19} fill={color} />
    </g>
  );
}
export function Bloom({ color = "#ee3269", size = 1 }) {
  return (
    <Place size={size}>
      <g className={s.turn}>
        {many(12, (i) => (
          <ellipse
            key={i}
            transform={"rotate(" + 30 * i + ")"}
            cy="-13"
            ry="14"
            rx="6.5"
            fill={i % 2 ? color : "#ffac30"}
            stroke="#fff0b0"
            strokeWidth=".9"
          />
        ))}
        <circle r="9" fill="#fff0a0" />
        <circle r="5" fill={color} />
      </g>
    </Place>
  );
}
export function Sun({ x = 0, y = -73, r = 39, color = "#ffdc7e" }) {
  return (
    <Place x={x} y={y}>
      <circle r={r * 1.75} fill="url(#fest-halo)" className={s.breathe} />
      <circle r={r} fill={color} />
    </Place>
  );
}
export function Flame({ size = 1 }) {
  return (
    <Place size={size}>
      <circle cy="-16" r="43" fill="url(#fest-halo)" className={s.breathe} />
      <g className={s.flicker}>
        <path
          fill="#ff702a"
          d="M0 0Q-20-6-11-25L-6-16Q-6-36 5-47Q2-31 13-20Q21-4 0 0"
        />
        <path fill="#fff29c" d="M0 0Q-13-9 2-29Q13-9 0 0" />
      </g>
    </Place>
  );
}
export function Lamp({ size = 1 }) {
  return (
    <Place size={size}>
      <Flame size={0.84} />
      <path
        fill="#d94624"
        stroke="#ffbe41"
        strokeWidth="3"
        d="M-32 0H32Q25 23 0 24Q-25 23-32 0"
      />
      <path
        d="M-21 6Q0 26 21 6"
        fill="none"
        stroke="#fff2ab"
        strokeWidth="3"
        strokeDasharray="3 4"
      />
    </Place>
  );
}
export function Pot({ color = "#cd512f" }) {
  return (
    <>
      <path
        fill={color}
        stroke="#ffbf68"
        strokeWidth="3"
        d="M-27-68H27Q17-58 34-45Q53-23 26 0H-26Q-53-23-34-45Q-17-58-27-68Z"
      />
      <path
        d="M-32-67H32M-37-38H37M-37-16H37"
        stroke="#ffce61"
        strokeWidth="5"
      />
      <path
        d="M-36-34L-24-20-12-34 0-20 12-34 24-20 36-34"
        fill="none"
        stroke="white"
        strokeWidth="3"
      />
    </>
  );
}
export function Leaf({ color = "#69b964" }) {
  return (
    <>
      <path fill={color} d="M0 0Q-36-30 0-78Q36-30 0 0" />
      <path
        d="M0 0V-67M0-20L-12-39M0-32L11-48"
        stroke="#deef95"
        strokeWidth="2"
        fill="none"
      />
    </>
  );
}
export function Book({ color = "#fff4d7" }) {
  return (
    <>
      <path fill="#235396" d="M-79-60H79V0H-79Z" />
      {pair(0, (k) => (
        <g transform={"scale(" + k + " 1)"}>
          <path
            fill={color}
            stroke="#e4bc72"
            strokeWidth="2"
            d="M0-50Q28-75 72-65V-9Q32-18 0 0Z"
          />
          {many(4, (i) => (
            <path
              key={i}
              transform={"translate(0 " + i * 9 + ")"}
              d="M10-46Q29-57 59-54"
              stroke="#c28f56"
              strokeWidth="2"
              fill="none"
            />
          ))}
        </g>
      ))}
      <path
        className={s.page}
        d="M0-50Q28-75 72-65V-9Q32-18 0 0Z"
        fill="#fff9db"
      />
    </>
  );
}
export function Moon() {
  return (
    <g className={s.bob}>
      <path d="M-3-42A43 43 0 1 0 42 15A37 37 0 0 1-3-42" fill="#ffedb1" />
      <path
        className={s.breathe}
        fill="#ffdc72"
        d="M17-31L20-22 30-20 21-15 21-5 14-12 4-10 9-19 4-27 14-24Z"
      />
    </g>
  );
}
export function Drum() {
  return (
    <g className={s.drum}>
      <rect
        x="-49"
        y="-30"
        width="98"
        height="60"
        rx="10"
        fill="#ac3323"
        stroke="#ffbe3f"
        strokeWidth="4"
      />
      <path
        d="M-42 26L-20-27 0 26 20-27 42 26"
        stroke="#fff2b7"
        strokeWidth="4"
        fill="none"
      />
      {pair(46, () => (
        <ellipse
          ry="32"
          rx="10"
          fill="#ffe4ac"
          stroke="#9c592a"
          strokeWidth="3"
        />
      ))}
    </g>
  );
}
export function Shower({ color = "#ffc949", rise = false }) {
  return many(14, (i) => (
    <Place
      key={i}
      x={i * 39 - 253}
      y={rise ? 0 : -132}
      motion={rise ? "lift" : "fall"}
      delay={-i * 0.83}
    >
      <ellipse fill={i % 3 ? color : "#fff5be"} rx="3" ry="6" />
    </Place>
  ));
}
export function Grain() {
  return (
    <g className={s.grain}>
      <path stroke="#e6ac37" strokeWidth="4" d="M0 0V-100" />
      {many(6, (i) => (
        <Place key={i} y={-52 - 10 * i}>
          {pair(6, (k) => (
            <ellipse
              fill={i % 2 ? "#ffdf54" : "#ffa724"}
              rx="5"
              ry="13"
              transform={"rotate(" + k * 32 + ")"}
            />
          ))}
        </Place>
      ))}
    </g>
  );
}
export function Gopuram({ color = "#e36b32" }) {
  return (
    <g fill={color} stroke="#ffdb7c" strokeWidth="2">
      {many(5, (i) => (
        <path
          key={i}
          transform={
            "translate(0 " + -19 * i + ") scale(" + (1 - i * 0.13) + " 1)"
          }
          d="M-55 0V-14H-64L-46-23H46L64-14H55V0Z"
        />
      ))}
      <path d="M-18 0V-26Q0-57 18-26V0" fill="#442341" />
      <path d="M0-100V-142" />
      <path className={s.banner} d="M0-141L47-132 0-120Z" fill="#ff7524" />
    </g>
  );
}
