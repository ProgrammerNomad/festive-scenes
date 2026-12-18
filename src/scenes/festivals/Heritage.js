import {
  Place as P,
  many,
  pair,
  Book,
  Wheel,
  Sun,
  Moon,
  Leaf,
  Bloom,
  Lamp,
  Flame,
  Shower,
} from "./Art";
import s from "./Scenes.module.css";

function Dome({ color = "#efb630" }) {
  return (
    <>
      <rect x="-79" y="-66" width="158" height="65" fill={color} />
      <path
        d="M-45-68Q-48-98 0-132Q48-98 45-68Z"
        fill={color}
        stroke="#fff1b4"
        strokeWidth="4"
      />
      {many(5, (i) => (
        <path
          key={i}
          transform={"translate(" + (i * 30 - 60) + " 0)"}
          d="M-11 0V-39Q0-61 11-39V0"
          fill="#27395c"
        />
      ))}
      <path d="M-90-66H90M0-135V-148" stroke="#fff1be" strokeWidth="5" />
      {pair(69, () => (
        <path fill={color} d="M-11-67L-13-89 0-110 13-89 11-67Z" />
      ))}
    </>
  );
}
function Candle() {
  return (
    <>
      <path stroke="#fff3bc" strokeWidth="14" d="M0 0V-47" />
      <P y={-48}>
        <Flame size={0.56} />
      </P>
    </>
  );
}
function Lantern() {
  return (
    <g className={s.sway}>
      <path stroke="#ffcb60" strokeWidth="3" d="M0 0V40M0 97V127" />
      <ellipse
        cy="68"
        rx="37"
        ry="35"
        fill="#d63138"
        stroke="#ffab29"
        strokeWidth="3"
      />
      {[14, 25].map((r) => (
        <ellipse key={r} cy="68" rx={r} ry="34" stroke="#ffb555" fill="none" />
      ))}
      <path stroke="#ffd558" strokeWidth="8" d="M-15 34H15M-15 102H15" />
    </g>
  );
}
export const heritage = {
  independence: () => (
    <>
      <path
        fill="#ac4834"
        d="M-182 0V-48H-108V-73H-58V-60H58V-73H108V-48H182V0Z"
      />
      {pair(82, () => (
        <path d="M-24-72L0-99 24-72Z" fill="#77342f" />
      ))}
      <path d="M-16 0V-26Q0-56 16-26V0" fill="#632435" />
      <path stroke="#ffe5bd" strokeWidth="4" d="M0-60V-151" />
      <P y={-148} motion="banner">
        {["#ff8b21", "#fff", "#1a984d"].map((c, i) => (
          <rect key={c} width="84" y={i * 18} height="18" fill={c} />
        ))}
        <P x={42} y={27} size={0.18}>
          <Wheel r={43} count={24} color="#113884" />
        </P>
      </P>
    </>
  ),
  gandhi: () => (
    <>
      <P x={-74} y={-61}>
        <Wheel r={56} count={12} color="#c17b45" />
      </P>
      <path
        fill="none"
        d="M-146 0H149M10 0L52-48 99 0M-74-116L53-47-74-5"
        stroke="#f2c894"
        strokeWidth="4"
      />
      <path d="M-141 0H144" stroke="#764629" strokeWidth="12" />
    </>
  ),
  ambedkar: () => (
    <>
      <P y={-95}>
        <Wheel color="#264691" r={49} count={24} />
      </P>
      <Book />
    </>
  ),
  gobind: () => (
    <>
      <P y={-52}>
        <circle r="45" stroke="#ffc14a" strokeWidth="9" fill="none" />
        <path
          d="M-99-75Q-115 21 37 63M99-75Q115 21-37 63"
          stroke="#fff1c4"
          fill="none"
          strokeWidth="8"
        />
        <path d="M0-93L13-63 6 35 0 66-6 35-13-63Z" fill="#ffb323" />
      </P>
      <Shower color="#ef9533" rise />
    </>
  ),
  ravidas: () => (
    <>
      <Sun y={-68} r={49} />
      <P y={-15}>
        <Book />
      </P>
      {pair(119, () => (
        <P size={0.8}>
          <Lamp />
        </P>
      ))}
    </>
  ),
  nanak: () => (
    <>
      <P size={0.96}>
        <Dome />
      </P>
      {pair(124, () => (
        <P y={-7} size={0.74}>
          <Lamp />
        </P>
      ))}
      <P y={14} motion="water">
        <path
          stroke="#ffc34a"
          strokeWidth="3"
          d="M-85 0H85M-45 8H65M-26 16H35"
        />
      </P>
    </>
  ),
  mahavir: () => (
    <>
      <g className={s.breathe}>
        <path
          fill="#fff5d9"
          stroke="#d69643"
          strokeWidth="3"
          d="M-28 0Q-62-42-65-82Q-53-92-39-65V-125Q-29-138-21-124V-78L-19-142Q-9-155 0-141V-78L3-133Q12-144 21-133V-72L24-112Q32-123 39-110V-45L28 0Z"
        />
        <P x={-3} y={-39}>
          <Wheel color="#a13d31" count={24} r={22} />
        </P>
      </g>
    </>
  ),
  ramadan: () => (
    <>
      <P y={-84} size={1.4}>
        <Moon />
      </P>
      {pair(104, (k) => (
        <P y={-7} motion="bob" delay={k}>
          <ellipse rx="40" ry="14" fill="#ddbc75" />
          {many(4, (i) => (
            <ellipse
              key={i}
              cx={i * 16 - 25}
              cy="-10"
              rx="9"
              ry="16"
              fill="#813e2a"
              stroke="#b06d45"
            />
          ))}
        </P>
      ))}
    </>
  ),
  adha: () => (
    <>
      <P size={0.93}>
        <Dome color="#1d9187" />
      </P>
      <P x={-112} y={-109} size={0.6}>
        <Moon />
      </P>
      {pair(123, () => (
        <P size={0.6}>
          <Lamp />
        </P>
      ))}
      <Shower rise color="#e3d693" />
    </>
  ),
  hijri: () => (
    <>
      <P y={-72} size={1.48}>
        <Moon />
      </P>
      <P y={-70} motion="turn">
        {many(12, (i) => (
          <P key={i} angle={i * 30}>
            <ellipse ry="7" rx="3" cy="-84" fill="#ffe798" />
          </P>
        ))}
      </P>
    </>
  ),
  milad: () => (
    <>
      {pair(85, () => (
        <P size={0.64}>
          <Dome color="#e4bc59" />
        </P>
      ))}
      <Dome color="#159759" />
      <Shower color="#ccffe8" />
    </>
  ),
  ashura: () => (
    <>
      <P size={1.38}>
        <Candle />
      </P>
      {pair(82, () => (
        <P size={0.82}>
          <Candle />
        </P>
      ))}
    </>
  ),
  friday: () => (
    <>
      <Sun r={53} y={-79} color="#f9e1bf" />
      <path d="M0 0V-136M-42-91H42" stroke="#503548" strokeWidth="14" />
      {pair(93, () => (
        <P size={0.6}>
          <Candle />
        </P>
      ))}
    </>
  ),
  easter: () => (
    <>
      {many(5, (i) => (
        <P key={i} x={i * 69 - 138} y={-49} delay={-i * 0.4} motion="bob">
          <ellipse
            rx="31"
            ry="46"
            fill={["#76c6bc", "#ec790e", "#9a60d8", "#ef6a91", "#5d7bca"][i]}
          />
          <path
            stroke="white"
            strokeWidth="5"
            fill="none"
            d="M-29 0L-15-11 0 0 15-11 29 0M-23 19H23"
          />
        </P>
      ))}
    </>
  ),
  passover: () => (
    <>
      <P y={-43}>
        <ellipse
          rx="98"
          ry="45"
          fill="#3167a0"
          stroke="#fff6cc"
          strokeWidth="5"
        />
        {many(6, (i) => (
          <ellipse
            key={i}
            cx={Math.sin((i * Math.PI) / 3) * 71}
            cy={Math.cos((i * Math.PI) / 3) * 29}
            rx="16"
            ry="10"
            fill={["#95c667", "#ffce6e", "#fff9d6"][i % 3]}
          />
        ))}
      </P>
      <P x={135} motion="breathe">
        <path
          fill="#ffdc7a"
          d="M-21 0H21L4-8V-46Q29-55 24-97H-24Q-28-55-4-46V-8Z"
        />
      </P>
    </>
  ),
  nowruz: () => (
    <>
      <P y={-70} motion="rock">
        <ellipse
          rx="73"
          ry="48"
          fill="#b6efff"
          stroke="#ffeaaf"
          strokeWidth="5"
        />
        <path d="M-39 0Q0-34 25 0L48-20V20L25 0Q0 34-39 0Z" fill="#ee582c" />
      </P>
      {pair(139, () => (
        <P size={1.14}>
          <Leaf />
          <Bloom />
        </P>
      ))}
    </>
  ),
  parsi: () => (
    <>
      <path
        d="M-49 0H49L22-20V-50L63-70H-63L-22-50V-20Z"
        fill="#f2d3a6"
        stroke="#b96b34"
        strokeWidth="3"
      />
      <P y={-69}>
        <Flame size={1.75} />
      </P>
      {pair(128, () => (
        <P y={-37} motion="bob">
          <Bloom color="#ffeeaa" />
        </P>
      ))}
    </>
  ),
  lunar: () => (
    <>
      {many(5, (i) => (
        <P
          key={i}
          x={i * 80 - 160}
          size={i % 2 ? 0.72 : 1}
          y={i % 2 ? -120 : -146}
          angle={i % 2 ? 5 : -5}
        >
          <Lantern />
        </P>
      ))}
      <Shower rise />
    </>
  ),
};
