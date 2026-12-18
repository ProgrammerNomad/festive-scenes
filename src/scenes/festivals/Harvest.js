import {
  Place as P,
  pair,
  many,
  Leaf,
  Pot,
  Grain,
  Bloom,
  Drum,
  Flame,
  Lamp,
  Sun,
  Shower,
  Wheel,
} from "./Art";
import s from "./Scenes.module.css";

function Cane() {
  return (
    <g className={s.grain}>
      <path d="M0 0V-105" stroke="#65933e" strokeWidth="10" />
      <path
        d="M0 0V-105"
        stroke="#bbdb75"
        strokeWidth="10"
        strokeDasharray="4 17"
      />
      {[-62, -26, 19, 62].map((a) => (
        <P key={a} y={-98} angle={a} size={0.66}>
          <Leaf />
        </P>
      ))}
    </g>
  );
}
function Boat() {
  return (
    <g className={s.row}>
      <path
        d="M-155-40Q-120-8 132-20L163-80Q169-14 112-2Q-37 9-134-14Z"
        fill="#60242b"
        stroke="#f6b848"
        strokeWidth="4"
      />
      {many(12, (i) => (
        <P key={i} x={i * 20 - 115} y={-25} delay={-i * 0.08} motion="paddle">
          <path d="M0-13L-18 24" stroke="#ffcf6a" strokeWidth="4" />
          <circle cy="-14" r="6" fill="#fff7d8" />
        </P>
      ))}
    </g>
  );
}

