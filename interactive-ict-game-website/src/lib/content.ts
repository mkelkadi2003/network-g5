/* ------------------------------------------------------------------ */
/* MISSION CONTENT & REWARD TABLES                                     */
/* ------------------------------------------------------------------ */

export const MISSION_REWARDS: Record<number, Record<string, number>> = {
  1: { "m1-identify": 30, "m1-match": 30, "m1-quiz": 40 },
  2: { "m2-sim": 70, "m2-repair": 80 },
  3: { "m3-whoami": 40, "m3-match": 30, "m3-quiz": 30 },
  4: { "m4-search": 50, "m4-translate": 50, "m4-math": 50, "m4-currency": 50 },
  5: { "m5-imposter": 150 },
};

export const TOTAL_MISSION_POINTS = 700;

/* ---------------- MISSION 1 ---------------- */

export type IdentifyItem = {
  id: string;
  art: "lab" | "world" | "home" | "city" | "phone" | "plane";
  title: string;
  hint: string;
  answer: "LAN" | "WAN";
  why: string;
};

export const M1_IDENTIFY: IdentifyItem[] = [
  {
    id: "i1",
    art: "lab",
    title: "30 computers in one school computer lab, all joined with cables",
    hint: "One room. One building.",
    answer: "LAN",
    why: "All the devices are in one small area (one lab), so it is a Local Area Network.",
  },
  {
    id: "i2",
    art: "world",
    title: "A school in Riyadh connected to a school in Japan",
    hint: "Two far away countries.",
    answer: "WAN",
    why: "The connection crosses a very large distance, so it is a Wide Area Network.",
  },
  {
    id: "i3",
    art: "home",
    title: "Your laptop, tablet and printer sharing Wi-Fi at home",
    hint: "Only inside your house.",
    answer: "LAN",
    why: "A home network inside one small area is a LAN.",
  },
  {
    id: "i4",
    art: "city",
    title: "A bank's computers in 12 different cities joined together",
    hint: "Many cities.",
    answer: "WAN",
    why: "Many cities far apart = a big network = WAN.",
  },
  {
    id: "i5",
    art: "phone",
    title: "Two game consoles in the same room playing together",
    hint: "Same room.",
    answer: "LAN",
    why: "Devices very close together make a small local network (LAN).",
  },
  {
    id: "i6",
    art: "plane",
    title: "The Internet: millions of networks joined around the world",
    hint: "The biggest network of all.",
    answer: "WAN",
    why: "The Internet is the biggest WAN because it joins networks all over the world.",
  },
];

export const M1_MATCH: { left: string; right: string }[] = [
  { left: "School computer lab", right: "LAN" },
  { left: "Network connecting different countries", right: "WAN" },
  { left: "Your home Wi-Fi network", right: "LAN" },
  { left: "Bank computers in many cities", right: "WAN" },
];

export type Quiz = {
  q: string;
  art?: "lab" | "world";
  options: string[];
  answer: number;
  why: string;
};

export const M1_QUIZ: Quiz[] = [
  {
    q: "What does LAN stand for?",
    options: ["Large Area Network", "Local Area Network", "Long Antenna Network", "Little Apple Net"],
    answer: 1,
    why: "LAN = Local Area Network. It works in a small area like a room or a school.",
  },
  {
    q: "Which network covers the biggest area?",
    art: "world",
    options: ["LAN", "WAN", "A printer cable", "A keyboard"],
    answer: 1,
    why: "A WAN (Wide Area Network) joins places that are far apart, like cities and countries.",
  },
  {
    q: "A network inside ONE school building is called…",
    art: "lab",
    options: ["a WAN", "a LAN", "the Internet", "a website"],
    answer: 1,
    why: "One building is a small area, so it is a LAN.",
  },
  {
    q: "The Internet is an example of…",
    options: ["a LAN", "a WAN", "a mouse", "a file"],
    answer: 1,
    why: "The Internet joins networks all around the world, so it is the biggest WAN.",
  },
  {
    q: "Which one is NOT a network?",
    options: ["School lab network", "Home Wi-Fi", "A computer keyboard", "Bank city network"],
    answer: 2,
    why: "A keyboard is only an input device. It does not join computers together.",
  },
];

/* ---------------- MISSION 3 ---------------- */

export type Suspect = {
  key: string;
  name: string;
  art: "sender" | "receiver" | "switch" | "router" | "internet";
  riddle: string;
  answer: string;
  fact: string;
};

