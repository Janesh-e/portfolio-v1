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
  { id: "therasage", name: "TheraSage" },
  { id: "astrochat", name: "AstroChat" },
  { id: "nirman-netra", name: "Nirman Netra" },
  { id: "toxin", name: "Toxin Detection" },
  { id: "diabetes", name: "Diabetes risk" },
  { id: "rover", name: "Rover navigation" },
] as const;

export type GraphProjectId = (typeof graphProjects)[number]["id"];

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
      { id: "speech", name: "Speech to text and back", used: ["therasage"] },
      { id: "planning", name: "Path planning", used: ["rover"] },
    ],
  },
  {
    title: "LLMs and agents",
    skills: [
      { id: "agents", name: "Agent loops and tool use", used: ["rheticus", "therasage"] },
      { id: "langgraph", name: "LangGraph", icon: "langchain", used: ["therasage"] },
      { id: "langchain", name: "LangChain", icon: "langchain", used: ["astrochat"] },
      { id: "rag", name: "RAG and embeddings", used: ["astrochat", "rheticus"] },
      { id: "faiss", name: "FAISS", used: ["astrochat"] },
      { id: "mcp", name: "MCP servers", icon: "claude", used: ["rheticus"] },
      { id: "skills", name: "Agent skills", icon: "claude", used: ["rheticus"] },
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
