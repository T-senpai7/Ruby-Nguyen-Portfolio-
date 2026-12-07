/* ------------------------------------------------------------------ */
/*  Real content sourced from vohongngocnguyen.wixsite.com/learning-journey */
/* ------------------------------------------------------------------ */

export const IMAGES = {
  portrait: "./images/portrait.webp",
  playback: "./images/playback.webp",
  akc: "./images/akc.webp",
  tripleR: "./images/tripleR.webp",
  ramona: "./images/ramona.webp",
  antarctica: "./images/antarctica.webp",
  trouble: "./images/trouble.webp",
  clouds: "./images/clouds.webp",
  inked: "./images/inked.webp",
  writing: "./images/writing.webp",
  dongnai: "./images/dongnai.webp",
};

/* ---------------------------------- */

export type Category =
  | "Event"
  | "Internship"
  | "Broadcast"
  | "Editorial"
  | "Client"
  | "Exhibition"
  | "Writing";

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: Category;
  format: string;
  role: string;
  location?: string;
  audience?: string;
  brief: string;
  tags: string[];
  img: string;
  year?: string;
  link?: { label: string; url: string };
  highlights?: string[];
  homeCaption?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "playback-film-festival",
    index: "01",
    title: "PlayBack Film Festival",
    category: "Event",
    format: "University Event Project",
    role: "Communication Strategist & Event Staff",
    location: "ACMI & RMIT, Melbourne",
    audience:
      "RMIT Media students and young adults interested in media — extending to their friends and families, sponsors, media outlets, influencers and industry professionals.",
    brief:
      "A student-led celebration showcasing media projects created by and for students. Under the theme “Connected”, the festival highlights how media brings people together across cultures, while “Rising Star” symbolises the emerging talent of a new generation. It embraces authenticity, creativity and community — a space where young storytellers can be truly seen, heard and celebrated.",
    tags: ["Strategy", "Event", "Community"],
    img: IMAGES.playback,
    homeCaption:
      "Ruby’s team grew the festival’s Instagram account to over 300 followers in under three months.",
    highlights: [
      "Our team grew the festival’s Instagram account to over 300 followers in under three months.",
      "I baked with two other team members and filmed the process. Our recap became the bake sale’s most-viewed video.",
      "After the fundraiser, the team donated $1,050 each to ANTAR and a GoFundMe campaign and set aside $158 for the next class.",
    ],
  },
  {
    slug: "artists-for-kids-culture",
    index: "02",
    title: "Artists for Kids Culture",
    category: "Internship",
    format: "Social Media Creator Internship & Event",
    role: "Social Media Creator & Event Staff",
    location: "Melbourne",
    brief:
      "An internship exploring digital communication at Artists for Kids Culture (AKC) to support its mission of making arts accessible to disadvantaged children. Three main areas: promoting featured artists and artworks on social media, producing event videos to drive auction engagement, and supporting PR alongside hosts Brian Nankervis, Dylan Lewis and guest Ella Hooper — connecting digital strategy with real-world fundraising impact and non-profit communications.",
    tags: ["Social Media", "Non-profit", "Video"],
    img: IMAGES.akc,
  },
  {
    slug: "triple-r-radio",
    index: "03",
    title: "Triple R Radio Show",
    category: "Broadcast",
    format: "University Project — Radio",
    role: "Host, Scriptwriter & Runsheet Coordinator",
    brief:
      "A community-radio program exploring social, cultural and scientific issues through three segments: unpacking misconceptions around OCD with expert discussion, investigating organ donation in Victoria through statistics and a personal interview, and exploring magpie communication research tied to Melbourne’s local culture. The show aims to inform, engage and encourage critical reflection while demonstrating the structure and style of contemporary community radio.",
    tags: ["Radio", "Hosting", "Scriptwriting"],
    img: IMAGES.tripleR,
    homeCaption:
      "A community radio show on OCD, organ donation in Victoria and magpie communication.",
    link: {
      label: "Listen to the radio show",
      url: "https://www.rrr.org.au/explore/programs/room-with-a-view/episodes/37924-room-with-a-view-28-april-2026",
    },
  },
  {
    slug: "ramona-magazine",
    index: "04",
    title: "Ramona Magazine",
    category: "Internship",
    format: "Remote Internship",
    role: "Communication & Design Intern",
    brief:
      "Supporting Ramona Magazine in content creation, digital design and marketing to grow brand presence and audience engagement — writing social media content, designing graphics, newsletters and promotional materials, and assisting with marketing and PR while maintaining a consistent editorial voice. The role included onboarding into Ramona’s editorial style, researching its archive, audience and competitors, and supporting a proposed print anthology through audience, funding and viral marketing research.",
    tags: ["Editorial", "Design", "Marketing"],
    img: IMAGES.ramona,
    homeCaption:
      "Ruby’s post about building a life away from home received 3.2K views and 32 shares.",
    highlights: [
      "My Instagram post “For anyone building a life away from home” received 3.2K views, 62 likes and 32 shares.",
      "“Ways to practice self-compassion in the new year” received 2.4K views, 72 likes and 8 shares.",
      "As part of the intern team, I helped coordinate writing and artwork for The Ramona Anthology 2026.",
    ],
  },
  {
    slug: "creative-antarctica",
    index: "05",
    title: "Creative Antarctica",
    category: "Client",
    format: "Client Project — RMIT Gallery (RMIT Cultures)",
    role: "Website Designer & Artefact Designer",
    brief:
      "A campaign concept for RMIT Gallery’s upcoming “Antarctica” exhibition in 2026 — Creative Antarctica Expedition: Beyond the Eyes. As website designer and artefact creator, I contributed to the landing-page video, social media video posts and visual assets communicating the exhibition’s conceptual and aesthetic direction — a cohesive digital journey connecting audiences to the emotional and ecological narratives of Antarctica, in line with RMIT Gallery’s mission around sustainability and climate awareness.",
    tags: ["Web Design", "Video", "Campaign"],
    img: IMAGES.antarctica,
    link: {
      label: "View the campaign",
      url: "https://drive.google.com/drive/folders/1DCLcC3TJmAl8-kLyXa7pdYfqm6fp3bPy",
    },
    year: "2026",
  },
  {
    slug: "staying-with-the-trouble",
    index: "06",
    title: "Staying with the Trouble of Trouble",
    category: "Exhibition",
    format: "Studio Exhibition — Multimedia Installation",
    role: "Photographer, Videographer, Poster Maker, BTS Capturer & Organizer",
    location: "Melbourne",
    brief:
      "A multimedia installation exploring how Melbourne audiences perceive ecological issues — air pollution, climate change, litter and animal extinction — through paired photography and soundscapes, from coughing and breaking glass to bird calls and city ambience. Each photo links to a soundscape via QR code and hides a “fun fact” underneath, while visitors drop coloured counters to show prior knowledge. Inspired by Donna Haraway’s “staying with the trouble”, the work turns learning into an interactive blend of sound, image and play.",
    tags: ["Installation", "Photography", "Sound"],
    img: IMAGES.trouble,
    link: {
      label: "Visit the exhibition archive",
      url: "https://www.mediafactory.org.au/2025-sensing-climates-noticing-change/2025/10/24/ruby-beths-staying-with-the-trouble-of-troubles-exhibit/",
    },
  },
  {
    slug: "in-the-clouds",
    index: "07",
    title: "In the Clouds — Podcast",
    category: "Broadcast",
    format: "Podcast — Modernity & Global Issues",
    role: "Scriptwriter & Sound Editor",
    audience:
      "Passengers on a direct flight from Bulgaria to India who want more knowledge about global challenges, modernity and the Sustainable Development Goals.",
    brief:
      "A podcast offering passengers on direct flights from Bulgaria to India valuable insights into the global challenges confronting both nations. Each episode concentrates on a distinct Sustainable Development Goal, providing a deeper understanding of pertinent issues at 30,000 feet.",
    tags: ["Podcast", "SDGs", "Sound Editing"],
    img: IMAGES.clouds,
    link: {
      label: "Explore the podcast",
      url: "https://drive.google.com/drive/folders/16s6gTJ7BHUzUzwOYTrb2xDBCHL4shasi",
    },
  },
  {
    slug: "inked-magazine",
    index: "08",
    title: "Inked — Magazine",
    category: "Editorial",
    format: "Magazine — Art & Lifestyle",
    role: "Content, Editor & Photographer",
    audience:
      "18-to-35-year-olds who enjoy art, research tattoos, have self-confidence and are passionate about their work.",
    brief:
      "A magazine helping readers understand that tattoos are not just decorative art — they carry information about life, memories and personal experience. Eternal images, the silent language of the soul carved in ink; a meaningful journey and a symbol of strength and perseverance, creating a vivid work of art on the body.",
    tags: ["Magazine", "Photography", "Editing"],
    img: IMAGES.inked,
    link: {
      label: "Read the magazine",
      url: "https://drive.google.com/file/d/1SRrkgj5r3-izCYZIVzCQvOrcFP5XGAKW/view?usp=drivesdk",
    },
  },
  {
    slug: "tattoo-podcast",
    index: "09",
    title: "Tattoo — Podcast",
    category: "Broadcast",
    format: "Podcast — Art & Lifestyle",
    role: "Editor",
    audience:
      "18-to-35-year-olds who enjoy art, research tattoos, have self-confidence and are passionate about their work.",
    brief:
      "A podcast focused on tattoo art and the profound value these works bring. Guests share about choosing a tattoo, what it means to them and how they face social prejudice — affirming that tattoos are not only art on the skin but an expression of the self and personal values.",
    tags: ["Podcast", "Editing", "Interviews"],
    img: IMAGES.clouds,
    link: {
      label: "Listen to the podcast",
      url: "https://drive.google.com/file/d/1BKllOpSZu2Gm6AGENbz7tn1h71Yh_gHD/view?usp=drivesdk",
    },
  },
  {
    slug: "catch-your-moment",
    index: "10",
    title: "Catch Your Moment",
    category: "Writing",
    format: "Creative Writing Competition — 2nd Prize",
    role: "Copywriter",
    year: "2022",
    brief:
      "Won second prize in “CATCH YOUR MOMENT” — the most memorable moment of a high school year — organised by Students Up in 2022, a media community and events organiser for students. The piece I chose to write was about love, told from the hidden corner of those who never had a love affair during their student days.",
    tags: ["Copywriting", "Award", "Storytelling"],
    img: IMAGES.writing,
    link: {
      label: "Read the award-winning piece",
      url: "https://drive.google.com/file/d/1Fo63vxiH7brKDZuLhvqF94M5XXCkjq6v/view?usp=drivesdk",
    },
  },
];

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Event",
  "Internship",
  "Broadcast",
  "Editorial",
  "Client",
  "Exhibition",
  "Writing",
];

