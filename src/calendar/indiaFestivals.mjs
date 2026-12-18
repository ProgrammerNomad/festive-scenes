import {
  allRules,
  computeFestivals,
  NAKSHATRA_NAMES,
  nakshatraAt,
  lunarMonth,
  tithiAt,
  riseSet,
} from "panchanga";

const location = {
  latitude: 28.6139,
  longitude: 77.209,
  timeZone: "Asia/Kolkata",
};
const rules = {
  lohri: ["Lohri and Bhogi", "embers"],
  "makar-sankranti": ["Makar Sankranti, Pongal and Magh Bihu", "kites"],
  "vasant-panchami": ["Vasant Panchami", "gold"],
  "purnima-snana-magha": ["Guru Ravidas Jayanti", "gold"],
  "maha-shivratri": ["Maha Shivaratri", "lotus"],
  "holika-dahan": ["Holika Dahan", "embers"],
  holi: ["Holi and Dol Yatra", "holi"],
  "ugadi-gudi-padwa": ["Ugadi and Gudi Padwa", "leaves"],
  "mesha-sankranti": ["Vaisakhi and Vishu", "gold"],
  "rama-navami": ["Ram Navami", "gold"],
  mahavir: ["Mahavir Jayanti", "lotus"],
  cheti: ["Cheti Chand", "leaves"],
  gobind: ["Guru Gobind Singh Jayanti", "gold"],
  "purnima-snana-vaishakha": ["Buddha Purnima", "lotus"],
  "jagannath-rath-yatra": ["Rath Yatra", "gold"],
  "raksha-bandhan": ["Raksha Bandhan", "threads"],
  "krishna-janmashtami": ["Janmashtami", "peacock"],
  "ganesh-chaturthi": ["Ganesh Chaturthi", "gold"],
  onam: ["Onam", "flowers"],
  "sharadiya-navratri": ["Navratri begins", "flowers"],
  kalparambha: ["Durga Puja", "red"],
  "navpatrika-puja": ["Maha Saptami", "red"],
  "durga-ashtami": ["Durga Ashtami", "red"],
  "maha-navami": ["Maha Navami", "gold"],
  vijayadashami: ["Dussehra", "embers"],
  "karva-chauth": ["Karwa Chauth", "threads"],
  dhanteras: ["Dhanteras", "lamps"],
  "naraka-chaturdashi": ["Naraka Chaturdashi", "lamps"],
  "diwali-lakshmi-puja": ["Diwali", "diwali"],
  "govardhan-puja": ["Govardhan Puja", "lamps"],
  "bhai-dooj": ["Bhai Dooj", "threads"],
  "chhath-puja": ["Chhath Puja", "summer"],
  "purnima-snana-kartika": ["Guru Nanak Jayanti", "gold"],
};
const otherCalendars = {
  "islamic-civil": {
    "9/1": ["Ramadan begins *", "moon"],
    "10/1": ["Eid al-Fitr *", "moon"],
    "12/10": ["Eid al-Adha *", "moon"],
    "1/1": ["Islamic New Year *", "moon"],
    "1/10": ["Ashura *", "peace"],
    "3/12": ["Milad un-Nabi *", "moon"],
  },
  persian: { "1/1": ["Nowruz", "flowers"] },
  hebrew: {
    "Nisan/15": ["Passover begins", "peace"],
    "Kislev/25": ["Hanukkah", "lights"],
  },
  chinese: { "1/1": ["Lunar New Year", "red"] },
};
const dateKey = (d) => new Date(d).toISOString().slice(0, 10);
const day = 86400000;
// Gregorian computus, Meeus/Jones/Butcher.
function easter(y) {
  const floor = Math.floor,
    a = y % 19,
    b = floor(y / 100),
    c = y % 100,
    d = floor(b / 4),
    e = b % 4;
  const f = floor((b + 8) / 25),
    g = floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30;
  const l = (32 + 2 * e + 2 * floor(c / 4) - h - (c % 4)) % 7,
    m = floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Date.UTC(y, floor(n / 31) - 1, (n % 31) + 1);
}
export function calculateYear(year) {
  if (!Number.isInteger(year) || year < 2026 || year > 2099)
    throw new RangeError("Expected an integer year from 2026 through 2099");
  const dates = {};
  function add(date, [name, effect]) {
    const existing = dates[date];
    if (!existing) {
      dates[date] = [name, effect];
      return;
    }
    const priority = [
      "tricolour",
      "peace",
      "christmas",
      "newyear",
      "diwali",
      "holi",
      "moon",
      "embers",
      "kites",
    ];
    const rank = (e) =>
      priority.indexOf(e) < 0 ? priority.length : priority.indexOf(e);
    dates[date] = [
      existing[0] + " · " + name,
      rank(effect) < rank(existing[1]) ? effect : existing[1],
    ];
  }
  const fixed = {
    "01-01": ["New Year", "newyear"],
    "01-26": ["Republic Day", "tricolour"],
    "04-14": ["Ambedkar Jayanti", "gold"],
    "08-15": ["Independence Day", "tricolour"],
    "10-02": ["Gandhi Jayanti", "peace"],
    "12-25": ["Christmas", "christmas"],
    "12-31": ["New Year’s Eve", "newyear"],
  };
  for (const [md, entry] of Object.entries(fixed)) add(year + "-" + md, entry);
  add(dateKey(easter(year)), ["Easter", "spring"]);
  add(dateKey(easter(year) - 2 * day), ["Good Friday", "peace"]);
  for (const [calendar, items] of Object.entries(otherCalendars)) {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: location.timeZone,
      calendar,
      day: "numeric",
      month: "numeric",
    });
    for (
      let stamp = Date.UTC(year, 0, 1);
      stamp < Date.UTC(year + 1, 0, 1);
      stamp += day
    ) {
      const fields = Object.fromEntries(
        format.formatToParts(stamp).map((p) => [p.type, p.value]),
      );
      const entry = items[fields.month + "/" + fields.day];
      if (entry) add(dateKey(stamp), entry);
    }
  }
  const selected = allRules(year).filter((rule) =>
    Object.hasOwn(rules, rule.id),
  );
  for (const [id, month, tithi] of [
    ["mahavir", "Chaitra", 13],
    ["cheti", "Chaitra", 2],
  ]) {
    selected.push({
      id,
      displayName: rules[id][0],
      month: { purnimanta: month },
      category: "lunar-tithi",
      observance: {
        kind: "tithi-pervades",
        paksha: "shukla",
        tithi,
        window: "sunrise",
        precedence: "udaya",
        fallback: "nearest-window",
      },
    });
  }
  const { results } = computeFestivals(year, location, { rules: selected });
  // Pausha can occur twice or not at all within a Gregorian year.
  for (const month of [0, 11]) {
    for (let d = 1; d <= 31; d++) {
      const stamp = Date.UTC(year, month, d);
      const sunrise = riseSet("rise", new Date(stamp), location);
      if (tithiAt(sunrise) !== 7) continue;
      const lunar = lunarMonth(sunrise);
      if (lunar.monthName === "Pausha" && !lunar.adhika) {
        add(dateKey(stamp), rules.gobind);
        break;
      }
    }
  }
  for (const { id, date: resolved, instants } of results) {
    let date = resolved;
    // Shravana can start after sunrise and finish before the next sunrise.
    if (!date && id === "onam") {
      const start = Date.parse(instants.solarMonthStart);
      for (let i = 0; i < 31; i++) {
        const stamp = Date.parse(dateKey(start + i * day) + "T06:30:00Z");
        if (
          stamp >= start &&
          NAKSHATRA_NAMES[nakshatraAt(new Date(stamp))] === "Shravana"
        ) {
          date = dateKey(stamp);
          break;
        }
      }
    }
    if (!date || !date.startsWith(year + "-")) continue;
    add(date, rules[id]);
    if (id === "mesha-sankranti")
      add(dateKey(Date.parse(date) + day), ["Bohag Bihu", "gold"]);
  }
  // The Shahenshahi calendar has 365 days, without leap years.
  for (
    let stamp = Date.UTC(2027, 7, 15) - 365 * day;
    stamp < Date.UTC(year + 1, 0, 1);
    stamp += 365 * day
  ) {
    if (stamp >= Date.UTC(year, 0, 1))
      add(dateKey(stamp), ["Parsi New Year", "embers"]);
  }
  return Object.fromEntries(
    Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)),
  );
}
