import { FestivalStage, artwork } from "./festivals/FestivalStage";
import { scenery } from "./SeasonScenery";
import { useEffect, useRef, useState } from "react";
import styles from "./Landscape.module.css";

// Sky, far ridge, foreground and accent. The top stays transparent over the footer.
const palettes = {
  moon: ["#489cb9", "#1b5671", "#103452", "#ffd578"],
  diwali: ["#be578b", "#672b73", "#2d174d", "#ffbd40"],
  lamps: ["#eb9260", "#99416b", "#4a1a48", "#ffcf4a"],
  lights: ["#748ed1", "#304f96", "#172b57", "#ffdf91"],
  holi: ["#ed92c7", "#993eae", "#401a77", "#ffcb44"],
  tricolour: ["#ffbd71", "#458675", "#084857", "#fff"],
  kites: ["#ffbf77", "#96668b", "#53386a", "#ffad39"],
  peacock: ["#2bbdbb", "#136383", "#112e59", "#ffca48"],
  threads: ["#ffa580", "#ad395d", "#5f164c", "#ffd768"],
  embers: ["#fc8859", "#9e3747", "#491838", "#ffca40"],
  red: ["#ee7563", "#a32441", "#590e36", "#ffcc44"],
  gold: ["#ffbd5d", "#c15b36", "#692448", "#ffe574"],
  lotus: ["#f9abc2", "#80649d", "#3c3066", "#ffe28e"],
  peace: ["#9dcdd7", "#578197", "#283d60", "#ffedc0"],
  flowers: ["#ffc867", "#cb5538", "#742349", "#ffd743"],
  leaves: ["#9ed788", "#368882", "#145260", "#ffe158"],
  spring: ["#ffaac7", "#a26b9f", "#493575", "#ffce65"],
  summer: ["#ffbf64", "#cf694a", "#84305c", "#fff4a1"],
  monsoon: ["#69b6cd", "#287483", "#123b60", "#a5ebff"],
  autumn: ["#fbb466", "#be5335", "#622339", "#ffdd6e"],
};
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));

function Rosette({ x, y, r, color }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + r / 65 + ")"}>
      <circle
        r="62"
        stroke="#ffdf74"
        strokeWidth="2"
        strokeDasharray="1 6"
        fill="none"
      />
      <g
        className={styles.spin}
        style={{ animationDirection: x < 300 ? "reverse" : "normal" }}
      >
        {repeat(16, (i) => (
          <g key={i} transform={"rotate(" + i * 22.5 + ")"}>
            <path
              d="M0-57Q-21-31 0-18Q21-31 0-57"
              stroke="#ffe9a0"
              strokeWidth="1.5"
              fill={i % 2 ? color : "#dc2557"}
            />
            <circle cy="-41" r="2.6" fill="#fff1be" />
          </g>
        ))}
      </g>
      <circle r="23" fill="#ffb529" stroke="#fff2b8" strokeWidth="3" />
      <circle r="14" fill={color} stroke="#b23338" strokeWidth="3" />
      <circle r="6" fill="#fff5be" />
    </g>
  );
}

function Lamp({ x, y, size = 1 }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + size + ")"}>
      <circle className={styles.glow} cy="-20" r="59" fill="url(#fest-halo)" />
      <path
        className={styles.flame}
        d="M0 0Q-23-10 3-43Q1-33 11-21Q16-7 0 0"
        fill="#ff9315"
      />
      <path d="M0 0Q-11-7 1-23Q12-6 0 0" fill="#fff5af" />
      <path
        d="M-39-2Q-27 42 0 32Q26 36 39-2"
        fill="#dc4022"
        stroke="#ffbe42"
        strokeWidth="3"
      />
      <ellipse rx="40" ry="5" fill="#ffbf3d" />
      <path
        d="M-31 6Q0 34 31 6"
        fill="none"
        stroke="#ffe095"
        strokeWidth="4"
        strokeDasharray="2 5"
      />
      <circle cy="16" r="5" fill="#fff095" />
    </g>
  );
}

