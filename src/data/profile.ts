import { stations } from "./exhibitions.ts";
export const profile = {
  name: "Mallikarjun Mohan Badiger",
  title:
    "Full-Stack Developer · MERN Stack Developer · MCA Student · Startup Founder",
  about:
    "I am a passionate full-stack developer from North Karnataka, currently pursuing my Master of Computer Applications. I enjoy developing scalable applications, solving real-world problems and creating innovative technology products. I am also building UK RentServe, a startup connecting local service providers, property owners and customers.",
  email: "",
  github: "",
  linkedin: "",
  resume: "/resume/mallikarjun-badiger.pdf",
};
export const worlds = [
  [
    "Developer Headquarters",
    "About me",
    "Meet the developer behind the universe.",
    "#bded78",
  ],
  [
    "Education Galaxy",
    "Education",
    "Orbit the milestones of my education.",
    "#bca2ff",
  ],
  [
    "Technology Laboratory",
    "Skills",
    "Discover the tools I build with.",
    "#74e1c3",
  ],
  [
    "Project Universe",
    "Projects",
    "Travel between nine project islands.",
    "#80beff",
  ],
  [
    "Achievement Museum",
    "Achievements",
    "Explore awards and certificates.",
    "#ffc978",
  ],
  [
    "Startup City",
    "Startup",
    "Discover UK RentServe in North Karnataka.",
    "#ffa784",
  ],
  [
    "Contact Space Station",
    "Contact",
    "Get in touch for work and collaboration.",
    "#98cfff",
  ],
] as const;
export const education = [
  ["MCA", "Bagalkot University · Currently pursuing"],
  ["BCA", "KLE BCA College, Mahalingpur · Graduated in 2026 · 88%"],
  ["PUC", "57%"],
  ["SSLC", "85%"],
];
export const skills: Record<string, Record<string, string>> = {
  Frontend: {
    HTML: "Structure accessible web pages.",
    CSS: "Style layouts and responsive interfaces.",
    JavaScript: "Create interactive application behavior.",
    "React.js": "Build component-based interfaces.",
    "Tailwind CSS": "Compose utility-based layouts.",
    "Three.js": "Render interactive 3D experiences.",
  },
  Backend: {
    "Node.js": "Run JavaScript services.",
    "Express.js": "Define server routes and middleware.",
    "REST APIs": "Connect clients and services.",
    JWT: "Represent signed authentication claims.",
    "Socket.IO": "Exchange real-time events.",
  },
  Database: {
    MongoDB: "Store document data.",
    Mongoose: "Model MongoDB documents.",
    Redis: "Cache frequently used data.",
    SQL: "Query relational databases.",
  },
  Other: {
    Python: "Automate tasks and process data.",
    "AI and Machine Learning":
      "Analyze patterns and develop predictive models.",
    "React Native": "Build native mobile interfaces.",
    Expo: "Develop and package mobile apps.",
    Git: "Track source changes.",
    GitHub: "Collaborate on source code.",
    Postman: "Test API requests.",
    Cloudflare: "Deliver applications at the edge.",
    Vercel: "Host web applications.",
    Render: "Host application services.",
  },
};
export interface Project {
  name: string;
  description: string;
  stack: string[];
  features: string[];
  screenshots: string[];
  github: string;
  demo: string;
  status: string;
}
export const projects: Project[] = [
  "UK RentServe",
  "AIRA Voice Assistant",
  "Exam Question Paper Analyzer",
  "Agriculture Marketplace",
  "EduTrack / InternAI",
  "Blockchain Voting System",
  "Event Management System",
  "Digital Library Management System",
  "Interactive 3D E-commerce Website",
].map((name, i) => ({
  name,
  description: [
    "Connecting local service providers, property owners and customers in North Karnataka.",
    "A project exploring voice-assisted interaction.",
    "A project focused on examination question papers.",
    "A marketplace project for agriculture.",
    "An education and internship project.",
    "A project exploring blockchain-based voting.",
    "An event management project.",
    "A project focused on digital library management.",
    "An e-commerce project exploring interactive 3D.",
  ][i],
  stack: [],
  features: [],
  screenshots: [],
  github: "",
  demo: "",
  status: i === 0 ? "In development" : "Status not provided",
}));
export const awards = [
  ["Pahal Hackathon", "Sangli · First Prize"],
  ["TechNova", "Belagavi · Third Prize"],
  ["Ekathva 3.0", "Ballari · Third Prize"],
  ["IndiaNext", "Mumbai · Selected among Top 30 Teams"],
  ["Wave 3.0", "Bagalkot · Participant"],
  ["Hack Arena", "Hubballi · Participant"],
];
export const training = [
  ["Besant Technology", "45-day internship"],
  ["Frontend Development", "46 hours"],
  ["Backend Development", "46 hours"],
  ["AI and Machine Learning", "Certification"],
  ["TATA GenAI Data Analytics Job Simulation", "Job simulation"],
];
export const startup = [
  ["Mission", "Connect North Karnataka communities through technology."],
  [
    "Founder journey",
    "Mallikarjun is building UK RentServe while pursuing his MCA.",
  ],
  [
    "Platform vision",
    "Bring rental shops, property owners, students, customers and local electricians, plumbers, carpenters and painters together.",
  ],
  [
    "Delivery status",
    "In development. Implemented features and the planned release schedule have not been supplied.",
  ],
];
export const hello =
  "Meow! Welcome to Mallikarjun's Universe. I'm AIRA, your personal guide. Come with me and discover the journey of a developer, innovator and startup founder.";
export const goodbye =
  "Thank you for exploring Mallikarjun's Universe! Every great innovation begins with an idea. Let's build something amazing together. Meow!";
export function entries(w: number): string[][] {
  return [
    [
      [profile.name, profile.about],
      ["Profile photograph", profile.about],
    ],
    [...education].reverse(),
    stations.map(([name, tech]) => [name, tech]),
    projects.map((p) => [p.name, p.description]),
    [...awards, ...training],
    startup,
    [["Get in touch", "Job opportunities and collaborations"]],
  ][w];
}