/* ---------------------------------- */

export const BIO = {
  fullName: "Vo Hong Ngoc Nguyen",
  nickname: "Ruby",
  greeting: "Hi! Nice to meet you. Thank you for visiting my site.",
  intro:
    "My full name is Vo Hong Ngoc Nguyen — however, my friends prefer to call me Ruby, which has a similar meaning to my Vietnamese name. Currently, I am a student at RMIT University, majoring in Professional Communications. This is where I talk about who I am and what I’ve been through.",
  approach:
    "Working as a content creator, I always seek new inspiration from my surroundings, flexibly deal with pressure, and focus on understanding my target audience. Not only do I focus on creating quality content, but I am also interested in using creative language and attractive images to impress my audience.",
  pullQuote:
    "Experimenting and learning are important parts of my creative process.",
};

export const CONTACT = {
  email: "nvhngoc0402@gmail.com",
  instagram: "https://www.instagram.com/pink_ruby0402",
  facebook: "https://www.facebook.com/ngocngocngoc333",
};

export const EDUCATION = [
  {
    years: "2018",
    tag: "Summer programme",
    school: "CSUN University — Los Angeles",
    title: "Summer study abroad",
    points: [
      "Gained communication skills by interacting with locals and other international students.",
      "Built time-management habits while studying far from home.",
    ],
  },
  {
    years: "2019–2022",
    tag: "Graduated",
    school: "Ngo Quyen High School",
    title: "Secondary & high school",
    points: [
      "Trained in writing — from essays to reading and analysing texts.",
      "Leadership & teamwork as team leader and choreographer.",
    ],
  },
  {
    years: "2023—now",
    tag: "Certified · Current",
    school: "SEUP RMIT & RMIT University",
    title: "Professional Communications",
    points: [
      "Data analysis and research through strategic analysis.",
      "Editing tools including Audacity and Adobe InDesign.",
    ],
  },
];

