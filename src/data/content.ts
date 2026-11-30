// Every fact on the site lives here. Nothing in this file is invented:
// it comes from the CV, the previous site, and the two product repositories.

export const person = {
  name: "Janesh E",
  email: "ekambaramjanesh@gmail.com",
  phone: "+91 78068 51741",
  phoneHref: "tel:+917806851741",
  location: "Chennai, India",
  github: "https://github.com/Janesh-e",
  linkedin: "https://www.linkedin.com/in/janesh-e-683457258",
  cv: "/cv.pdf",
};

export type Screen = {
  id: string;
  label: string;
  note: string;
  kind: "image" | "widgets" | "film";
  src?: string;
  alt?: string;
};

export type Product = {
  id: string;
  name: string;
  icon: string;
  line: string;
  status: string;
  facts: { term: string; detail: string }[];
  links: { label: string; href: string }[];
  screens: Screen[];
};

export const products: Product[] = [
  {
    id: "rheticus",
    name: "Rheticus",
    icon: "/work/rheticus/icon.png",
    line:
      "A local-first learning workbench. You bring any AI model; it keeps evidence of what you can actually do, and plans your next session from it.",
    status: "Live on the Microsoft Store, early beta",
    facts: [
      { term: "Platform", detail: "Windows desktop app, plus its marketing site" },
      {
        term: "AI",
        detail:
          "Nine agents as roles over one shared loop, a local MCP server for Claude Code and Codex, 15 portable SKILL.md workflows, any provider or a local model",
      },
      { term: "Stack", detail: "Tauri 2, Rust, React, TypeScript, SQLite with full-text and meaning search" },
      { term: "My part", detail: "Product, design, engineering, the AI harness, the site and the social content" },
    ],
    links: [
      { label: "rheticus.app", href: "https://rheticus.app" },
      { label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9N0LWD7TVW9N" },
    ],
    screens: [
      {
        id: "today",
        label: "Today",
        kind: "image",
        src: "/work/rheticus/today.webp",
        alt: "Rheticus Today screen: the next review, today's plan, minutes studied and the five states of knowing",
        note: "The planner ranks what to do next from recorded evidence. The model is never asked to guess.",
      },
      {
        id: "lesson",
        label: "Lesson",
        kind: "image",
        src: "/work/rheticus/lesson.webp",
        alt: "A Rheticus lesson on limits with a plotted tangent line and options to explain differently",
        note: "A tutor agent teaches part by part, runs code for figures, and ends on a three-question check.",
      },
      {
        id: "tracks",
        label: "Tracks",
        kind: "image",
        src: "/work/rheticus/tracks.webp",
        alt: "Rheticus Tracks screen listing learning tracks and their progress by area",
        note: "A goal becomes a roadmap of areas, modules and lessons, each with a mastery state.",
      },
      {
        id: "practice",
        label: "Practice",
        kind: "image",
        src: "/work/rheticus/practice.webp",
        alt: "Rheticus Practice hub with reviews due, quizzes and flashcards",
        note: "Reviews, quizzes and FSRS flashcards. AI marking waits for the learner to confirm it.",
      },
      {
        id: "notes",
        label: "Notes",
        kind: "image",
        src: "/work/rheticus/notes.webp",
        alt: "Rheticus Notes vault with a Markdown note and live preview",
        note: "A Markdown vault with maths, Mermaid and wiki links, searchable by keyword and by meaning.",
      },
      {
        id: "skills",
        label: "Skills",
        kind: "image",
        src: "/work/rheticus/skills.webp",
        alt: "Rheticus Skills library listing the Kircher skills",
        note: "Fifteen skills the agents follow, readable in the app and installable in coding agents.",
      },
    ],
  },
  {
    id: "hustlrmate",
    name: "HustlrMate",
    icon: "/work/hustlrmate/icon.png",
    line:
      "An accountability-partner platform. It pairs you with someone just as committed, and gives the two of you one place to prove you showed up.",
    status: "Live at hustlrmate.in",
    facts: [
      { term: "Platform", detail: "Web app, native Android app, Chrome extension and an admin portal" },
      {
        term: "Stack",
        detail: "React, FastAPI, PostgreSQL, WebSocket chat, Expo and React Native, Razorpay, Docker",
      },
      {
        term: "Inside",
        detail: "Partner matching, shared workspaces, a focus room, verified tasks, a site blocker that tells your partner",
      },
      { term: "My part", detail: "Product, full-stack and mobile engineering, brand, and the launch film" },
    ],
    links: [{ label: "hustlrmate.in", href: "https://hustlrmate.in" }],
    screens: [
      {
        id: "web",
        label: "Web",
        kind: "image",
        src: "/work/hustlrmate/site.webp",
        alt: "HustlrMate landing page: Find someone who won't quit before you do, with a shared weekly streak",
        note: "The landing page, with a shared week that shows who showed up.",
      },
      {
        id: "day",
        label: "A day, paired",
        kind: "image",
        src: "/work/hustlrmate/day.webp",
        alt: "HustlrMate split-flap clock at 13:30 beside a timeline of a paired day",
        note: "A paired day told on the product's split-flap clock: check-in, focus room, a verified task.",
      },
      {
        id: "android",
        label: "Android",
        kind: "widgets",
        note: "Home-screen widgets from the native Android app: today's tasks with the streak, and a live focus block.",
      },
      {
        id: "shield",
        label: "Chrome extension",
        kind: "image",
        src: "/work/hustlrmate/shield.webp",
        alt: "HustlrMate Shield blocking youtube.com after the daily allowance, offering more time with a reason sent to the partner",
        note: "Shield blocks distracting sites. Asking for more time tells your partner, with your reason.",
      },
      {
        id: "film",
        label: "Launch film",
        kind: "film",
        note: "A 26-second launch film I made in code for social media.",
      },
    ],
  },
];

export type Domain = "agents" | "rag" | "vision" | "nlp" | "tabular" | "robotics";

export type MLProject = {
  id: string;
  name: string;
  domain: Domain;
  domainLabel: string;
  summary: string;
  result?: { value: string; label: string };
  stack: string[];
  link?: { label: string; href: string };
  figure: string;
};

export const mlProjects: MLProject[] = [
  {
    id: "therasage",
    name: "TheraSage",
    domain: "agents",
    domainLabel: "LLM agents and speech",
    summary:
      "An emotional support companion. Voice or text comes in, DistilRoBERTa reads the emotion, and LangGraph runs stateful multi-node chains that bring in CBT tools, journaling and memory across sessions.",
    stack: ["PyTorch", "Transformers", "LangGraph", "LangSmith", "FastAPI", "STT, TTS, VAD"],
    link: { label: "Code on GitHub", href: "https://github.com/Janesh-e/TheraSage" },
    figure: "A message moving through a stateful agent graph with memory.",
  },
  {
    id: "astrochat",
    name: "AstroChat",
    domain: "rag",
    domainLabel: "Retrieval-augmented generation",
    summary:
      "A space-science chatbot. It retrieves from astronomy, astrophysics and cosmology sources and answers through conversational retrieval chains, so replies stay grounded in what it found.",
    stack: ["LangChain", "FAISS", "Transformers", "PyTorch", "FastAPI"],
    link: { label: "Code on GitHub", href: "https://github.com/Janesh-e/AstroChat-SpaceBot" },
    figure: "A query retrieving its nearest passages before an answer is written.",
  },
  {
    id: "nirman-netra",
    name: "Nirman Netra",
    domain: "vision",
    domainLabel: "Computer vision on satellite imagery",
    summary:
      "Monitors unauthorised construction from aerial imagery: detects buildings and their dimensions, flags water-body encroachment, and checks them against government records. Built for NCT Delhi's problem at Smart India Hackathon 2024.",
    result: { value: "91%", label: "detection accuracy" },
    stack: ["TensorFlow", "OpenCV", "Rasterio", "GeoPy", "Flask"],
    link: { label: "Models on GitHub", href: "https://github.com/Janesh-e/Nirman_Netra_Models" },
    figure: "A detector scanning an image tile and boxing a structure.",
  },
  {
    id: "toxin",
    name: "Toxin Detection",
    domain: "nlp",
    domainLabel: "Text classification",
    summary:
      "Sorts food-incident reports into hazard types and product categories with fine-tuned BERT models, served behind a FastAPI interface in Docker.",
    stack: ["Transformers", "PyTorch", "FastAPI", "Docker"],
    link: { label: "Code on GitHub", href: "https://github.com/Janesh-e/toxin-detection-app" },
    figure: "Report tokens weighted and routed to a hazard class.",
  },
  {
    id: "diabetes",
    name: "Diabetes risk model",
    domain: "tabular",
    domainLabel: "Healthcare ML, internship",
    summary:
      "Predicts diabetes risk from lab results and lifestyle data. I engineered more than eight domain features and stacked several base learners into one ensemble at Exposys Data Labs.",
    result: { value: "90%", label: "accuracy" },
    stack: ["scikit-learn", "Pandas", "NumPy", "Stacking ensemble"],
    figure: "Two classes split by a learned decision boundary.",
  },
  {
    id: "rover",
    name: "Autonomous rover navigation",
    domain: "robotics",
    domainLabel: "Robotics, path planning",
    summary:
      "The autonomous expedition code for the Ad Astra Mars rover: path planning, localisation and sensor fusion with computer vision, so the rover crosses rough ground and avoids obstacles. Finalist at the International Rover Challenge 2025.",
    result: { value: "95%", label: "obstacle avoidance" },
    stack: ["Python", "OpenCV", "Path planning", "Sensor fusion"],
    figure: "A planned path around obstacles on an occupancy grid.",
  },
];

export const loop = [
  {
    title: "Brief",
    text: "Write down what is true before anything is built: who it is for, what it must do, and what must never be faked.",
    where: "PRODUCT.md",
  },
  {
    title: "Spec",
    text: "Plan in documents an agent can read. Rheticus has 21 of them, from the learning model to the data model.",
    where: "docs/",
  },
  {
    title: "Build",
    text: "Agents do the heavy lifting, steered by skills I write once and reuse across projects.",
    where: "Claude Code, Codex, SKILL.md",
  },
  {
    title: "Review",
    text: "Tests, screenshots at desktop and phone sizes, and design audits. Agents check the work of agents.",
    where: "Tests and screenshot reviews",
  },
  {
    title: "Ship",
    text: "Store listings, Play and Chrome Web Store policy, the launch film and the posts, through the same loop.",
    where: "Microsoft Store, web, Android",
  },
];

// Projects in the stack graph, in display order
export const graphProjects = [
  { id: "rheticus", name: "Rheticus" },
  { id: "hustlrmate", name: "HustlrMate" },
  { id: "voice-work", name: "Voice agents at NetoAI" },
  { id: "therasage", name: "TheraSage" },
  { id: "astrochat", name: "AstroChat" },
  { id: "nirman-netra", name: "Nirman Netra" },
  { id: "toxin", name: "Toxin Detection" },
  { id: "diabetes", name: "Diabetes risk" },
  { id: "rover", name: "Rover navigation" },
] as const;

export type GraphProjectId = (typeof graphProjects)[number]["id"];

/** Graph projects that can't be linked or shown, with the reason. */
export const privateProjects: Partial<Record<GraphProjectId, string>> = {
  "voice-work": "Built at NetoAI, so it isn't public.",
};

export type Skill = { id: string; name: string; icon?: string; used: GraphProjectId[] };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Models and machine learning",
    skills: [
      { id: "python", name: "Python", icon: "python", used: ["therasage", "astrochat", "nirman-netra", "toxin", "diabetes", "rover", "hustlrmate", "rheticus"] },
      { id: "pytorch", name: "PyTorch", icon: "pytorch", used: ["therasage", "astrochat", "toxin"] },
      { id: "tensorflow", name: "TensorFlow", icon: "tensorflow", used: ["nirman-netra"] },
      { id: "sklearn", name: "scikit-learn", icon: "sklearn", used: ["diabetes"] },
      { id: "hf", name: "Transformers", icon: "huggingface", used: ["therasage", "astrochat", "toxin"] },
      { id: "opencv", name: "OpenCV", icon: "opencv", used: ["nirman-netra", "rover"] },
      { id: "geo", name: "Rasterio and GeoPy", used: ["nirman-netra"] },
      { id: "planning", name: "Path planning", used: ["rover"] },
    ],
  },
  {
    title: "LLMs and agents",
    skills: [
      { id: "agents", name: "Agent loops and tool use", used: ["rheticus", "therasage", "voice-work"] },
      { id: "langgraph", name: "LangGraph", icon: "langchain", used: ["therasage"] },
      { id: "langchain", name: "LangChain", icon: "langchain", used: ["astrochat"] },
      { id: "rag", name: "RAG and embeddings", used: ["astrochat", "rheticus"] },
      { id: "faiss", name: "FAISS", used: ["astrochat"] },
      { id: "mcp", name: "MCP servers", icon: "claude", used: ["rheticus"] },
      { id: "skills", name: "Agent skills", icon: "claude", used: ["rheticus"] },
    ],
  },
  {
    title: "Voice AI",
    skills: [
      { id: "voice-agents", name: "Voice agents", used: ["voice-work"] },
      { id: "asr", name: "Speech recognition (ASR)", used: ["voice-work", "therasage"] },
      { id: "tts", name: "Text to speech (TTS)", used: ["voice-work", "therasage"] },
      { id: "elevenlabs", name: "ElevenLabs", icon: "elevenlabs", used: ["voice-work"] },
      { id: "gemini-audio", name: "Gemini audio models", icon: "gemini", used: ["voice-work"] },
      { id: "qwen-speech", name: "Qwen ASR and TTS", used: ["voice-work"] },
      { id: "nemotron-asr", name: "Nemotron ASR", icon: "nvidia", used: ["voice-work"] },
      { id: "open-tts", name: "Chatterbox, Kokoro, Maya, Voxtral, Soprano, Magpie", used: ["voice-work"] },
      { id: "voice-deploy", name: "End-to-end model and agent deployment", used: ["voice-work"] },
    ],
  },
  {
    title: "Products and platforms",
    skills: [
      { id: "react", name: "React and TypeScript", icon: "react", used: ["rheticus", "hustlrmate"] },
      { id: "fastapi", name: "FastAPI", icon: "fastapi", used: ["hustlrmate", "therasage", "astrochat", "toxin"] },
      { id: "flask", name: "Flask", icon: "flask", used: ["nirman-netra"] },
      { id: "tauri", name: "Tauri and Rust", icon: "tauri", used: ["rheticus"] },
      { id: "rn", name: "React Native and Expo", icon: "expo", used: ["hustlrmate"] },
      { id: "postgres", name: "PostgreSQL", icon: "postgres", used: ["hustlrmate"] },
      { id: "sqlite", name: "SQLite", icon: "sqlite", used: ["rheticus"] },
      { id: "docker", name: "Docker", icon: "docker", used: ["hustlrmate", "toxin"] },
      { id: "chrome", name: "Chrome extensions", icon: "chrome", used: ["hustlrmate"] },
    ],
  },
];

