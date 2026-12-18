// Reviewed 2027 calendar. Future years come from the local festival API.
// https://www.drikpanchang.com/calendars/indian/indiancalendar.html?year=2027&geoname-id=1261481
// https://www.timeanddate.com/holidays/india/2027
// Entries with * are provisional (local moon sighting). Same-day observances share a theme.
export const calendar = {
  "01-26": ["Republic Day", "tricolour"],
  "08-15": ["Independence Day", "tricolour"],
  "10-02": ["Gandhi Jayanti", "peace"],
  "2027-01-14": ["Lohri and Bhogi", "embers"],
  "2027-01-15": [
    "Makar Sankranti, Pongal, Magh Bihu and Guru Gobind Singh Jayanti",
    "kites",
  ],
  "2027-02-06": ["Lunar New Year", "red"],
  "2027-02-09": ["Ramadan begins *", "moon"],
  "2027-02-11": ["Vasant Panchami", "gold"],
  "2027-02-20": ["Guru Ravidas Jayanti", "gold"],
  "2027-03-06": ["Maha Shivaratri", "lotus"],
  "2027-03-10": ["Eid al-Fitr *", "moon"],
  "2027-03-21": ["Holika Dahan and Nowruz", "embers"],
  "2027-03-22": ["Holi and Dol Yatra", "holi"],
  "2027-03-26": ["Good Friday", "peace"],
  "2027-03-28": ["Easter", "spring"],
  "2027-04-07": ["Ugadi, Gudi Padwa and Cheti Chand", "leaves"],
  "2027-04-14": ["Vaisakhi, Vishu and Ambedkar Jayanti", "gold"],
  "2027-04-15": ["Ram Navami and Bohag Bihu", "gold"],
  "2027-04-19": ["Mahavir Jayanti", "lotus"],
  "2027-04-22": ["Passover begins", "peace"],
  "2027-05-17": ["Eid al-Adha *", "moon"],
  "2027-05-20": ["Buddha Purnima", "lotus"],
  "2027-06-06": ["Islamic New Year *", "moon"],
  "2027-06-15": ["Ashura *", "peace"],
  "2027-07-05": ["Rath Yatra", "gold"],
  "2027-08-15": [
    "Independence Day, Parsi New Year and Milad un-Nabi *",
    "tricolour",
  ],
  "2027-08-17": ["Raksha Bandhan", "threads"],
  "2027-08-25": ["Janmashtami", "peacock"],
  "2027-09-04": ["Ganesh Chaturthi", "gold"],
  "2027-09-12": ["Onam", "flowers"],
  "2027-09-30": ["Navratri begins", "flowers"],
  "2027-10-05": ["Durga Puja", "red"],
  "2027-10-06": ["Maha Saptami", "red"],
  "2027-10-07": ["Durga Ashtami", "red"],
  "2027-10-08": ["Maha Navami", "gold"],
  "2027-10-09": ["Dussehra", "embers"],
  "2027-10-18": ["Karwa Chauth", "threads"],
  "2027-10-28": ["Naraka Chaturdashi", "lamps"],
  "2027-10-29": ["Diwali", "diwali"],
  "2027-10-30": ["Govardhan Puja", "lamps"],
  "2027-10-31": ["Bhai Dooj", "threads"],
  "2027-11-04": ["Chhath Puja", "summer"],
  "2027-11-14": ["Guru Nanak Jayanti", "gold"],
  "2027-12-25": ["Christmas and Hanukkah", "christmas"],
};
export const seasons = {
  winter: "Winter snow",
  advent: "Christmas lights",
  christmas: "Christmas · Santa’s sleigh",
  newyear: "New Year fireworks",
  spring: "Spring blossoms",
  summer: "Summer sunlight",
  monsoon: "Monsoon rain",
  autumn: "Autumn leaves",
};
export const isWinter = (effect) =>
  ["winter", "advent", "christmas", "newyear"].includes(effect);
const offset = 330 * 60000;
export const indiaDay = (timestamp) =>
  new Date(timestamp + offset).toISOString().slice(0, 10);
export const nextUpdate = (timestamp) =>
  86400000 - ((timestamp + offset) % 86400000) + 100;
export function eventAt(iso, annual = {}) {
  const md = iso.slice(5);
  const event = calendar[iso] || annual[iso] || calendar[md];
  if (event) return event;
  const effect =
    md === "12-31" || md === "01-01"
      ? "newyear"
      : md === "12-25"
        ? "christmas"
        : md >= "12-16" && md < "12-25"
          ? "advent"
          : md >= "12-01" || md < "02-01"
            ? "winter"
            : md < "04-01"
              ? "spring"
              : md < "06-01"
                ? "summer"
                : md < "10-01"
                  ? "monsoon"
                  : "autumn";
  return [seasons[effect], effect];
}