export const TOOLBOX = [
  { group: "Edit & Design", items: ["Adobe InDesign", "Audacity", "Canva"] },
  {
    group: "Research",
    items: ["Data analysis", "Strategic analysis", "Audience research"],
  },
  {
    group: "Make & Ship",
    items: [
      "Copywriting",
      "Scriptwriting",
      "Photography",
      "Sound editing",
      "Hosting",
    ],
  },
];

export const FIELD_NOTES = [
  "Team leader & choreographer in high school",
  "2nd prize — “Catch Your Moment”, Students Up 2022",
  "Summer at CSUN, Los Angeles, 2018",
  "Photos always “taken by me”",
];

export const TICKER_ITEMS = [
  "CONTENT CREATOR",
  "PROFESSIONAL COMMUNICATIONS — RMIT",
  "SAIGON ⇄ MELBOURNE",
  "OPEN TO INTERNSHIPS & COLLABS",
  "THE LEARNING JOURNEY — VOL. 01",
  "10 PROJECTS & COUNTING",
];

export const OPEN_TO = [
  {
    what: "Content & social media internships",
    note: "strategy → scripting → production",
  },
  {
    what: "Event communications",
    note: "festivals, exhibitions, non-profit events",
  },
  {
    what: "Editorial & magazine collabs",
    note: "writing, editing, layout, photography",
  },
  { what: "Radio, podcast & hosting", note: "runsheet to on-mic" },
];

