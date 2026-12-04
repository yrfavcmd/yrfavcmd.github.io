/*
  Your profile, focus areas, interests, socials and reading corner scrolls.
  Posts, projects, your photo, CV, journey and Orbi's answers are edited from the private admin page
  (yoursite/admin), and live in src/content.
*/
export const profile = {
  monogram: "C.M.D",
  fullName: "Chidinma Miracle Deborah",
  names: ["Chidinma", "Miracle", "Deborah"],
  username: "yrfavcmd",
  email: "favcmdmail@gmail.com",
  title: "Computer Science ~ Engineering",
  motto: "Improve to Impact",
  school: "Miva Open University",
  origin: "Anambra State, Nigeria",
  guideName: "Orbi",
  intro: { enabled: true }, // the curtain stays closed until the visitor clicks "Open the curtains"
};

export type SocialKey =
  | "medium" | "youtube" | "github" | "linkedin" | "behance" | "pinterest" | "facebook" | "instagram" | "threads" | "x";

export const socials: { key: SocialKey; label: string; url: string }[] = [
  { key: "github", label: "GitHub", url: "https://github.com/yrfavcmd" },
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/yrfavcmd" },
  { key: "behance", label: "Behance", url: "https://www.behance.net/yrfavcmd" },
  { key: "pinterest", label: "Pinterest", url: "https://www.pinterest.com/yrfavcmd" },
  { key: "medium", label: "Medium", url: "https://medium.com/@yrfavcmd" },
  { key: "youtube", label: "YouTube", url: "https://www.youtube.com/@yrfavcmd" },
  { key: "x", label: "X", url: "https://x.com/yrfavcmd" },
  { key: "threads", label: "Threads", url: "https://www.threads.com/@yrfavcmd" },
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/yrfavcmd" },
  { key: "facebook", label: "Facebook", url: "https://www.facebook.com/yrfavcmd" },
];

export const hero = {
  greeting: "Hello, universe. I am",
  line: "I build across software, embedded systems and robotics, turning curiosity into tools that make life better for real people.",
  ticker: ["Software", "Embedded Systems", "Robotics", "Research", "AI & Machine Learning", "Product Design", "Security", "Improve to Impact"],
};

export const about = {
  heading: "The story so far",
  paragraphs: [
    "I study Computer Science at Miva Open University and teach myself engineering on the side. Lectures give me the foundations; independent study pulls me toward circuits, sensors and machines. That pairing is exactly why I describe myself as Computer Science ~ Engineering.",
    "My roots are in Anambra State, Nigeria. I want to solve real problems at home across the South South and South East, then carry that impact across Africa.",
    "Where this path leads, I cannot say for certain. The direction is clear though: use technology and engineering to make a lasting difference in people's lives.",
  ],
  facts: [
    { label: "Studying", value: "Computer Science, Miva Open University" },
    { label: "Roots", value: "Anambra State, Nigeria" },
    { label: "Building", value: "Nano, robotics research on self modeling" },
    { label: "Off hours", value: "Stargazing and astronomy" },
  ],
  mottoNote:
    "Impact begins with growth. I work on myself consistently, because every improvement widens what I can give back.",
};

export type FocusTrack = { key: "software" | "embedded" | "robotics"; title: string; blurb: string; skills: string[] };

export const focus: FocusTrack[] = [
  {
    key: "software",
    title: "Software",
    blurb: "Shipping products end to end, from research and the first sketch to secure, automated, well documented code.",
    skills: [
      "Software Engineering",
      "AI & Machine Learning",
      "Product Design",
      "Web Design",
      "Security",
      "Data Analytics Basics",
      "Research",
      "Technical Documentation",
      "Automation",
    ],
  },
  {
    key: "embedded",
    title: "Embedded",
    blurb: "Where code meets the physical world through microcontrollers, sensors and firmware.",
    skills: [
      "Microcontrollers (Arduino, ESP32)",
      "Sensors & Actuators",
      "Firmware in C/C++",
      "Circuit Design & Prototyping",
      "Serial Protocols (UART, I2C, SPI)",
      "Soldering & Hardware Debugging",
      "IoT Systems",
    ],
  },
  {
    key: "robotics",
    title: "Robotics",
    blurb: "Machines that sense, move and learn about themselves, designed in CAD and refined through hands on tinkering.",
    skills: [
      "Self Modeling",
      "Testing Rigs",
      "Manual Data Handling",
      "Hands On Practicals",
      "Tinkering",
      "CAD Design (LibreCAD, Fusion 360, SolidWorks)",
    ],
  },
];

export const interests = {
  heading: "Where computing meets everything else",
  intro:
    "I read and dissect research beyond my lane, searching for the intersection where my studies can add real value.",
  fields: [
    "Economics",
    "Finance",
    "Policy",
    "Medicine",
    "Law",
    "Business",
    "Environment",
    "Psychology",
    "Philosophy",
    "Humanitarian Work",
  ],
  problemSolving:
    "I love problem solving and always look for fresh ways to add growth wherever I go.",
  astronomy: "The resting side of me. When the work pauses, I look up.",
};

/**
 * Reading corner scrolls in the Connect section.
 * These are short reflections written in your voice; edit or add as many as you like.
 */
export const scrolls: { title: string; text: string }[] = [
  {
    title: "On Improving",
    text: "Every version of me that learns something new can give a little more. Improvement is quiet and daily; impact is what it adds up to.",
  },
  {
    title: "On Problems",
    text: "A problem is a question the world has not answered yet. I like to sit with it long enough to hear what it is really asking.",
  },
  {
    title: "On Home",
    text: "Technology matters most when it reaches the people who need it. I build with Anambra, the South East, the South South and the whole of Africa in mind.",
  },
  {
    title: "On Machines",
    text: "Teaching a robot to understand itself teaches me the same loop: act, notice, compare, update. Then do it again, a little better.",
  },
  {
    title: "On the Stars",
    text: "When the work pauses, I look up. The sky reminds me that curiosity has no ceiling, and that small lights still travel far.",
  },
];
