import s from "./SeasonScenery.module.css";

const series = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));
const delay = (i) => ({ animationDelay: -i * 0.71 + "s" });

function Spring() {
  return (
    <>
      <defs>
        <g id="blossom-tree">
          <path
            fill="#64374b"
            d="M-17 0Q-4-37-12-61L-58-94-22-79-34-114-5-75 12-119 8-80 53-103 20-73 6-60Q0-27 16 0Z"
          />
          <g className={s.branch}>
            {series(23, (i) => (
              <ellipse
                key={i}
                cx={Math.sin(i * 7) * 56}
                cy={-93 + Math.cos(i * 9) * 27}
                rx={21 + (i % 9)}
                ry={16 + (i % 7)}
                fill={["#c75688", "#ff90b5", "#ffa9c5", "#ffd3e2"][i % 4]}
              />
            ))}
            {series(35, (i) => (
              <circle
                key={i}
                cx={Math.sin(i * 8) * 66}
                cy={-103 + Math.cos(i * 3) * 29}
                r={2 + (i % 4)}
                fill={i % 2 ? "#fff0ec" : "#fa73aa"}
              />
            ))}
          </g>
        </g>
        <g id="daisy">
          <path
            d="M0 0Q5-17-3-27M2-7Q4-17 14-14Q12-4 2-7"
            stroke="#225f52"
            fill="#6eb661"
            strokeWidth="2"
          />
          {series(6, (i) => (
            <ellipse
              key={i}
              cx="-3"
              cy="-34"
              rx="4.5"
              ry="7"
              transform={"rotate(" + i * 60 + " -3 -27)"}
              fill="currentColor"
            />
          ))}
          <circle cx="-3" cy="-27" r="5" fill="#ffab1c" />
        </g>
      </defs>
      <path
        fill="#a3c379"
        d="M-1500 74Q-820 162-420 102T220 115T1500 90V310H-1500Z"
      />
      <path
        fill="#3e9569"
        d="M-1500 106Q-880 79-340 130T320 120T1500 106V310H-1500Z"
      />
      {[-980, -746, -570, -480, -170, 175, 289, 530, 690, 824, 955].map(
        (x, i) => (
          <use
            key={x}
            href="#blossom-tree"
            transform={
              "translate(" +
              x +
              " " +
              (164 + (i % 2) * 6) +
              ") scale(" +
              (i % 3 === 1 ? 1 : 0.74) +
              ")"
            }
          />
        ),
      )}
      <path
        fill="#165f55"
        d="M-1500 170Q-480 111-120 164T540 145T1500 180V310H-1500Z"
      />
      {series(88, (i) => (
        <use
          key={i}
          href="#daisy"
          color={["#fff", "#ff9ea8", "#ffd36c"][i % 3]}
          transform={
            "translate(" +
            (i * 27 - 1180) +
            " " +
            (186 + Math.sin(i * 5) * 16) +
            ") scale(" +
            (0.55 + (i % 4) * 0.18) +
            ")"
          }
        />
      ))}
      {series(15, (i) => (
        <g
          key={i}
          transform={"translate(" + (((i * 131) % 520) - 260) + " 12)"}
        >
          <ellipse
            className={s.petal}
            style={delay(i)}
            rx="6"
            ry="3"
            fill="#ffe2f0"
          />
        </g>
      ))}
      {[-69, 14, 70].map((x, i) => (
        <g key={x} transform={"translate(" + x + " " + (81 + i * 12) + ")"}>
          <g className={s.butterfly} style={delay(i)}>
            <path
              className={s.wings}
              fill={i === 1 ? "#7140ac" : "#f58325"}
              stroke="#4e3453"
              strokeWidth="1.4"
              d="M0 0C-22-26-22-2-8 0Q-14 16 0 4Q14 16 8 0C22-2 22-26 0 0Z"
            />
          </g>
        </g>
      ))}
    </>
  );
}

