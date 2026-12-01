import resumePdf from "../assets/FullStack_Ramani.pdf";
import ramaniPortrait from "../assets/ramani.png";

export const profile = {
  name: "Ramani Vemula",
  firstName: "Ramani",
  lastName: "Vemula",
  role: "Full Stack Developer",
  tagline: "Building Scalable Web Applications, Real-Time Tools & Modern UIs",
  badge: "Full Stack Developer @ Fox Aircomm Pvt. Ltd.",
  summary:
    "Full Stack Developer with a strong track record of building scalable web applications, enterprise CRMs, and real-time collaboration tools using React.js, Node.js, Express.js, TypeScript, and MySQL.",
  email: "vemularamani9373@gmail.com",
  phone: "(+91) 9373004289",
  whatsapp: "https://wa.me/919373004289",
  linkedin: "https://www.linkedin.com/in/ramani-vemula-b80360276",
  linkedinHandle: "Ramani-Vemula",
  github: "https://github.com/Ramanivemula",
  location: "Pune, India",
  resume: resumePdf,
  portrait: ramaniPortrait,
  stats: [
    { label: "Current Role", value: "Full Stack", suffix: "Developer" },
    { label: "B.Tech CGPA", value: "8.84", suffix: "/ 10" },
    { label: "MHT-CET", value: "97.28", suffix: "%" },
    { label: "Datathon 2025", value: "Winner", suffix: "1st Place" },
  ],
};

export const experiences = [
  {
    id: "fox-aircomm",
    company: "Fox Aircomm Pvt. Ltd.",
    location: "Promoted to Full-Time after 9-Month Internship",
    roles: [
      {
        title: "Full Stack Developer",
        period: "July 2026 – Present",
        current: true,
      },
      {
        title: "Software Development Intern",
        period: "October 2025 – June 2026",
        current: false,
      },
    ],
    summary:
      "Promoted to a full-time Full Stack Developer role after a 9-month internship by consistently shipping high-impact enterprise software and rapidly mastering new stacks.",
    highlights: [
      "Promoted to a full-time Full Stack Developer role after a successful 9-month internship by consistently delivering high-impact software and rapidly mastering new programming languages.",
      "Architected and engineered tailored CRM solutions for IT organizations, encompassing Task Management Systems (TMS), Lead Management Systems (LMS), and comprehensive HR modules.",
      "Engineered a real-time call-tracking application, providing actionable analytics and interaction monitoring for the enterprise sales team.",
      "Conceptualized and launched new applications from scratch, expanding the company's core software offerings while independently adapting to new technology stacks.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "Socket.io",
      "RESTful APIs",
    ],
    impactPill: "Full Stack Developer",
  },
  {
    id: "worqhat",
    company: "Worqhat",
    location: "Full Stack Web Development",
    roles: [
      {
        title: "Full Stack Web Developer",
        period: "June 2025 – August 2025",
        current: false,
      },
    ],
    summary:
      "Engineered core features across the full SDLC for an interactive code testing platform using React, TypeScript, ShadCN-UI, and WorqDB.",
    highlights: [
      "Engineered core functional features for a comprehensive code testing platform across the full Software Development Life Cycle (SDLC).",
      "Developed responsive, high-performance user interfaces utilizing React, TypeScript, ShadCN-UI, and Tailwind CSS, significantly enhancing the end-user experience.",
      "Integrated custom RESTful APIs and managed backend data architecture using WorqDB, ensuring secure and seamless client-server data flow.",
    ],
    tech: [
      "React",
      "TypeScript",
      "ShadCN-UI",
      "Tailwind CSS",
      "WorqDB",
      "RESTful APIs",
    ],
    impactPill: "Full Stack Developer",
  },
];

export const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & markup foundations",
    accent: "from-cyan-400 to-sky-500",
    glow: "rgba(34, 211, 238, 0.25)",
    items: ["JavaScript", "TypeScript", "Java", "Kotlin", "HTML5", "CSS3"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    subtitle: "Modern UI systems & scalable backends",
    accent: "from-indigo-400 to-violet-500",
    glow: "rgba(129, 140, 248, 0.25)",
    items: [
      "React.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "ShadCN-UI",
      "Framer Motion",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational, document & cloud persistence",
    accent: "from-emerald-400 to-teal-500",
    glow: "rgba(52, 211, 153, 0.25)",
    items: ["MySQL", "MongoDB", "WorqDB"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "Real-time, cloud & agile delivery stack",
    accent: "from-amber-400 to-orange-500",
    glow: "rgba(251, 191, 36, 0.22)",
    items: [
      "Git / GitHub",
      "AWS",
      "Postman",
      "Socket.io",
      "RESTful APIs",
      "Agile Development",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech. in Computer Engineering",
    institution: "MIT Academy of Engineering, Pune",
    period: "2022 – 2026",
    metric: "CGPA (7): 8.84 / 10",
    details:
      "Core coursework in Data Structures, DBMS, Computer Networks, Software Engineering, and Full-Stack Web Systems.",
  },
  {
    degree: "MHT-CET Entrance Examination",
    institution: "Maharashtra State Common Entrance Test",
    period: "2022",
    metric: "97.28 Percentile",
    details:
      "Ranked among the top 2.72% of state engineering applicants.",
  },
];

export const achievements = [
  {
    title: "Datathon 2025 Winner",
    issuer: "Competitive Data & Engineering Challenge",
    badge: "1st Place",
    description:
      "Won Datathon 2025 by building a high-impact data-driven solution under strict time constraints.",
  },
  {
    title: "MERN Stack Development",
    issuer: "React, MongoDB, Express, Node.js",
    badge: "Certified",
    description:
      "End-to-end full-stack architecture, REST APIs, authentication, and database design.",
  },
  {
    title: "MongoDB Essentials",
    issuer: "NoSQL & Data Modeling Certification",
    badge: "Certified",
    description:
      "Schema modeling, indexing, aggregation pipelines, and performance tuning.",
  },
];
