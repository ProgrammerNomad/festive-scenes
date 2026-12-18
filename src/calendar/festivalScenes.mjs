// IDs also work as local ?festival= previews. Particle themes are independent of footer art.
export const festivals = {
  republic: ["Republic Day", "tricolour"],
  independence: ["Independence Day", "tricolour"],
  gandhi: ["Gandhi Jayanti", "peace"],
  ambedkar: ["Ambedkar Jayanti", "gold"],
  lohri: ["Lohri", "embers"],
  bhogi: ["Bhogi", "embers"],
  sankranti: ["Makar Sankranti", "kites"],
  pongal: ["Pongal", "kites"],
  magh: ["Magh Bihu", "embers"],
  gobind: ["Guru Gobind Singh Jayanti", "gold"],
  lunar: ["Lunar New Year", "red"],
  ramadan: ["Ramadan", "moon"],
  vasant: ["Vasant Panchami", "gold"],
  ravidas: ["Guru Ravidas Jayanti", "gold"],
  shivaratri: ["Maha Shivaratri", "lotus"],
  fitr: ["Eid al-Fitr", "moon"],
  holika: ["Holika Dahan", "embers"],
  nowruz: ["Nowruz", "flowers"],
  holi: ["Holi", "holi"],
  dol: ["Dol Yatra", "holi"],
  friday: ["Good Friday", "peace"],
  easter: ["Easter", "spring"],
  ugadi: ["Ugadi", "leaves"],
  gudi: ["Gudi Padwa", "leaves"],
  cheti: ["Cheti Chand", "leaves"],
  vaisakhi: ["Vaisakhi", "gold"],
  vishu: ["Vishu", "gold"],
  ram: ["Ram Navami", "gold"],
  bohag: ["Bohag Bihu", "gold"],
  mahavir: ["Mahavir Jayanti", "lotus"],
  passover: ["Passover", "peace"],
  adha: ["Eid al-Adha", "moon"],
  buddha: ["Buddha Purnima", "lotus"],
  hijri: ["Islamic New Year", "moon"],
  ashura: ["Ashura", "peace"],
  rath: ["Rath Yatra", "gold"],
  parsi: ["Parsi New Year", "embers"],
  milad: ["Milad un-Nabi", "moon"],
  rakhi: ["Raksha Bandhan", "threads"],
  janmashtami: ["Janmashtami", "peacock"],
  ganesh: ["Ganesh Chaturthi", "gold"],
  onam: ["Onam", "flowers"],
  navratri: ["Navratri", "flowers"],
  durga: ["Durga Puja", "red"],
  saptami: ["Maha Saptami", "red"],
  ashtami: ["Durga Ashtami", "red"],
  navami: ["Maha Navami", "gold"],
  dussehra: ["Dussehra", "embers"],
  karwa: ["Karwa Chauth", "threads"],
  dhanteras: ["Dhanteras", "lamps"],
  naraka: ["Naraka Chaturdashi", "lamps"],
  diwali: ["Diwali", "diwali"],
  govardhan: ["Govardhan Puja", "lamps"],
  bhai: ["Bhai Dooj", "threads"],
  chhath: ["Chhath Puja", "summer"],
  nanak: ["Guru Nanak Jayanti", "gold"],
  hanukkah: ["Hanukkah", "lights"],
};

export function sceneFor(name, effect) {
  const titles = name.replaceAll(" *", "").split(/, | and | · /);
  const ids = titles
    .map((title) =>
      Object.keys(festivals).find(
        (id) =>
          title === festivals[id][0] || title === festivals[id][0] + " begins",
      ),
    )
    .filter(Boolean);
  // Preserve calendar priority when several observances fall on the same date.
  return ids.find((id) => festivals[id][1] === effect) || ids[0];
}