export const alsoUsed = ["Keras", "spaCy", "NLTK", "Pinecone", "LoRA and QLoRA", "MLflow", "DVC", "Google Cloud", "R", "C and C++", "Java", "Vue.js", "Bash", "Git"];

export const experience = [
  {
    when: "Jan 2026 to now",
    role: "SDE-1, voice AI",
    org: "NetoAI",
    points: [
      "Build voice agents and take them to production, owning the end-to-end deployment of both the models and the agents.",
      "Work across speech providers and open models: ElevenLabs, Gemini, Qwen ASR and TTS, NVIDIA Nemotron ASR, and TTS models including Maya, Chatterbox, Voxtral, Kokoro, Soprano and Magpie.",
      "Develop with AI coding agents in the loop, from the first spec to the release.",
    ],
  },
  {
    when: "Oct 2024 to Mar 2025",
    role: "Software and AI subsystem",
    org: "Ad Astra Rover Team, Sri Sairam Engineering College",
    points: [
      "Built the autonomous navigation for a Mars rover prototype: 95% obstacle avoidance with path planning and localisation.",
      "Fused computer vision with sensor data for real-time decisions on rough terrain.",
    ],
  },
  {
    when: "May 2024 to Jun 2024",
    role: "Data Scientist Intern",
    org: "Exposys Data Labs, remote",
    points: [
      "Engineered 8+ features from patient lab results and lifestyle data.",
      "Built a stacking ensemble that predicts diabetes risk at 90% accuracy.",
    ],
  },
  {
    when: "Jan 2024 to Mar 2024",
    role: "Data Science Internship Trainee",
    org: "Corizo, remote",
    points: [
      "Worked through the full workflow, from data collection to modelling and evaluation.",
      "Built predictive models in Python and scikit-learn for stock prices and wine quality.",
    ],
  },
  {
    when: "Sep 2023 to Dec 2023",
    role: "Mentor, Mathematics for Data Science 2",
    org: "IIT Madras BS programme, remote",
    points: ["Mentored 10+ students through linear algebra, probability and statistics as used in data science."],
  },
];