export const INTERESTS = [
  {
    tag: "Movement",
    title: "Dancing & Performing Arts",
    note: "A passion nurtured since kindergarten at Dong Nai Children’s House — exploring rhythm, stage presence and storytelling through movement.",
  },
  {
    tag: "Audio",
    title: "Community Radio & Hosting",
    note: "Scripting, timing runsheets and going live on air — turning everyday social and cultural curiosity into engaging on-mic conversations.",
  },
  {
    tag: "Visuals",
    title: "Editorial & Photography",
    note: "Capturing candid moments, zine layouts and visual narratives that connect creative language with resonant imagery.",
  },
  {
    tag: "Culture",
    title: "Live Events & Community",
    note: "Working behind the scenes at film festivals, charity auctions and exhibitions to bring young storytellers and audiences together.",
  },
];

/* ---------------------------------- */

export interface Post {
  slug: string;
  title: string;
  author: string;
  date: string;
  read: string;
  excerpt: string;
  img: string;
  body: string[];
  gallery: { src: string; alt: string }[];
}

export const POSTS: Post[] = [
  {
    slug: "dong-nai-childrens-house",
    title:
      "Dong Nai Children’s House: A Childhood Journey With Many Memories and Ambitions.",
    author: "Ngoc Nguyen",
    date: "16 Jan 2024",
    read: "1 min read",
    excerpt:
      "It can be said that this is where my passion for dancing was nurtured. The reason is that I have been attached to this place since I was in kindergarten…",
    img: IMAGES.dongnai,
    gallery: [
      {
        src: "./images/dong-nai/01.webp",
        alt: "A basketball backboard above the outdoor court",
      },
      {
        src: "./images/dong-nai/02.webp",
        alt: "Wooden stairway leading to a tall, arched window",
      },
      {
        src: "./images/dong-nai/03.webp",
        alt: "Pale green façade of the Children’s House beneath a blue sky",
      },
      {
        src: "./images/dong-nai/04.webp",
        alt: "A metal playground ride beside the entrance steps",
      },
      {
        src: "./images/dong-nai/05.webp",
        alt: "Circular swings in front of the school windows",
      },
      {
        src: "./images/dong-nai/06.webp",
        alt: "Green spiral slide and ladder in the playground",
      },
      {
        src: "./images/dong-nai/07.webp",
        alt: "Chairs stacked on tables beside an open classroom window",
      },
      {
        src: "./images/dong-nai/08.webp",
        alt: "Musical instruments laid out in front of the chalkboard",
      },
      {
        src: "./images/dong-nai/09.webp",
        alt: "A tiled corridor lined with green doors",
      },
      { src: "./images/dong-nai/10.webp", alt: "A tree-lined walkway at dusk" },
      {
        src: "./images/dong-nai/11.webp",
        alt: "A statue on the lawn surrounded by trees",
      },
      {
        src: "./images/dong-nai/12.webp",
        alt: "Silhouettes of tall trees against an evening sky",
      },
    ],
    body: [
      "It can be said that this is where my passion for dancing was nurtured. The reason is that I have been attached to this place since I was in kindergarten and have participated in artistic activities until now. Its simple architecture has seen me grow, and it has become a faithful companion in every step of my artistic life. Every slide, swing, classroom, and even the tree — every detail is an important piece, connecting me to this place.",
      "Not only did I experience emotions on the dance floor, but I also captured each moment through my lens. The photo collection is not simply a repository of memories, but also a clear certification of my maturity and love for this place. This place is not only where I learn and perform, but it also adorns my artistic heart. The beautiful scenes here make me feel like I want to store memories not only in my heart but also embellished through photos that create inspiration for my photography.",
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter(
  (project) => project.homeCaption,
);