export const harvest = {
  bhogi: () => (
    <>
      <Sun y={-101} r={29} />
      {pair(123, (k) => (
        <P angle={k * 20} size={0.8}>
          <Cane />
        </P>
      ))}
      <P y={-11}>
        <Flame size={2} />
      </P>
      {many(3, (i) => (
        <rect
          key={i}
          transform={"rotate(" + (i * 18 - 18) + ")"}
          x="-54"
          y="-12"
          width="108"
          height="12"
          rx="5"
          fill="#814531"
          stroke="#dfa468"
        />
      ))}
    </>
  ),
  pongal: () => (
    <>
      {pair(93, (k) => (
        <P angle={k * 14}>
          <Cane />
        </P>
      ))}
      <Pot />
      {many(6, (i) => (
        <P key={i} x={i * 10 - 25} y={-72} motion="boil" delay={-i * 0.32}>
          <circle r={10 + (i % 3) * 2} fill="#fff9e1" />
        </P>
      ))}
      <Shower color="#fff3cf" rise />
    </>
  ),
  magh: () => (
    <>
      {pair(129, () => (
        <P size={0.82}>
          <Drum />
        </P>
      ))}
      <path
        d="M-58 0L0-126 58 0Z"
        fill="#ffb431"
        stroke="#ad5a27"
        strokeWidth="4"
      />
      {many(6, (i) => (
        <path
          key={i}
          d={"M-" + (52 - i * 8) + " " + (-i * 18 - 5) + "h" + (104 - i * 16)}
          stroke="#83412e"
          strokeWidth="5"
        />
      ))}
      <P y={-105}>
        <Flame />
      </P>
      <Shower rise />
    </>
  ),
  ugadi: () => (
    <>
      {many(13, (i) => (
        <P
          key={i}
          x={i * 29 - 174}
          y={-146 + 24 * Math.sin((i * Math.PI) / 12)}
          motion="sway"
          delay={-i * 0.25}
          angle={180}
          size={0.56}
        >
          <Leaf color={i % 2 ? "#4f9c4f" : "#86bc32"} />
        </P>
      ))}
      <path
        d="M-78-48H78Q64 17-47 0Q-68-5-78-48"
        fill="#ad5331"
        stroke="#feca65"
        strokeWidth="4"
      />
      <ellipse cy="-48" rx="76" ry="15" fill="#82422c" />
      {many(12, (i) => (
        <circle
          key={i}
          cx={i * 11 - 61}
          cy={-48 + Math.sin(i * 4) * 6}
          r="5"
          fill={["#87d456", "#ffc024", "#ff641e"][i % 3]}
        />
      ))}
    </>
  ),
  gudi: () => (
    <>
      <path d="M0 8V-125" stroke="#8c451c" strokeWidth="6" />
      <g className={s.banner}>
        <path
          d="M0-106Q29-101 113-73L84-55 100-6Q42-18 0-62"
          fill="#fa6031"
          stroke="#ffe075"
          strokeWidth="5"
        />
      </g>
      <P angle={180} size={0.61} y={-110}>
        <Pot color="#ffbd42" />
      </P>
      {many(6, (i) => (
        <P x={-6 - i * 3} y={-109 + i * 16} size={0.44} key={i}>
          <Bloom />
        </P>
      ))}
    </>
  ),
  cheti: () => (
    <>
      <P y={-14} motion="bob">
        <path
          d="M-102-22H102Q65 25-70 0Z"
          fill="#b7402e"
          stroke="#ffd66d"
          strokeWidth="4"
        />
        <P y={-24}>
          <Pot color="#ef8b39" />
          <P y={-70}>
            <Flame />
          </P>
        </P>
        {pair(68, () => (
          <P y={-25} size={0.48}>
            <Lamp />
          </P>
        ))}
      </P>
    </>
  ),
  vaisakhi: () => (
    <>
      {pair(80, (k) =>
        many(4, (i) => (
          <P key={i} x={k * i * 20} angle={k * (i * 6 + 2)} size={1 - i * 0.07}>
            <Grain />
          </P>
        )),
      )}
      <P angle={-16} y={-41} size={1.25}>
        <Drum />
      </P>
      <Shower />
    </>
  ),
  vishu: () => (
    <>
      {pair(100, (k) => (
        <P angle={k * 18}>
          <Leaf />
          {many(5, (i) => (
            <P
              key={i}
              y={-80 + i * 14}
              motion="sway"
              delay={-i * 0.35}
              size={0.55}
            >
              <Bloom color="#ffe339" />
            </P>
          ))}
        </P>
      ))}
      <path d="M-33 0H33L7-19V-72H-7V-19Z" fill="#ffc13b" />
      <P y={-91}>
        <Lamp size={1.22} />
      </P>
    </>
  ),
  bohag: () => (
    <>
      <P y={-64} motion="bob">
        <ellipse
          rx="90"
          ry="66"
          fill="#f9cb62"
          stroke="#b2192f"
          strokeWidth="7"
        />
        <ellipse
          rx="70"
          ry="48"
          fill="none"
          stroke="#158862"
          strokeWidth="10"
          strokeDasharray="10 7"
        />
        <Bloom size={1.48} />
      </P>
      {pair(134, (k) => (
        <P y={-19} angle={k * -28} size={0.78}>
          <Drum />
        </P>
      ))}
    </>
  ),
  onam: () => (
    <>
      <Sun x={-64} y={-94} r={41} />
      <P y={-7}>
        <Boat />
      </P>
      {pair(195, () => (
        <P y={-12} size={1.28}>
          <Bloom color="#fcee57" />
        </P>
      ))}
    </>
  ),
  chhath: () => (
    <>
      <P motion="dawn">
        <Sun r={50} y={-81} />
      </P>
      {pair(114, (k) => (
        <P angle={k * 26} size={0.85}>
          <Cane />
        </P>
      ))}
      <path
        fill="#ab6837"
        stroke="#ffd587"
        strokeWidth="3"
        d="M-88-30H88L52 0H-52Z"
      />
      {many(7, (i) => (
        <circle
          key={i}
          cx={i * 22 - 66}
          cy={-37}
          r="12"
          fill={["#e8393d", "#ffdb53", "#9fc455"][i % 3]}
        />
      ))}
      <P y={-50} size={0.66}>
        <Lamp />
      </P>
    </>
  ),
  govardhan: () => (
    <>
      <g className={s.bob}>
        <path
          d="M-150-33Q-127-97-73-82Q-9-157 46-103Q141-97 150-33Z"
          fill="#46a463"
          stroke="#a4da72"
          strokeWidth="5"
        />
        <path d="M-150-33H150L30-22-35-17Z" fill="#763d2e" />
        {pair(63, () => (
          <P y={-83} size={0.52}>
            <Bloom />
          </P>
        ))}
      </g>
      {pair(108, () => (
        <P size={0.51}>
          <Pot />
        </P>
      ))}
      <P size={0.5}>
        <Wheel />
      </P>
    </>
  ),
};
