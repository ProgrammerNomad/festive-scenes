import {
  Place as P,
  pair,
  many,
  Wheel,
  Bloom,
  Gopuram,
  Sun,
  Shower,
  Flame,
  Pot,
  Lamp,
  Leaf,
  Drum,
  Moon,
  Book,
} from "./Art";
import s from "./Scenes.module.css";

function Bow() {
  return (
    <>
      <path
        d="M-53-115Q91-64-53 0Z"
        fill="none"
        stroke="#ffce55"
        strokeWidth="5"
      />
      <g className={s.arrow}>
        <path d="M-115-58H79" stroke="#844627" strokeWidth="5" />
        <path
          fill="#ffe494"
          d="M105-58L70-72 74-58 70-44ZM-98-58L-125-74-118-58-125-44Z"
        />
      </g>
    </>
  );
}
function Bell() {
  return (
    <g className={s.sway}>
      <path stroke="#db9243" strokeWidth="3" d="M0 0V52" />
      <circle cy="102" r="9" fill="#d78122" />
      <path
        d="M-30 99Q-19 84-18 66Q0 35 18 66Q19 84 30 99Z"
        fill="#ffc745"
        stroke="#ed832c"
        strokeWidth="4"
      />
      <path stroke="#ffec92" strokeWidth="5" d="M-20 85H20" />
    </g>
  );
}
function Trident() {
  return (
    <path
      d="M0 0V-130M-28-112Q-39-61 0-66Q39-61 28-112M-7-118L0-135 7-118M-34-100L-28-115-22-100M22-100L28-115 34-100"
      stroke="#ffbd45"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
  );
}
function Coin() {
  return (
    <g fill="#ffd638" stroke="#d57614">
      <circle r="18" strokeWidth="3" />
      <circle r="13" strokeWidth="1.5" />
      <path d="M0-9L6 0 0 9-6 0Z" fill="#ffed9a" />
    </g>
  );
}
function Procession() {
  return (
    <g className={s.procession}>
      <path
        fill="#d62f32"
        stroke="#ffbd3c"
        strokeWidth="4"
        d="M-65-34V-94L0-143 65-94V-34Z"
      />
      {many(5, (i) => (
        <rect
          key={i}
          x={i * 26 - 63}
          y="-90"
          width="21"
          height="54"
          fill={i % 2 ? "#ffd843" : "#21876f"}
        />
      ))}
      <path d="M-82-31H82" stroke="#793719" strokeWidth="14" />
      {pair(48, () => (
        <P y={-15}>
          <Wheel r={22} />
        </P>
      ))}
      <path d="M0-144H50L0-125Z" fill="#ffcd36" className={s.banner} />
    </g>
  );
}
export const celebrations = {
  vasant: () => (
    <>
      <Shower color="#ffe641" />
      <P x={-10} y={-64} angle={-28} motion="music">
        <circle
          cx="-76"
          r="38"
          fill="#aa521c"
          stroke="#ffc447"
          strokeWidth="5"
        />
        <circle cx="61" cy="16" r="17" fill="#ce7226" />
        <rect x="-75" y="-9" width="192" height="18" rx="8" fill="#743418" />
        {many(5, (i) => (
          <path key={i} d={"M-93 " + (i * 3 - 6) + "h202"} stroke="#ffe791" />
        ))}
      </P>
      {pair(146, () => (
        <Bloom color="#ffe54c" />
      ))}
    </>
  ),
  shivaratri: () => (
    <>
      <P x={-73} y={-93} size={0.62}>
        <Moon />
      </P>
      <Trident />
      <P x={42} y={-46} motion="music">
        <path
          d="M-31-27L31 27V-27L-31 27Z"
          fill="#ad582b"
          stroke="#ffc751"
          strokeWidth="4"
        />
      </P>
    </>
  ),
  holika: () => (
    <>
      {many(9, (i) => (
        <P key={i} angle={-46 + i * 11}>
          <rect
            x="-5"
            y="-93"
            width="10"
            height="94"
            fill="#76311e"
            stroke="#ffa63c"
          />
        </P>
      ))}
      <P y={-21}>
        <Flame size={2.25} />
      </P>
      {pair(116, () => (
        <P size={0.7}>
          <Lamp />
        </P>
      ))}
      <Shower rise />
    </>
  ),
  dol: () => (
    <>
      <path
        d="M-128 0V-141H128V0"
        stroke="#a04a28"
        strokeWidth="9"
        fill="none"
      />
      <P y={-135} motion="sway">
        <path
          d="M-49 0V105H49V0"
          fill="none"
          stroke="#ffe391"
          strokeWidth="4"
        />
        <path d="M-66 105H66" stroke="#e92e88" strokeWidth="12" />
        {pair(49, () =>
          many(4, (i) => (
            <P key={i} size={0.46} y={18 + i * 24}>
              <Bloom />
            </P>
          )),
        )}
      </P>
      <Shower color="#ff89cd" />
    </>
  ),
  ram: () => (
    <>
      <P x={-84} size={0.94}>
        <Gopuram />
      </P>
      <P x={83} size={0.8}>
        <Bow />
      </P>
    </>
  ),
  rath: () => (
    <>
      <Procession />
      <Shower color="#ffcc41" />
    </>
  ),
  ganesh: () => (
    <>
      <Sun y={-70} r={66} />
      <P y={-60} motion="bob">
        {pair(43, (k) => (
          <path
            transform={"scale(" + k + " 1)"}
            d="M-24-20Q60-88 22 18Q-17 39-24-20"
            fill="#ef7761"
            stroke="#ffcd57"
            strokeWidth="4"
          />
        ))}
        <path
          fill="#ff9a55"
          stroke="#ffd568"
          strokeWidth="4"
          d="M-34-39Q-66-2-14 17Q-24 72 32 56Q47 43 32 31Q15 49 10 18Q62-17 29-39Z"
        />
        <path
          d="M-37-37L-26-66-9-57 0-84 12-57 27-68 37-37Z"
          fill="#ffbe29"
          stroke="#c86a23"
          strokeWidth="3"
        />
        {pair(21, () => (
          <circle r="4" fill="#662438" />
        ))}
        <path stroke="#b7292b" strokeWidth="5" d="M0-26V-8" />
      </P>
      {pair(119, () => (
        <Lamp />
      ))}
    </>
  ),
  navratri: () => (
    <>
      <P y={-67}>
        <Bloom size={2.38} color="#a42075" />
      </P>
      {pair(0, (k) => (
        <P y={-64} angle={k * 43}>
          <g className={k < 0 ? s.tap : s.beat}>
            <rect
              x="-6"
              y="-96"
              width="12"
              height="192"
              rx="6"
              fill={k < 0 ? "#00ad91" : "#f34a45"}
              stroke="#ffda5b"
              strokeWidth="3"
            />
            <path
              d="M0-92V92"
              stroke="#fff19f"
              strokeWidth="10"
              strokeDasharray="4 16"
            />
          </g>
        </P>
      ))}
    </>
  ),
  durga: () => (
    <>
      <Sun y={-68} r={65} color="#d12834" />
      {pair(54, (k) => (
        <g transform={"scale(" + k + " 1) translate(0 -58)"}>
          <path
            d="M-39 0Q-17-31 60-34Q30 26-39 0Z"
            fill="#fff5d4"
            stroke="#42203d"
            strokeWidth="5"
          />
          <circle cy="-7" r="13" fill="#281337" />
          <path
            d="M-35-29Q-23-51 58-49"
            fill="none"
            stroke="#42203d"
            strokeWidth="6"
          />
        </g>
      ))}
      <P y={-114}>
        <Bloom size={0.66} />
      </P>
      <Shower color="#f82e4c" />
    </>
  ),
  saptami: () => (
    <>
      <P motion="sway">
        {many(5, (i) => (
          <P key={i} angle={i * 27 - 54} y={-40} size={1.33}>
            <Leaf color={i % 2 ? "#237958" : "#94ce63"} />
          </P>
        ))}
      </P>
      <P size={0.8}>
        <Pot color="#e24634" />
      </P>
      {pair(137, () => (
        <P y={-12}>
          <Drum />
        </P>
      ))}
    </>
  ),
  ashtami: () => (
    <>
      <Trident />
      {pair(99, () => (
        <P y={-139}>
          <Bell />
        </P>
      ))}
      {pair(172, () => (
        <P size={0.6}>
          <Lamp />
        </P>
      ))}
    </>
  ),
  navami: () => (
    <>
      <P size={0.87}>
        <Gopuram color="#bc243e" />
      </P>
      {pair(122, (k) => (
        <P angle={k * 22} y={-47}>
          <Drum />
        </P>
      ))}
      <Shower color="#ff7144" />
    </>
  ),
  dussehra: () => (
    <>
      <P x={-96}>
        <Bow />
      </P>
      <P x={99} y={-58} motion="breathe">
        {many(4, (i) => (
          <circle
            key={i}
            r={57 - i * 14}
            fill={i % 2 ? "#fff3ce" : "#c63929"}
          />
        ))}
      </P>
    </>
  ),
  karwa: () => (
    <>
      <Sun y={-79} r={44} color="#fff4d9" />
      <P motion="sieve" y={-79}>
        <circle r="55" stroke="#be4322" strokeWidth="10" fill="none" />
        {many(13, (i) => {
          const x = (i - 6) * 8,
            y = Math.sqrt(2500 - x * x);
          return (
            <path
              key={i}
              d={`M${x} ${-y}V${y}M${-y} ${x}H${y}`}
              stroke="#9a4c335e"
            />
          );
        })}
      </P>
      <P x={-114} size={0.72}>
        <Pot />
      </P>
      <P x={114}>
        <Lamp />
      </P>
    </>
  ),
  dhanteras: () => (
    <>
      <Pot color="#e69416" />
      {many(7, (i) => (
        <P key={i} x={i * 32 - 96} y={-18} motion="coin" delay={-i * 0.57}>
          <Coin />
        </P>
      ))}
      {pair(140, () => (
        <Lamp />
      ))}
    </>
  ),
  naraka: () => (
    <>
      {many(9, (i) => (
        <P
          key={i}
          x={i * 49 - 196}
          y={-30 - 51 * Math.sin((i * Math.PI) / 8)}
          size={0.61}
          delay={-0.28 * i}
          motion="ignite"
        >
          <Lamp />
        </P>
      ))}
      <Shower rise />
    </>
  ),
  bhai: () => (
    <>
      <P y={-53}>
        <ellipse
          rx="127"
          ry="49"
          fill="#c47420"
          stroke="#ffd574"
          strokeWidth="6"
        />
        {pair(58, (k) => (
          <ellipse
            rx="25"
            ry="15"
            fill={k < 0 ? "#dc281e" : "#ffcb38"}
            stroke="#fff2be"
            strokeWidth="3"
          />
        ))}
        <Lamp />
      </P>
      {pair(164, () => (
        <Bloom color="#ea3568" />
      ))}
    </>
  ),
};