export const education = [
  {
    degree: "BTech, Computer Science and Business Systems",
    school: "Sri Sairam Engineering College, Chennai",
    when: "2022 to 2026",
    score: "CGPA 8.91",
  },
  {
    degree: "BS, Data Science and Applications",
    school: "Indian Institute of Technology Madras",
    when: "2022 to 2028, expected",
    score: "CGPA 8.48",
  },
  {
    degree: "Class XII, Science with Biology and Mathematics",
    school: "N.S.N Memorial Senior Secondary School, CBSE",
    when: "2020 to 2022",
    score: "90.2%",
  },
];

export const wins = [
  { what: "Finalist, Smart India Hackathon", when: "December 2024", detail: "An AI platform that flags unauthorised buildings from satellite imagery for NCT Delhi." },
  { what: "Finalist, International Rover Challenge", when: "January 2025", detail: "Wrote the autonomous expedition code for the team's Mars rover." },
  { what: "GATE 2025 in Data Science and AI", when: "February 2025", detail: "Qualified the national exam with an all-India rank of 5618." },
];

export type Certificate = { title: string; provider: "NPTEL" | "Udemy" | "IIT Bombay"; date: string; image: string };

export const certificates: Certificate[] = [
  { title: "Introduction to Machine Learning", provider: "NPTEL", date: "Oct 2024", image: "/certificates/nptel/NPTEL - Introduction to Machine Learning.jpg" },
  { title: "Software Testing", provider: "NPTEL", date: "Oct 2024", image: "/certificates/nptel/NPTEL - Software Testing.jpg" },
  { title: "Computer Networks and Internet Protocol", provider: "NPTEL", date: "Apr 2025", image: "/certificates/nptel/NPTEL - Computer Networks and Internet Protocol.jpg" },
  { title: "Introduction to Internet of Things", provider: "NPTEL", date: "Apr 2025", image: "/certificates/nptel/NPTEL - Introduction To Internet Of Things.jpg" },
  { title: "Programming in Java", provider: "NPTEL", date: "Oct 2023", image: "/certificates/nptel/NPTEL - Programming in Java.jpg" },
  { title: "Project Development Using Java", provider: "Udemy", date: "May 2025", image: "/certificates/udemy/Project_development_using_Java.jpg" },
  { title: "Master in Product Design, Development and Prototyping", provider: "Udemy", date: "May 2025", image: "/certificates/udemy/Master_in_Product_Design_and_Development_and_Prototyping.jpg" },
  { title: "Professional Diploma in Agile and Project Management", provider: "Udemy", date: "Apr 2024", image: "/certificates/udemy/Professional_Diploma_in_Agile_&_Project_Management.jpg" },
  { title: "Management Skills Training", provider: "Udemy", date: "May 2024", image: "/certificates/udemy/Management_skills_training.jpg" },
  { title: "Excel Dashboards", provider: "Udemy", date: "May 2024", image: "/certificates/udemy/Excel_Dashboards.jpg" },
  { title: "Python", provider: "IIT Bombay", date: "Apr 2024", image: "/certificates/iitb-spoken-tutorial/Spoken tutorial - Python.jpg" },
  { title: "Git", provider: "IIT Bombay", date: "May 2025", image: "/certificates/iitb-spoken-tutorial/Spoken tutorial - Git.jpg" },
  { title: "C", provider: "IIT Bombay", date: "Apr 2023", image: "/certificates/iitb-spoken-tutorial/Spoken tutorial - C.jpg" },
];