function Summer() {
  return (
    <>
      <defs>
        <linearGradient id="ocean" x2="0" y2="1">
          <stop stopColor="#25bbcb" />
          <stop offset="1" stopColor="#075c91" />
        </linearGradient>
        <g id="palm">
          <path d="M-10 0Q0-65 39-104Q9-50 6 0" fill="#743f32" />
          <g transform="translate(38 -103)">
            <g className={s.fronds}>
              {[-140, -95, -52, -8, 33, 69].map((a) => (
                <path
                  key={a}
                  transform={"rotate(" + a + ")"}
                  d="M0 0Q33-44 75 4L52-3 43-13 44-4 32-8 25-14 26-7Z"
                  fill={a % 2 ? "#116f5e" : "#10515b"}
                />
              ))}
            </g>
          </g>
        </g>
      </defs>
      <g transform="translate(-34 94)">
        <circle r="87" fill="url(#fest-halo)" className={s.sun} />
        <circle r="48" fill="#fff3a5" />
      </g>
      <path d="M-1500 104H1500V310H-1500Z" fill="url(#ocean)" />
      <g className={s.glitter} stroke="#fff7bd" strokeLinecap="round">
        {series(10, (i) => (
          <path
            key={i}
            d={
              "M" +
              (-70 + i * 3 + Math.sin(i) * 12) +
              " " +
              (107 + i * 6) +
              "h" +
              (78 - i * 7)
            }
            strokeWidth="3"
          />
        ))}
      </g>
      <g transform="translate(94 132)">
        <g className={s.boat}>
          <path d="M-45 0H45L29 14H-28Z" fill="#9e4033" />
          <path d="M0-81V0" stroke="#523e3c" strokeWidth="3" />
          <path d="M-5-77L-6-7H-48Q-21-39-5-77" fill="#fffbe9" />
          <path d="M5-63L36-7H5Z" fill="#f75d41" />
          <path d="M0-80l23 6-23 6Z" fill="#ef4d26" />
        </g>
      </g>
      <path
        className={s.waves}
        d="M-1480 166Q-1290 138-1100 166T-720 166T-340 166T40 166T420 166T800 166T1180 166T1560 166V310H-1480Z"
        fill="#5bddce"
        stroke="#dbffff"
        strokeWidth="4"
      />
      <path
        fill="#f8c47b"
        d="M-1500 140Q-530 95-200 154T300 175T1490 119V310H-1500Z"
      />
      {[-904, -648, -513, -196, 323, 455, 693, 883].map((x, i) => (
        <use
          key={x}
          href="#palm"
          transform={
            "translate(" +
            x +
            " 174) scale(" +
            (i % 2 ? 1 : -0.78) +
            " " +
            (i % 2 ? 1 : 0.78) +
            ")"
          }
        />
      ))}
    </>
  );
}