export const SUSPECTS: Suspect[] = [
  {
    key: "sender",
    name: "Sender",
    art: "sender",
    riddle: "I write the message and press SEND. I start the journey. Who am I?",
    answer: "Sender",
    fact: "The sender creates the message, for example an email or a chat message.",
  },
  {
    key: "receiver",
    name: "Receiver",
    art: "receiver",
    riddle: "I wait at the end. I collect all the packets and build the message again. Who am I?",
    answer: "Receiver",
    fact: "The receiver puts the packets in the right order to read the message.",
  },
  {
    key: "switch",
    name: "Switch",
    art: "switch",
    riddle: "I connect computers in the SAME local network. Who am I?",
    answer: "Switch",
    fact: "A switch joins devices inside one LAN, like the computers in your lab.",
  },
  {
    key: "router",
    name: "Router",
    art: "router",
    riddle: "I send data between DIFFERENT networks. Who am I?",
    answer: "Router",
    fact: "A router is the door from your network to other networks.",
  },
  {
    key: "internet",
    name: "Internet",
    art: "internet",
    riddle: "I am millions of networks joined around the whole world. Who am I?",
    answer: "Internet",
    fact: "The Internet is the biggest WAN in the world.",
  },
];

export const M3_MATCH: { left: string; right: string }[] = [
  { left: "Writes and sends the message", right: "Sender" },
  { left: "Puts the packets together again", right: "Receiver" },
  { left: "Joins devices in one local network", right: "Switch" },
  { left: "Sends data between different networks", right: "Router" },
  { left: "Joins networks around the world", right: "Internet" },
];

export type TFQuiz = { q: string; answer: boolean; why: string };

export const M3_QUIZ: TFQuiz[] = [
  {
    q: "A switch is used to connect devices in different countries.",
    answer: false,
    why: "No — that is the job of a router. A switch works inside one local network.",
  },
  {
    q: "The receiver reassembles the packets into the original message.",
    answer: true,
    why: "Yes! The receiver puts the numbered packets in the right order.",
  },
  {
    q: "A data packet is a small piece of a message.",
    answer: true,
    why: "Yes! Big messages are cut into small packets to travel faster.",
  },
  {
    q: "The sender and receiver must be the same computer.",
    answer: false,
    why: "No — the sender and receiver are two different devices.",
  },
  {
    q: "The router can send data out of your local network to the Internet.",
    answer: true,
    why: "Yes — the router is the door between your network and other networks.",
  },
];

/* ---------------- MISSION 4 ---------------- */