function Skyline({ moon }) {
  return (
    <g fill="var(--far)">
      {repeat(13, (i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (i * 136 + 30) +
            " " +
            (143 + Math.sin(i * 7) * 13) +
            ")"
          }
        >
          <path d="M-64 72V0H-37V-15H37V0H64V72Z" />
          <path
            d={
              moon
                ? "M-37-15C-41-45-9-44 0-67C9-44 41-45 37-15Z"
                : "M-37-15L-16-40H-9L0-66 9-40H16L37-15Z"
            }
          />
          <path stroke="var(--far)" strokeWidth="2" d="M0-63v-15" />
          {[-50, 50].map((x) => (
            <path
              key={x}
              transform={"translate(" + x + " 0)"}
              d="M-7 1V-26L-10-29 0-48 10-29 7-26V1Z"
            />
          ))}
          {[-50, -25, 0, 25, 50].map((x) => (
            <path
              key={x}
              transform={"translate(" + x + " 0)"}
              d="M-4 20V10Q0 1 4 10V20Z"
              fill="#ffe78c"
            />
          ))}
        </g>
      ))}
    </g>
  );
}

function SkyDetails({ effect }) {
  if (["tricolour", "peace", "summer", "spring", "leaves"].includes(effect))
    return (
      <g
        className={styles.flock}
        fill="none"
        stroke="var(--near)"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        {[
          [0, 0],
          [-28, -11],
          [-49, -17],
          [-32, 12],
          [-57, 19],
        ].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path
              d="M-9 -4Q-3 -5 0 0Q3 -5 9 -4"
              className={styles.wings}
              style={{ animationDelay: -i * 0.21 + "s" }}
            />
          </g>
        ))}
      </g>
    );
  const rain = effect === "monsoon";
  const falling = rain || ["autumn", "flowers", "gold", "red"].includes(effect);
  if (
    !falling &&
    !["embers", "diwali", "lamps", "lights", "moon"].includes(effect)
  )
    return null;
  return (
    <g>
      {repeat(rain ? 28 : 14, (i) => (
        <g
          key={i}
          transform={`translate(${rain ? 110 + ((i * 67) % 380) : (i % 2 ? 380 : 24) + ((i * 83) % 190)} 0)`}
        >
          <g
            className={
              rain ? styles.rain : falling ? styles.petal : styles.rise
            }
            style={{
              animationDelay: -i * 0.73 + "s",
              animationDuration:
                (rain ? 1 + (i % 4) * 0.16 : 4 + (i % 5)) + "s",
            }}
          >
            {rain ? (
              <path d="M0 0l-4 14" stroke="#b7eeff" strokeWidth="2" />
            ) : falling ? (
              <ellipse
                rx="3"
                ry="7"
                fill={i % 2 ? "var(--accent)" : "#ff9851"}
              />
            ) : (
              <path fill="#ffe89a" d="M0-5L1-1 5 0 1 1 0 5-1 1-5 0-1-1Z" />
            )}
          </g>
        </g>
      ))}
    </g>
  );
}