export const routes = [
  {
    who: "Hiring for an AI or ML role",
    what: "Send the role and the team. My CV is one click away at the top of the page.",
    subject: "Role: ",
  },
  {
    who: "You have a product to build",
    what: "Tell me what it should do and for whom. I take products from idea to store listing.",
    subject: "Project: ",
  },
  {
    who: "Let's build something together",
    what: "Open source, research, a side project with AI at its centre. I'm interested.",
    subject: "Collaboration: ",
  },
];

/* ------------------------------------------------------------------
   Studio: the freelance web-work page at /studio
   The three sites are concept builds for fictional businesses, hosted from
   github.com/Janesh-e/demo-websites. Screens were captured from the live sites.
   ------------------------------------------------------------------ */

export type StudioFeature = {
  id: string;
  label: string;
  detail: string;
  screen: string;
  /** where the feature sits on the screen, in % of the frame */
  spot: [number, number];
};

export type StudioSite = {
  id: string;
  name: string;
  kind: string;
  line: string;
  url: string;
  urlLabel: string;
  code: string;
  /** the whole home page, top to bottom, for the hover scroll */
  page: string;
  stack: string;
  screens: {
    id: string;
    src: string;
    alt: string;
    /** address shown in the frame when the screen isn't the home page */
    url?: string;
    /** replaces "Captured from the live site." when the screen was staged */
    note?: string;
  }[];
  features: StudioFeature[];
  /** a second place to open, such as an owner portal */
  extra?: { label: string; href: string };
};

