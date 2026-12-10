// Copy is taken from embodiedflow.com and shortened to what matters.

export const FREE_CLASS_URL =
  "https://us02web.zoom.us/rec/share/OiAFld44KxuNQQEHjMVhkgrnUFYWL3_91oHUcrW-X48Cp3bI3lFf0cM7nNjsxkRl.iYUGmdgRvL7CdeC-";
export const EMAIL = "info@embodiedflow.com";
export const INSTAGRAM = "https://www.instagram.com/embodiedflow/";

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#trainings", label: "Trainings" },
  { href: "#practice", label: "Practice" },
  { href: "#events", label: "Events" },
  { href: "#voices", label: "Voices" },
  { href: "#teachers", label: "Teachers" },
  { href: "#contact", label: "Contact" },
] as const;

export const COURSES = [
  {
    id: "somagenesis",
    name: "Somagenesis",
    image: "floor",
    thumb: "belly",
    alt: "A student resting on the floor in a somatic practice",
    text: "Developmental movement and embryological anatomy to help you rewire your nervous system.",
    tags: ["Online course", "Body-Mind Centering®"],
  },
  {
    id: "shiva-sutra",
    name: "Shiva Sutra",
    image: "seated",
    thumb: "satsang",
    alt: "Students seated in meditation in the open-air shala",
    text: "A deep dive into non-dual Tantra and Kashmir Shaivism, decoded for an embodied practice.",
    tags: ["Online course", "Tantric philosophy"],
  },
  {
    id: "somatic-kundalini",
    name: "Somatic Kundalini",
    image: "movement",
    thumb: "rising",
    alt: "A dancer moving freely with arms raised",
    text: "Travel slowly up the chakras, one energy centre per class, through the organs and glands that support it.",
    tags: ["Online series", "All levels"],
  },
] as const;

export const EVENTS = [
  {
    title: "Solstice Online 3-Class Series",
    place: "Online",
    start: "2026-12-20",
    end: "2026-12-22",
    image: "stillness",
    alt: "A group meditating together in the shala",
  },
  {
    title: "Somatic Yin: Six Layers of Qi",
    place: "Online",
    start: "2027-01-10",
    end: "2027-02-14",
    image: "release",
    alt: "A student releasing back over a bolster",
  },
  {
    title: "Somatic Kuṇḍalinī & Daśa Mahāvidyā 100h Immersion",
    place: "Ubud, Bali",
    start: "2027-04-01",
    end: "2027-04-11",
    image: "arm",
    alt: "A student reaching one arm skyward mid-movement",
  },
  {
    title: "300h Advanced Yoga & Somatics Training",
    place: "Ubud, Bali, and online",
    start: "2027-05-17",
    end: "2027-06-23",
    image: "circle",
    alt: "Trainees practising together on mats in the shala",
  },
  {
    title: "Embody the Flow Retreat",
    place: "Paros, Greece",
    start: "2027-08-28",
    end: "2027-09-06",
    image: "pair",
    alt: "Two students practising side by side on their mats",
  },
  {
    title: "Somatic Kundalini Workshop",
    place: "Home Yoga, London",
    start: "2027-09-22",
    end: "2027-09-26",
    image: "london",
    alt: "Tara Judelle teaching a group in the shala",
  },
] as const;

export const VOICES = [
  {
    name: "Trevor Clarence",
    place: "Johannesburg, South Africa",
    quote:
      "More creative, more meditative, more resonant and yes, more embodied. Embodied Flow feels like what yoga was always meant to be.",
  },
  {
    name: "Brieann",
    place: "Byron Bay, Australia",
    quote:
      "A paradigm for true transformation. The quality of my presence deepened, along with my capacity for intimacy and connection.",
  },
  {
    name: "Sam B",
    place: "Sydney, Australia",
    quote:
      "The Mind Module let me clear out and reset the hard drive of my mental programming. It was like a homing call to my deepest self.",
  },
  {
    name: "Claire Goldman",
    place: "Vermont, USA",
    quote:
      "My body greets me and I move with it and through it. Attuning to movement opens whole new ways of perceiving existence.",
  },
  {
    name: "Bess",
    place: "Byron Bay, Australia",
    quote:
      "A homecoming. A practice of noticing processes, patterns and connections, and bringing them into awareness. A practice of radical freedom.",
  },
] as const;

export const FACULTY = [
  { name: "Adele Kinghan", place: "New Zealand" },
  { name: "Aimee Pederson", place: "Sydney" },
  { name: "Britta Kimpel", place: "Aarau" },
  { name: "Christina Gagnier", place: "Melbourne" },
  { name: "Collette Davis", place: "Leeds" },
  { name: "Emily Kuser", place: "Ubud" },
  { name: "Francesca Sutti", place: "Parma" },
  { name: "Gloria Gärtig", place: "München" },
] as const;

// Intl supplies the month names; the range is assembled here so the server
// (Node ICU) and the browser print exactly the same characters.
const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const parts = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return { day: d.getUTCDate(), month: month.format(d), year: d.getUTCFullYear() };
};
export const dateRange = (start: string, end: string) => {
  const a = parts(start);
  const b = parts(end);
  const tail = `${b.day} ${b.month} ${b.year}`;
  if (a.year !== b.year) return `${a.day} ${a.month} ${a.year} – ${tail}`;
  if (a.month !== b.month) return `${a.day} ${a.month} – ${tail}`;
  return `${a.day} – ${tail}`;
};