function Ornament({ effect, name }) {
  if (effect === "moon")
    return (
      <>
        <path
          d="M289 29A49 49 0 1 0 343 97A43 43 0 0 1 289 29"
          fill="#ffea9e"
        />
        {[135, 200, 400, 465].map((x, i) => (
          <g key={x} transform={"translate(" + x + " 0)"}>
            <g className={styles.swing} style={{ animationDelay: -i + "s" }}>
              <path
                d={"M0 0V" + (i % 2 ? 76 : 45)}
                stroke="url(#fest-cord)"
                strokeWidth="2"
              />
              <g transform={"translate(0 " + (i % 2 ? 76 : 45) + ")"}>
                <circle cy="25" r="55" fill="url(#fest-halo)" />
                <path
                  d="M0-6L19 12 13 48 0 59-13 48-19 12Z"
                  fill="#ffcc60"
                  stroke="#885126"
                  strokeWidth="2"
                />
                <path
                  d="M-19 12H19M-13 47H13M0 58V70"
                  stroke="#13586b"
                  strokeWidth="5"
                />
                <path d="M0 14L8 29 0 46-8 29Z" fill="#fffee2" />
              </g>
            </g>
          </g>
        ))}
      </>
    );
  if (effect === "tricolour")
    return (
      <>
        <defs>
          <linearGradient id="silk" x1="0" x2="1" y1="0" y2="0">
            {[
              "#fff0",
              "#571b1344",
              "#fff6",
              "#fff0",
              "#fff6",
              "#571b1344",
              "#fff0",
            ].map((c, i) => (
              <stop key={i} offset={i / 6} stopColor={c} />
            ))}
          </linearGradient>
          <path
            id="ribbon"
            className={styles.ribbon}
            d="M-30 86 C80 -12 151 173 300 78 S510 147 630 59"
          />
        </defs>
        <defs>
          <linearGradient id="ribbon-fade">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".24" stopColor="white" />
            <stop offset=".76" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask
            id="silk-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="-50"
            width="600"
            height="270"
          >
            <rect y="-50" width="600" height="270" fill="url(#ribbon-fade)" />
          </mask>
        </defs>
        <g fill="none" mask="url(#silk-mask)">
          {["#ff922f", "#fff", "#149952"].map((color, i) => (
            <use
              key={color}
              href="#ribbon"
              stroke={color}
              strokeWidth="22.6"
              y={(i - 1) * 22}
            />
          ))}
          <use href="#ribbon" stroke="url(#silk)" strokeWidth="66" />
        </g>
        <g transform="translate(300 78)" stroke="#12377f">
          <g className={styles.chakra}>
            <circle r="38" fill="white" strokeWidth="3" />
            {repeat(24, (i) => (
              <path
                key={i}
                d="M0 0L-1.5-13 0-37 1.5-13Z"
                fill="#12377f"
                transform={"rotate(" + i * 15 + ")"}
              />
            ))}
            <circle r="5" fill="#12377f" />
          </g>
        </g>
      </>
    );
  if (effect === "holi")
    return (
      <>
        {["#03cfea", "#e92587", "#ffbd1a", "#863cf6", "#43cb88"].map(
          (color, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (130 + 85 * i) +
                " " +
                (112 + 15 * Math.cos(i * 3)) +
                ")"
              }
            >
              {repeat(10, (j) => (
                <circle
                  key={j}
                  cx={Math.sin(j * 27) * 47}
                  cy={-26 - j * 2.4}
                  r={1 + (j % 5)}
                  fill={color}
                  className={styles.powder}
                  style={{ animationDelay: -(j * 0.27 + i * 0.54) + "s" }}
                />
              ))}
              <path
                d="M-45 0Q-29-11-10-39Q0-52 12-34Q33-7 45 0Z"
                fill={color}
              />
              <path d="M-37-2Q-12-19-6-37L-16-9Z" fill="#fff" opacity=".3" />
              <path
                d="M-46 0Q-36 37 0 36Q36 37 46 0Z"
                fill="#b64433"
                stroke="#ffb94c"
                strokeWidth="3"
              />
              <path
                d="M-40 5L-25 18-12 6 0 20 12 6 25 18 40 5"
                fill="none"
                stroke="#ffe183"
                strokeWidth="3"
              />
            </g>
          ),
        )}
      </>
    );
  if (effect === "kites")
    return (
      <>
        {["#f55457", "#478de4", "#ffb714", "#32bd98", "#db3879"].map((c, i) => (
          <g
            key={i}
            transform={
              "translate(" +
              (132 + i * 84) +
              " " +
              (62 + 24 * Math.sin(i * 8)) +
              ")"
            }
          >
            <g
              className={styles.kite}
              style={{ animationDelay: -i * 1.34 + "s" }}
            >
              <path
                d="M0 39Q41 61 1 116"
                fill="none"
                stroke={c}
                strokeWidth="2"
              />
              <path d="M0-34L32 0 0 40-32 0Z" fill={c} />
              <path d="M0-34V40L32 0Z" fill="#fff" opacity=".3" />
              <path d="M-31 0Q0-17 31 0M0-34V40" fill="none" stroke="white" />
            </g>
          </g>
        ))}
      </>
    );
  if (effect === "threads")
    return (
      <>
        {[-7, 0, 7].map((y) => (
          <path
            key={y}
            transform={"translate(0 " + y + ")"}
            d="M0 88Q111 35 200 75T400 75T600 88"
            stroke={y ? "#d1223f" : "#ffe387"}
            strokeWidth="6"
            fill="none"
          />
        ))}
        {[150, 210, 390, 450].map((x) => (
          <Rosette
            key={x}
            x={x}
            y={x === 150 || x === 450 ? 65 : 80}
            r={22}
            color="#188c83"
          />
        ))}
        <Rosette x={300} y={88} r={78} color="#0c8e92" />
      </>
    );
  if (effect === "peacock")
    return (
      <>
        {repeat(11, (i) => (
          <g
            key={i}
            transform={"translate(300 166) rotate(" + (i * 14 - 70) + ")"}
          >
            <g className={styles.fan} style={{ "--tilt": (5 - i) * 2 + "deg" }}>
              <ellipse
                cy="-95"
                ry="62"
                rx="22"
                fill="#158c89"
                stroke="#93cf5d"
              />
              <ellipse cy="-125" rx="17" ry="24" fill="#ffba33" />
              <ellipse cy="-121" rx="13" ry="20" fill="#1054af" />
              <circle cy="-117" r="8" fill="#121f5f" />
            </g>
          </g>
        ))}
        <path
          d="M291 158Q322 121 287 91Q278 74 303 69L319 77 304 83Q342 145 321 161Z"
          fill="#1561ae"
          stroke="#76e3da"
          strokeWidth="2"
        />
        <circle cx="300" cy="75" r="3" fill="white" />
      </>
    );
  if (effect === "embers")
    return (
      <>
        <circle cx="300" cy="100" r="108" fill="url(#fest-halo)" />
        {[-16, 16].map((a) => (
          <rect
            key={a}
            x="221"
            y="136"
            width="158"
            height="17"
            rx="6"
            fill="#762a1e"
            stroke="#ef9755"
            strokeWidth="3"
            transform={"rotate(" + a + " 300 144)"}
          />
        ))}
        <g transform="translate(300 135)">
          <path
            className={styles.flame}
            fill="#ff681a"
            d="M0 0Q-64-6-47-72L-29-49Q-28-89 4-117Q1-72 29-52L45-75Q66-4 0 0"
          />
          <path fill="#ffe666" d="M0 0Q-41-15-3-69Q39-11 0 0" />
        </g>
      </>
    );
  if (effect === "lights")
    return (
      <g stroke="#ffc24b" strokeWidth="6" fill="none">
        {repeat(4, (i) => (
          <path
            key={i}
            d={
              "M" +
              (177 + 30 * i) +
              " 64V80 Q300 165 " +
              (423 - 30 * i) +
              " 80V64"
            }
          />
        ))}
        <path d="M300 29V149M264 149H336" />
        {repeat(9, (i) => (
          <circle
            key={i}
            cx={i === 4 ? 300 : 177 + i * 30 + (i > 4 ? 6 : 0)}
            cy={i === 4 ? 25 : 56}
            r="6"
            className={styles.flame}
            style={{ animationDelay: -i * 0.39 + "s" }}
            fill="#ffedb1"
          />
        ))}
      </g>
    );
  if (["diwali", "lamps", "gold", "red", "flowers"].includes(effect)) {
    const floral = effect === "flowers" || name.includes("Ganesh");
    return (
      <>
        {repeat(6, (i) => (
          <g key={i} transform={"translate(" + (i * 94 + 18) + " 5)"}>
            <path
              d="M0 4Q47 72 94 4"
              fill="none"
              stroke="#ff9c12"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray=".3 11"
            />
            <path
              d="M0 9Q47 85 94 9"
              fill="none"
              stroke="#ffe576"
              strokeWidth="6"
              strokeDasharray="2 6"
            />
          </g>
        ))}
        {[130, 470].map((x) => (
          <Rosette key={x} x={x} y={105} r={42} color="#f89022" />
        ))}
        <Rosette x={300} y={98} r={78} color={floral ? "#139470" : "#a82362"} />
        {[202, 398].map((x) => (
          <Lamp key={x} x={x} y={126} size={0.78} />
        ))}
        {!floral && <Lamp x={300} y={113} size={1.38} />}
      </>
    );
  }
  return (
    <>
      <circle
        className={styles.glow}
        cx="300"
        cy="81"
        r="81"
        fill="url(#fest-halo)"
      />
      <circle cx="300" cy="81" r="44" fill="var(--accent)" />
      {effect === "lotus" || effect === "peace" ? (
        <g transform="translate(300 155)">
          <g className={styles.bloom}>
            {repeat(7, (i) => (
              <path
                key={i}
                d="M0 0Q-49-39 0-86Q49-39 0 0"
                transform={"rotate(" + [72, -72, 48, -48, 24, -24, 0][i] + ")"}
                fill={effect === "peace" ? "#faffff" : "#ffafce"}
                stroke="#fff1cb"
                strokeWidth="3"
              />
            ))}
          </g>
        </g>
      ) : (
        [140, 460].map((x) => (
          <g key={x} transform={"translate(" + x + " 150)"}>
            <path
              d="M0 0Q-21-64 2-102M-7-43L36-78M-6-62L-40-83"
              fill="none"
              stroke="var(--near)"
              strokeWidth="10"
            />
            <g className={styles.leaves}>
              {repeat(16, (i) => (
                <circle
                  key={i}
                  cx={Math.sin(i * 7) * 38}
                  cy={-90 + Math.cos(i * 3) * 23}
                  r={17 + (i % 9)}
                  fill={["#386f55", "var(--far)", "var(--accent)"][i % 3]}
                  opacity=".92"
                />
              ))}
            </g>
          </g>
        ))
      )}
    </>
  );
}