function Monsoon() {
  return (
    <>
      <defs>
        <g id="cloud">
          <rect x="-81" width="162" height="29" rx="15" />
          <circle cx="-36" r="24" />
          <circle cy="-6" r="34" />
          <circle cx="34" r="23" />
        </g>
      </defs>
      {series(20, (i) => (
        <g
          key={i}
          transform={
            "translate(" + (i * 115 - 1130) + " " + (41 + (i % 3) * 12) + ")"
          }
        >
          <use
            href="#cloud"
            className={s.cloud}
            style={delay(i)}
            fill={["#7896b2", "#576e98", "#a4bacd"][i % 3]}
          />
        </g>
      ))}
      <path
        fill="#326486"
        d="M-1500 110L-820 50-492 127-293 53-154 116 41 66 204 113 395 58 680 106 940 56 1500 112V170H-1500Z"
      />
      <path
        fill="#14495a"
        d="M-1500 125Q-445 62-238 105T149 117T610 104T1500 140V210H-1500Z"
      />
      <path fill="#187993" d="M-1500 144H1500V310H-1500Z" />
      {series(24, (i) => (
        <ellipse
          key={i}
          className={s.ripple}
          style={delay(i)}
          cx={((i * 129) % 870) - 435}
          cy={154 + ((i * 17) % 50)}
          rx="22"
          ry="3"
          stroke="#8ae6f1"
          fill="none"
          strokeWidth="1.7"
        />
      ))}
      <g transform="translate(-96 161)">
        <g className={s.boat}>
          <path d="M-42-18H42L19 0H-19Z" fill="#dfeeff" />
          <path d="M-15-14L0-33 27-14Z" fill="white" />
          <path d="M-42-18L-19 0 0-10 19 0 42-18 0-8Z" fill="#93b6dd" />
        </g>
      </g>
      <g transform="translate(85 120) rotate(12)">
        <path
          d="M0-48V37Q0 57 15 48L18 40"
          stroke="#ffbf53"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          fill="#ff8432"
          d="M-62 0A64 48 0 0 1 62 0Q45-12 30 0Q0-12-30 0Q-45-12-62 0"
        />
        <path fill="#ffda53" d="M-30 0Q-28-41 0-47Q27-40 30 0Q0-12-30 0" />
      </g>
      {series(8, (i) => (
        <g
          className={s.rain}
          style={delay(i)}
          key={i}
          stroke="#c7f4ff"
          strokeWidth="1.6"
        >
          {series(13, (j) => (
            <path
              key={j}
              d={"M" + ((i * 251 + j * 83) % 1200) + " 0l-5 15"}
              transform="translate(-600 0)"
            />
          ))}
        </g>
      ))}
    </>
  );
}

function Autumn() {
  return (
    <>
      <defs>
        <g id="maple">
          <path
            fill="currentColor"
            d="M0-12L4-5 9-8 8-2 14-1 5 6 6 9 0 7-6 9-5 6-14-1-8-2-9-8-4-5Z"
          />
          <path d="M0-5V13" stroke="#a64218" strokeWidth="1.5" />
        </g>
        <g id="birch">
          <path
            fill="currentColor"
            d="M0-152Q-79-61-39-35Q0-6 39-35Q79-61 0-152"
          />
          <path
            d="M0 0V-111M0-48L-27-79M0-66L29-91M0-83L-13-101"
            stroke="#643338"
            strokeWidth="5"
            fill="none"
          />
        </g>
      </defs>
      <path
        d="M-1500 65Q-625 166-348 99T176 115T850 90T1500 128V310H-1500Z"
        fill="#bf5540"
      />
      {series(38, (i) => (
        <use
          key={i}
          href="#birch"
          color={["#bd4223", "#ee7530", "#ffad26", "#8f3032"][i % 4]}
          transform={
            "translate(" +
            (i * 57 - 1054) +
            " 174) scale(" +
            (0.52 + (i % 5) * 0.13) +
            ")"
          }
        />
      ))}
      <path
        fill="#71263b"
        d="M-1400 172Q-421 116-80 161T460 149T1500 162V310H-1400Z"
      />
      <path
        fill="#ffb25e"
        d="M4 152C150 155-113 176 138 214L390 310H-150L-69 214C-158 178 114 157 4 152"
      />
      <g transform="translate(-96 151)">
        <path
          stroke="#392739"
          strokeWidth="6"
          d="M-31-29V15M32-29V15M-47-1H47"
        />
        <path stroke="#ffcb7e" strokeWidth="8" d="M-42-24H42M-42-13H42" />
      </g>
      {series(20, (i) => (
        <g key={i} transform={"translate(" + (((i * 173) % 890) - 480) + " 0)"}>
          <use
            href="#maple"
            className={s.maple}
            style={{ ...delay(i), animationDuration: 5 + (i % 4) + "s" }}
            color={["#ffcc4f", "#ef431c", "#fa8625"][i % 3]}
          />
        </g>
      ))}
    </>
  );
}

export const scenery = {
  spring: Spring,
  summer: Summer,
  monsoon: Monsoon,
  autumn: Autumn,
};