const demoBase = "https://janesh-e.github.io/demo-websites";
const demoCode = "https://github.com/Janesh-e/demo-websites/tree/main";

export const studioSites: StudioSite[] = [
  {
    id: "gaming-fever",
    name: "Gaming Fever",
    kind: "Gaming lounge, Bengaluru",
    line: "A site for a late-night gaming lounge, with the tools to run it. Visitors pick their exact station on a 3D floor plan or just ask the AI concierge, and the owner sees every booking and enquiry in a portal of their own.",
    url: `${demoBase}/gaming-fever/`,
    urlLabel: "janesh-e.github.io/demo-websites/gaming-fever",
    code: `${demoCode}/gaming-fever`,
    page: "/work/studio/gf-page.webp",
    stack: "React, Three.js, OpenRouter, Cloudflare",
    extra: { label: "Open the owner portal", href: `${demoBase}/gaming-fever/admin/` },
    screens: [
      { id: "home", src: "/work/studio/gf-home.webp", alt: "Gaming Fever home page: Play after dark, with Book a session and Explore games buttons over a red-lit lounge" },
      { id: "booking", src: "/work/studio/gf-booking.webp", alt: "Gaming Fever booking: a 3D floor plan of PC stations beside a session builder with date, duration and start times" },
      { id: "concierge", src: "/work/studio/gf-concierge.webp", alt: "Fever Desk chat: a guest asks what's free for four tonight, the concierge compares a PS5 couch with PC stations, then offers a booking card for tomorrow 8 to 10 PM at ₹700", note: "Sample conversation, run through the real booking card." },
      { id: "admin", src: "/work/studio/gf-admin.webp", alt: "Gaming Fever owner portal overview: bookings, revenue and occupancy today, a 7-day revenue chart and the sessions coming up next", url: "janesh-e.github.io/demo-websites/gaming-fever/admin" },
      { id: "planner", src: "/work/studio/gf-planner.webp", alt: "Owner portal day planner: every station by hour, with bookings, walk-ins and a booking made by the AI concierge selected", url: "janesh-e.github.io/demo-websites/gaming-fever/admin" },
      { id: "inbox", src: "/work/studio/gf-inbox.webp", alt: "Owner portal inbox: a company asks to book the whole PC Arena, with a drafted reply that quotes 6 stations for 3 hours at ₹3,240", url: "janesh-e.github.io/demo-websites/gaming-fever/admin", note: "Sample draft, written from the portal's live prices." },
    ],
    features: [
      { id: "first-move", label: "Two clear first moves", detail: "The first screen says what the place is and offers two choices: book a session or browse the games.", screen: "home", spot: [15, 55] },
      { id: "floor", label: "Pick your station in 3D", detail: "An orbitable floor plan of the lounge. Every station is also a button, so it works by keyboard and without 3D.", screen: "booking", spot: [31, 52] },
      { id: "slots", label: "Slot booking with a live total", detail: "Choose the date, duration and start time and the price updates as you go.", screen: "booking", spot: [78, 78] },
      { id: "concierge", label: "An AI concierge that books", detail: "Fever Desk answers from the lounge's own prices, games and live availability, then turns a request into a booking the guest confirms. Parties and complaints go to the owner's inbox. If the AI is unavailable, it still answers the common questions.", screen: "concierge", spot: [83, 79] },
      { id: "portal", label: "An owner portal", detail: "Today's bookings, revenue and occupancy at a glance. Prices and sold-out items changed here show up on the site and in the concierge straight away.", screen: "admin", spot: [48, 27] },
      { id: "planner", label: "Every station, hour by hour", detail: "A day planner for all 12 stations. Check guests in, cancel, and see which bookings came from the AI.", screen: "planner", spot: [80, 55] },
      { id: "replies", label: "Replies drafted by AI", detail: "Enquiries from Instagram, email and the concierge land in one inbox. AI drafts a reply from the current prices, and the owner edits it before sending.", screen: "inbox", spot: [72, 49] },
    ],
  },
  {
    id: "gridline",
    name: "Gridline Kart Club",
    kind: "Electric karting track, Bengaluru",
    line: "A site for an outdoor karting venue. You explore the circuit in 3D, race a timed lap, look round the karts and book a heat for your group.",
    url: `${demoBase}/gridline-karting/`,
    urlLabel: "janesh-e.github.io/demo-websites/gridline-karting",
    code: `${demoCode}/gridline-karting`,
    page: "/work/studio/gk-page.webp",
    stack: "React, Vite, Three.js",
    screens: [
      { id: "home", src: "/work/studio/gk-home.webp", alt: "Gridline home page: Find your fast line, with a driver in a yellow electric kart" },
      { id: "circuit", src: "/work/studio/gk-circuit.webp", alt: "Gridline circuit: a 3D model of the track beside a track guide listing its corners" },
      { id: "fleet", src: "/work/studio/gk-fleet.webp", alt: "Gridline fleet: a 3D electric kart with a steering control and specifications" },
      { id: "booking", src: "/work/studio/gk-grid.webp", alt: "Gridline booking: heat types and prices beside a calendar of start times and a driver count" },
    ],
    features: [
      { id: "circuit", label: "The track in 3D", detail: "Orbit the circuit from above, with a track guide that names each corner.", screen: "circuit", spot: [37, 53] },
      { id: "trial", label: "A playable time trial", detail: "Race a three-sector lap and the site replays your personal best. It keeps people on the page.", screen: "circuit", spot: [93, 18] },
      { id: "garage", label: "Kart garage", detail: "Turn the steering wheel and look round adult and junior karts, built from original 3D geometry.", screen: "fleet", spot: [33, 56] },
      { id: "group", label: "Booking that knows your group", detail: "Pick a heat type and the number of drivers, and the open slots and the total follow your group.", screen: "booking", spot: [86, 27] },
    ],
  },
  {
    id: "weft-hour",
    name: "Weft Hour",
    kind: "Independent clothing label",
    line: "A storefront for a small clothing label. Instead of a product grid, you browse a rail of garments, pull one forward and turn it round before adding it to your bag.",
    url: `${demoBase}/weft-hour/`,
    urlLabel: "janesh-e.github.io/demo-websites/weft-hour",
    code: `${demoCode}/weft-hour`,
    page: "/work/studio/wh-page.webp",
    stack: "React, Vite, Three.js",
    screens: [
      { id: "rack", src: "/work/studio/wh-rack.webp", alt: "Weft Hour fitting room: four garments hanging on a 3D clothing rail" },
      { id: "inspect", src: "/work/studio/wh-inspect.webp", alt: "Weft Hour garment view: the Field Jacket pulled forward with zoom controls, sizes and a size guide" },
      { id: "edit", src: "/work/studio/wh-edit.webp", alt: "Weft Hour collection: four products with names, prices and category filters" },
    ],
    features: [
      { id: "rail", label: "A rail you browse like a real one", detail: "Scroll, drag, swipe or use the arrow keys to move along the rail.", screen: "rack", spot: [46, 58] },
      { id: "turn", label: "Turn it round and zoom in", detail: "Pick a garment and it comes forward. See the front and back and zoom into the detail.", screen: "inspect", spot: [36, 89] },
      { id: "sizes", label: "Sizes and a size guide", detail: "Choose a size beside the garment, with measurements one tap away.", screen: "inspect", spot: [81, 67] },
      { id: "shop", label: "Collection, bag and checkout", detail: "A filterable collection, a bag and a demo checkout, which also work in a plain photo view without 3D.", screen: "edit", spot: [87, 19] },
    ],
  },
];

