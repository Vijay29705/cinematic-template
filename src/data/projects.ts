export interface ProjectRole {
  role: string;
  value: string;
}

export interface Credit {
  role: string;
  name: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  duration: string;
  camera: string;
  summary: string;
  description: string;
  roles: ProjectRole[];
  hero: string;
  bts: { src: string; caption: string }[];
  challenge: string;
  process: string[];
  quote: string;
  quoteBy: string;
  video: string;
  credits: Credit[];
}

export const projects: Project[] = [
  {
    slug: "the-weight-of-silence",
    index: "01",
    title: "The Weight of Silence",
    category: "Feature Documentary",
    year: "2025",
    duration: "74 min",
    camera: "ARRI Alexa Mini LF — Angénieux Optimo",
    summary:
      "A 74-minute journey across Iceland's vanishing glaciers, told entirely through the silence they leave behind.",
    description:
      "No narration. No score. Only wind, ice, water — and the long spaces between them. The film premiered at IDFA and has quietly travelled to eleven festivals since.",
    roles: [
      { role: "Direction", value: "Christoph Malik" },
      { role: "Cinematography", value: "Christoph Malik" },
      { role: "Editing", value: "Christoph Malik" },
    ],
    hero: "/media/film-silence.webp",
    bts: [
      {
        src: "/media/film-silence-bts1.webp",
        caption: "Week three — waiting for light over Vatnajökull",
      },
      {
        src: "/media/film-silence-bts2.webp",
        caption: "Winter scouting, highlands of the north",
      },
    ],
    challenge:
      "Climate stories had been told loudly for two decades. We chose the opposite — a film that never raises its voice. The brief was one word: quiet. The difficulty was keeping that discipline across nine weeks of footage, when every cut begged for explanation.",
    process: [
      "Nine weeks of observation before the camera was allowed an opinion. For the first three, we simply stood where the ice was leaving — no shots, no notes, only listening to what the landscape had to say.",
      "Honest hour only. Each day's best material was the first hour after first light, and we shot without interruption until the glacier's own schedule took over. Fifty-two days, fifty-two one-hour windows.",
      "The edit took fourteen months and fifty-three cuts of sound alone. The final film holds its first spoken word — a single sentence — at minute sixty-one.",
    ],
    quote: "Silence is the loudest instrument a camera owns.",
    quoteBy: "Festival jury note, IDFA 2025",
    video:
      "https://videos.pexels.com/video-files/2103099/2103099-hd_1920_1080_30fps.mp4",
    credits: [
      { role: "Direction", name: "Christoph Malik" },
      { role: "Cinematography", name: "Christoph Malik" },
      { role: "Editing", name: "Christoph Malik" },
      { role: "Sound Design", name: "Freja Nielsen" },
      { role: "Producer", name: "Elena Hartmann" },
      { role: "Color", name: "Marius Wolf" },
    ],
  },
  {
    slug: "liquid-gold",
    index: "02",
    title: "Liquid Gold",
    category: "Travel Film",
    year: "2024",
    duration: "12 min",
    camera: "ARRI Alexa 35 — K35 primes",
    summary:
      "A sensory portrait of Kerala's backwaters — three thousand kilometres of canals and one taste of monsoon light.",
    description:
      "Commissioned as a destination film, finished as a love letter. It won Best Travel Film at Ciclope and has been called 'the slowest luxury film ever made' — we take that as a compliment.",
    roles: [
      { role: "Direction", value: "Christoph Malik" },
      { role: "Cinematography", value: "Christoph Malik" },
      { role: "Editing", value: "Christoph Malik" },
    ],
    hero: "/media/film-gold.webp",
    bts: [
      {
        src: "/media/film-gold-bts1.webp",
        caption: "Houseboat sequences — dawn, no lights allowed",
      },
      {
        src: "/media/film-gold-bts2.webp",
        caption: "Aerial pass over the spillways",
      },
    ],
    challenge:
      "How do you make a luxury travel film feel like slow cinema? Every reference we were given moved at 60 frames a second and spoke in slogans. We asked the client for the opposite: 24 frames, natural light only, and permission to let the water do the selling.",
    process: [
      "Pre-production was a 40-page shot list reduced to a single paragraph. We decided the film would have no more than 40 shots in 12 minutes — an economy that terrified and thrilled the client in equal measure.",
      "We shot for 21 days across the monsoon, which became the film's visual backbone: rain as texture, water as colour, and light that changed every three minutes.",
      "The grade removed everything that wasn't necessary. Greens were pulled toward black, gold kept only where the title needed it. One palette, one temperature, end to end.",
    ],
    quote: "In Kerala, light is a liquid you learn to pour.",
    quoteBy: "Christoph Malik, director's statement",
    video:
      "https://videos.pexels.com/video-files/2169880/2169880-hd_1920_1080_30fps.mp4",
    credits: [
      { role: "Direction", name: "Christoph Malik" },
      { role: "Cinematography", name: "Christoph Malik" },
      { role: "Editing", name: "Christoph Malik" },
      { role: "Aerial", name: "Noah Fanning" },
      { role: "Producer", name: "Ananya Iyer" },
      { role: "Grade", name: "Marius Wolf" },
    ],
  },
  {
    slug: "neon-pilgrimage",
    index: "03",
    title: "Neon Pilgrimage",
    category: "Commercial / Night City",
    year: "2023",
    duration: "3 min",
    camera: "Sony Venice 2 — anamorphic",
    summary:
      "One night, four districts of Tokyo, zero artificial light — everything in frame is the city breathing.",
    description:
      "A midnight odyssey through Shibuya, Shinjuku, Golden Gai and Asakusa. Shot at ISO 800 with the city's own signage as the only source. It became one of the most-shared brand films of the year.",
    roles: [
      { role: "Direction", value: "Christoph Malik" },
      { role: "Cinematography", value: "Christoph Malik" },
      { role: "Editing", value: "Christoph Malik" },
    ],
    hero: "/media/film-neon.webp",
    bts: [
      {
        src: "/media/film-neon-bts1.webp",
        caption: "Rain worked for us — Akasaka, 2 a.m.",
      },
      {
        src: "/media/film-neon-bts2.webp",
        caption: "Light-trail tests, four stops underexposed",
      },
    ],
    challenge:
      "The brief asked for a commercial that felt like a pilgrimage. Tokyo after dark is a thousand films waiting to happen — the craft was in refusing 999 of them. No rigs, no gaffers, no sodium package lights: the city itself had to light the confession.",
    process: [
      "Three nights of recce without a camera, walking each district until the geometry of its light felt memorised.",
      "We exposed for the signs and let everything else fall where it wanted. Shadow became the primary subject; the film is 60% black by design.",
      "The cut moves forward only when the light intensity changes — a rhythm borrowed from Japanese temple architecture, not from commercial editing.",
    ],
    quote: "The city is the gaffer.",
    quoteBy: "Line note, night two of the shoot",
    video:
      "https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4",
    credits: [
      { role: "Direction", name: "Christoph Malik" },
      { role: "Cinematography", name: "Christoph Malik" },
      { role: "Editing", name: "Christoph Malik" },
      { role: "Client", name: "Maison Noir" },
      { role: "Producer", name: "Daisuke Mori" },
      { role: "Grade", name: "Marius Wolf" },
    ],
  },
  {
    slug: "a-thousand-rivers",
    index: "04",
    title: "A Thousand Rivers",
    category: "Documentary",
    year: "2022",
    duration: "58 min",
    camera: "ARRI Alexa Mini — vintage glass",
    summary:
      "Three generations of fishermen on the Mekong, and the river that is slowly letting go of them.",
    description:
      "Nine families, one houseboat, two monsoons. The film had to earn their trust before it could earn a single frame. It won Best Documentary at the Mumbai Film Festival and is still travelling.",
    roles: [
      { role: "Direction", value: "Christoph Malik" },
      { role: "Cinematography", value: "Christoph Malik" },
      { role: "Editing", value: "Christoph Malik" },
    ],
    hero: "/media/film-rivers.webp",
    bts: [
      {
        src: "/media/film-rivers-bts1.webp",
        caption: "Night reveal — the silhouettes of a working river",
      },
      {
        src: "/media/film-rivers-bts2.webp",
        caption: "Aerial passages over the channel",
      },
    ],
    challenge:
      "The river is leaving, and so is the knowledge that lived on it. The challenge was making a film about loss that feels like attendance, not reportage — presence over explanation, patience over drama.",
    process: [
      "We lived on the houseboat for two months before shooting a frame, until the crew became part of the morning rhythm rather than an interruption of it.",
      "Vintage glass, wide open, no tripods on the water. The gentle, constant motion of the boat became the film's breath.",
      "Every fishing sequence was shot whole — from the first knot to the last line of the day — and then edited to the pace of the river itself.",
    ],
    quote: "The river remembers every man who fished it.",
    quoteBy: "Grandfather Dok, 82, interviewed at dawn",
    video:
      "https://videos.pexels.com/video-files/2611250/2611250-hd_1920_1080_30fps.mp4",
    credits: [
      { role: "Direction", name: "Christoph Malik" },
      { role: "Cinematography", name: "Christoph Malik" },
      { role: "Editing", name: "Christoph Malik" },
      { role: "Sound", name: "Thao Nguyen" },
      { role: "Producer", name: "Sam Coleman" },
      { role: "Grade", name: "Marius Wolf" },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};