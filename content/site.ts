// Everything Brynn may want to reword lives in this file.
// Text in [square brackets] is a blank that still needs her real words.

export const site = {
  // Switch to true at launch. Until then the site asks search engines not to list it.
  live: false,
  name: "Brynn Rileigh",
  handle: "bybrynnrileigh",
  instagram: "https://www.instagram.com/bybrynnrileigh/",
  description:
    "Brynn Rileigh photographs couples, families, seniors, weddings and elopements in Virginia and beyond, on 35mm film, Super 8 and digital.",
};

export const sessions = [
  { slug: "couples", name: "Couples", line: "No occasion needed. Bring each other." },
  { slug: "engagements", name: "Engagements", line: "The in-between part, before all the planning." },
  { slug: "families", name: "Families", line: "Held, chased, carried and climbed on." },
  { slug: "seniors", name: "Seniors", line: "Cap and gown, or nothing like it." },
  { slug: "weddings", name: "Weddings", line: "The whole day, including the quiet bits." },
  { slug: "elopements", name: "Elopements", line: "Two of you, somewhere worth going." },
] as const;

export type SessionSlug = (typeof sessions)[number]["slug"];

export const reviews = [
  { quote: "[A favorite review goes here. Two or three sentences from a client, in their own words.]", name: "[Client name]", session: "[Type of session]" },
  { quote: "[A shorter review goes here.]", name: "[Client name]", session: "[Type of session]" },
  { quote: "[A shorter review goes here.]", name: "[Client name]", session: "[Type of session]" },
];

export const about = {
  intro: "I’m Brynn, a photographer based in Virginia, documenting love and lifestyle wherever you take me.",
  story: [
    "[Brynn’s story goes here: how she started, and what she loves about photographing people.]",
    "[A second paragraph: what a session with her feels like, and where she hopes to travel next.]",
  ],
  facts: ["[Fun fact one]", "[Fun fact two]", "[Fun fact three]"],
};

export const formats = [
  { name: "35mm film", text: "Real grain and warm color, one frame at a time." },
  { name: "Super 8", text: "Short moving clips that feel like a home movie." },
  { name: "Digital", text: "For low light, fast kids and everything in between." },
];

export const elopementSteps = [
  { title: "Tell me the idea", text: "A place, a season, or just a feeling. It doesn’t need to be a plan yet." },
  { title: "We shape the day", text: "We talk through the location, the light and how you want the hours to go." },
  { title: "You get married", text: "You two stay in the moment. I’ll be there with film, Super 8 and digital." },
];