export type StudioOffer = { title: string; text: string; seen: string[] };

export const studioOffers: StudioOffer[] = [
  {
    title: "Business sites",
    text: "A fast, clear site that says what you do and gets people to call, visit or book.",
    seen: ["gaming-fever", "gridline", "weft-hour"],
  },
  {
    title: "Bookings and reservations",
    text: "Slots, group sizes, prices and a confirmation, like the lounge and the karting track above.",
    seen: ["gaming-fever", "gridline"],
  },
  {
    title: "Owner portals",
    text: "Bookings, enquiries and prices in one place, so you run the business from the same system your customers use.",
    seen: ["gaming-fever"],
  },
  {
    title: "Online stores",
    text: "Products, size guides, a bag and checkout. I have wired up Razorpay payments before, for HustlrMate.",
    seen: ["weft-hour"],
  },
  {
    title: "Interactive 3D",
    text: "Floor plans, product viewers and small games in the browser, with a plain version for devices that can't run 3D.",
    seen: ["gaming-fever", "gridline", "weft-hour"],
  },
  {
    title: "Redesigns",
    text: "Your current site rebuilt to look current and load fast, keeping what already works for you.",
    seen: [],
  },
  {
    title: "AI features",
    text: "An assistant that answers from your own menu, catalogue or FAQ and takes bookings, or drafted replies to enquiries.",
    seen: ["gaming-fever"],
  },
  {
    title: "Voice agents",
    text: "An assistant that answers calls or talks to visitors on your site, takes bookings and hands off to you. I have built and deployed voice agents on ElevenLabs, Gemini and self-hosted open models.",
    seen: [],
  },
];