export default function FestivalLandscape({ effect, name, id, dark }) {
  const Weather = scenery[effect];
  const [sky, far, near, accent] = palettes[effect];
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className={styles.scene}
      aria-hidden="true"
      ref={ref}
      data-effect={effect}
      data-scene={id || effect}
      data-dark={dark}
      data-playing={visible}
      style={{ "--sky": sky, "--far": far, "--near": near, "--accent": accent }}
    >
      {artwork[id] ? (
        <FestivalStage id={id} />
      ) : (
        <>
          {" "}
          <svg
            viewBox={Weather ? "-1400 0 2800 210" : "0 0 1680 210"}
            preserveAspectRatio="xMidYMax slice"
          >
            <defs>
              <linearGradient
                id="fest-cord"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1="0"
                y2="30"
              >
                <stop stopColor="#bc8d49" stopOpacity="0" />
                <stop offset="1" stopColor="#bc8d49" />
              </linearGradient>
              <radialGradient id="fest-halo">
                <stop stopColor="#fff9ab" stopOpacity=".76" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
            </defs>
            {Weather ? (
              <Weather />
            ) : (
              <>
                {repeat(30, (i) => (
                  <circle
                    key={i}
                    className={styles.spark}
                    style={{ animationDelay: -i * 0.17 + "s" }}
                    cx={(i * 173) % 1680}
                    cy={9 + ((i * 57) % 111)}
                    r={1 + (i % 3)}
                    fill="var(--accent)"
                  />
                ))}
                <path
                  d="M0 65Q200 165 395 109T825 126T1230 97T1680 80V210H0Z"
                  fill="var(--far)"
                  opacity=".4"
                />
                {[
                  "diwali",
                  "moon",
                  "gold",
                  "red",
                  "lamps",
                  "tricolour",
                  "kites",
                ].includes(effect) && <Skyline moon={effect === "moon"} />}
                <path
                  d="M0 119Q160 90 370 139T842 143T1260 135T1680 120V210H0Z"
                  fill="var(--near)"
                />
                <path
                  d="M0 169Q290 119 525 171T1040 165T1680 152"
                  fill="none"
                  stroke="var(--accent)"
                  opacity=".48"
                  strokeWidth="3"
                />
              </>
            )}
          </svg>
          {!Weather && (
            <svg viewBox="0 0 600 210" preserveAspectRatio="xMidYMax slice">
              <SkyDetails effect={effect} />
              <Ornament effect={effect} name={name} />
            </svg>
          )}
        </>
      )}{" "}
    </div>
  );
}