export type Power = {
  key: string;
  title: string;
  emoji: string;
  points: number;
  task: string;
  steps: string[];
  toolLabel: string;
  toolUrl: string;
  placeholder: string;
  hint: string;
  check: (value: string) => boolean;
  success: string;
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[.,!?;:"'`()]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export const POWERS: Power[] = [
  {
    key: "m4-search",
    title: "POWER 1 · Search Detective",
    emoji: "🔍",
    points: 50,
    task: "Find the definition of “mathematics” and one synonym (a word with the same meaning).",
    steps: [
      "Click the green OPEN TOOL button. Google Search will open in a new tab.",
      "Type: definition of mathematics",
      "Press Enter.",
      "Read the definition carefully.",
      "Find one synonym of mathematics (for example: a word like “calculation”, “arithmetic” or “math”).",
      "Come back to this page and type your answer.",
    ],
    toolLabel: "Open Google Search",
    toolUrl: "https://www.google.com/search?q=definition+of+mathematics",
    placeholder: "Write one synonym here…",
    hint: "Google shows synonyms at the top of the results, near the definition.",
    check: (v) => {
      const t = norm(v);
      if (t.length < 3) return false;
      const ok = ["math", "maths", "arithmetic", "calculation", "calculations", "calculus", "number", "numbers", "algebra", "computation", "science of numbers", "study of numbers"];
      return ok.some((w) => t.includes(w));
    },
    success: "Great searching, Detective! “Math”, “maths” and “arithmetic” are all synonyms of mathematics.",
  },
  {
    key: "m4-translate",
    title: "POWER 2 · Language Master",
    emoji: "🌐",
    points: 50,
    task: "Translate “Good morning, my friend” into Arabic.",
    steps: [
      "Click the green OPEN TOOL button. Google Translate will open in a new tab.",
      "Make sure the left box is English.",
      "Choose Arabic on the right side.",
      "Type: Good morning, my friend",
      "Read the Arabic translation.",
      "Come back to the game.",
      "Copy or type the Arabic answer in the box.",
    ],
    toolLabel: "Open Google Translate",
    toolUrl: "https://translate.google.com/?sl=en&tl=ar&text=Good%20morning%2C%20my%20friend&op=translate",
    placeholder: "Write the Arabic translation here…",
    hint: "The Arabic answer starts with صباح and includes the word for friend (صديقي).",
    check: (v) => {
      const t = v.replace(/\s+/g, " ").trim();
      const hasMorning = t.includes("صباح") || t.includes("صباحا");
      const hasFriend = t.includes("صديق") || t.includes("صدیق") || t.includes("رفيق") || t.includes("صاحب");
      return t.length > 4 && hasMorning && hasFriend;
    },
    success: "Perfect! صباح الخير يا صديقي means “Good morning, my friend”.",
  },
  {
    key: "m4-math",
    title: "POWER 3 · Math Genius",
    emoji: "🧮",
    points: 50,
    task: "Use Google Search as a calculator to work out 25 + 37.",
    steps: [
      "Click the green OPEN TOOL button.",
      "Click inside the Google search box.",
      "Type: 25 + 37",
      "Press Enter.",
      "Google shows the answer at the top.",
      "Come back to the game and type the answer.",
    ],
    toolLabel: "Open Google Search",
    toolUrl: "https://www.google.com/search?q=25%2B37",
    placeholder: "Write the answer here…",
    hint: "The answer is more than 60 and less than 63.",
    check: (v) => {
      const t = norm(v);
      const m = t.match(/\d+/);
      return !!m && Number(m[0]) === 62;
    },
    success: "Correct! 25 + 37 = 62. Google has a built-in calculator.",
  },
  {
    key: "m4-currency",
    title: "POWER 4 · Currency Explorer",
    emoji: "💱",
    points: 50,
    task: "Convert 10 US Dollars (USD) into Saudi Riyals (SAR).",
    steps: [
      "Click the green OPEN TOOL button. A currency converter opens in a new tab.",
      "Look at the money card: it shows 10 USD to SAR.",
      "Check the left side is USD (US Dollar).",
      "Check the right side is SAR (Saudi Riyal). If you need to change it, tap the currency name and choose SAR.",
      "Read the result on the right side.",
      "Come back to the game and type the number you see.",
    ],
    toolLabel: "Open Currency Converter",
    toolUrl: "https://www.google.com/search?q=10+USD+to+SAR",
    placeholder: "Write the SAR amount here…",
    hint: "1 USD is usually between 3.5 and 4.0 SAR, so 10 USD is usually between 34 and 41 SAR.",
    check: (v) => {
      // Exchange rates change every day, so any reasonable current value is accepted.
      const m = v.match(/\d+(\.\d+)?/);
      if (!m) return false;
      const n = Number(m[0]);
      return n >= 30 && n <= 42;
    },
    success: "Well done! Money values change every day, so your number can be a little different from a friend's number. That is normal.",
  },
];

/* ---------------- MISSION 5 ---------------- */

export type ImposterSet = {
  id: string;
  lines: { en: string; ar: string }[];
  imposter: number;
  truth: string;
};

export const IMPOSTER_SETS: ImposterSet[] = [
  {
    id: "s1",
    lines: [
      { en: "Good morning", ar: "صباح الخير" },
      { en: "Thank you", ar: "شكراً" },
      { en: "I love reading", ar: "أنا أحب السباحة" },
    ],
    imposter: 2,
    truth: "“I love reading” must be أنا أحب القراءة. The Arabic shown means “I love swimming”.",
  },
  {
    id: "s2",
    lines: [
      { en: "My name is Ali", ar: "اسمي علي" },
      { en: "How are you?", ar: "كم عمرك؟" },
      { en: "Good night", ar: "تصبح على خير" },
    ],
    imposter: 1,
    truth: "“How are you?” must be كيف حالك؟. The Arabic shown means “How old are you?”.",
  },
  {
    id: "s3",
    lines: [
      { en: "I have two brothers", ar: "لدي أخوان" },
      { en: "The book is on the table", ar: "الكتاب على الطاولة" },
      { en: "I go to school by bus", ar: "أذهب إلى المدرسة بالطائرة" },
    ],
    imposter: 2,
    truth: "“I go to school by bus” must be أذهب إلى المدرسة بالحافلة. The Arabic shown means “by airplane”.",
  },
  {
    id: "s4",
    lines: [
      { en: "Water", ar: "ماء" },
      { en: "Bread", ar: "خبز" },
      { en: "The sun is hot", ar: "الشمس باردة" },
    ],
    imposter: 2,
    truth: "“The sun is hot” must be الشمس حارة. The Arabic shown means “The sun is cold”.",
  },
  {
    id: "s5",
    lines: [
      { en: "I am a student", ar: "أنا طالب" },
      { en: "Welcome to our school", ar: "أهلاً بك في مدرستنا" },
      { en: "My favorite subject is science", ar: "مادتي المفضلة هي الرسم" },
    ],
    imposter: 2,
    truth: "“My favorite subject is science” must be مادتي المفضلة هي العلوم. The Arabic shown means “art”.",
  },
];

/* ---------------- Ranks ---------------- */

export function rankFor(points: number) {
  if (points >= 700) return { label: "Chief Internet Hero", emoji: "🏆" };
  if (points >= 550) return { label: "Master Detective", emoji: "🌟" };
  if (points >= 400) return { label: "Senior Detective", emoji: "🎖️" };
  if (points >= 250) return { label: "Detective", emoji: "🕵️" };
  if (points >= 100) return { label: "Junior Detective", emoji: "🔎" };
  return { label: "Trainee", emoji: "🧢" };
}