export const studioAiIdeas = [
  "Answer customer questions from your own menu, price list or FAQ",
  "Help visitors find the right product, slot or package",
  "Draft replies to enquiries and bookings for you to approve",
  "Pick up calls and take bookings with a voice agent, in the languages your customers speak",
];

export const studioLoop = [
  {
    title: "Talk",
    text: "We go through what the business does, who the site is for and what it should get people to do.",
    where: "A call or a chat",
  },
  {
    title: "Design",
    text: "I design the main screens first, so you see the site and say what to change before it's built.",
    where: "Screens you can click",
  },
  {
    title: "Build",
    text: "I build it and send you a live preview link, so you can try it on your own phone as it grows.",
    where: "A private preview link",
  },
  {
    title: "Review",
    text: "We check it together on desktop and phone, and I fix everything you flag.",
    where: "Desktop and phone",
  },
  {
    title: "Launch",
    text: "I put it live on your domain and hand over the code, the logins and how to update it.",
    where: "Your domain",
  },
];

export const studioRoutes = [
  {
    who: "A new website",
    what: "Tell me what the business does and what the site should get people to do.",
    subject: "Website: ",
  },
  {
    who: "An online store",
    what: "What you sell, roughly how many products, and how you take payment today.",
    subject: "Online store: ",
  },
  {
    who: "AI for my site",
    what: "What your customers ask most, and where the answers live now.",
    subject: "AI for my site: ",
  },
];

/* ------------------------------------------------------------------
   Studio: where past clients are, for the dot map on /studio
   ------------------------------------------------------------------ */

export type ClientPlace = {
  id: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  clients: number;
};

export const clientPlaces: ClientPlace[] = [
  { id: "chennai", city: "Chennai", country: "India", lat: 13.08, lon: 80.27, clients: 2 },
  { id: "bengaluru", city: "Bengaluru", country: "India", lat: 12.97, lon: 77.59, clients: 1 },
  { id: "mumbai", city: "Mumbai", country: "India", lat: 19.08, lon: 72.88, clients: 1 },
  { id: "dubai", city: "Dubai", country: "UAE", lat: 25.2, lon: 55.27, clients: 1 },
  { id: "ajman", city: "Ajman", country: "UAE", lat: 25.41, lon: 55.51, clients: 1 },
  { id: "brussels", city: "Brussels", country: "Belgium", lat: 50.85, lon: 4.35, clients: 1 },
];
