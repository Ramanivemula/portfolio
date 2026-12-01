// import Tourism from "../assets/Tourism.png";
// import PlasticWaste from "../assets/PlasticWaste.png";
import QuizApp from "../assets/Quiz.png";
// import BlogPlatform from "../assets/Blog.png";
import NutriTrack from "../assets/Food.png";
import CodeShare from "../assets/Code.png";

const projectData = [
  {
    id: "codeshare",
    title: "CodeShare – Real-Time Collaboration Platform",
    category: "Full Stack",
    role: "Full Stack Developer",
    period: "MERN + Socket.io",
    featured: true,
    image: CodeShare,
    summary:
      "Real-time collaborative coding application using the MERN stack and Socket.io for concurrent code editing, file sharing, and seamless room creation.",
    description:
      "Engineered a real-time collaboration application utilizing the MERN stack (React.js, Node.js, Express.js, MongoDB) to facilitate concurrent code editing, file sharing, and seamless room creation for development teams.",
    highlights: [
      "Integrated Socket.io to enable low-latency live communication and real-time code synchronization across rooms.",
      "Built seamless room creation, live collaboration workflows, and instant file sharing.",
      "Managed rigorous version control workflows using Git and GitHub.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Git/GitHub"],
    github: "https://github.com/shiv-1540/CodeSharePlatform",
    live: "",
    status: "Full Stack · Real-Time",
  },
  {
    id: "quiz-app",
    title: "Quiz App – Full Stack Assessment Platform",
    category: "Full Stack",
    role: "Full Stack & Frontend Lead (6-Member Team)",
    period: "Full Stack Assessment",
    featured: true,
    image: QuizApp,
    summary:
      "Comprehensive full-stack assessment platform with secure user authentication, dynamic question generation, and Chart.js live performance analytics.",
    description:
      "Developed a comprehensive full-stack assessment application featuring secure user authentication and dynamic question generation, paired with interactive performance dashboards.",
    highlights: [
      "Implemented interactive data visualizations using Chart.js to track and display user performance metrics, including real-time scores and accuracy trends.",
      "Developed secure user authentication and dynamic question generation workflows.",
      "Collaborated within a 6-member development team, spearheading the design and deployment of a responsive, user-centric interface utilizing Tailwind CSS.",
    ],
    stack: ["React.js", "Node.js", "Chart.js", "Tailwind CSS", "MongoDB", "Auth"],
    github: "https://github.com/Ramanivemula/SE_QuizApp",
    live: "",
    status: "Full Stack · Analytics",
  },
  {
    id: "doc-enhancer",
    title: "Doc Enhancer (VS Code Extension)",
    category: "Extensions & Tools",
    role: "Extension Developer",
    period: "AI Developer Tooling",
    featured: true,
    visualType: "vscode",
    summary:
      "VS Code extension enhancing developer productivity with AI-powered WorqHat APIs for inline text enhancement, simplification, and summarization.",
    description:
      "Developed a VSCode extension to enhance developer productivity using AI-powered WorqHat APIs, enabling seamless documentation and prose refinement directly inside the code editor.",
    highlights: [
      "Implemented features like text enhancement, technical simplification, and summarization directly within the code editor.",
      "Integrated AI-powered WorqHat APIs for fast, context-aware transformations on selected text.",
      "Designed lightweight editor commands so developers never need to leave VS Code.",
    ],
    stack: ["TypeScript", "VS Code API", "WorqHat AI APIs", "Node.js"],
    github: "",
    live: "",
    status: "VS Code Extension · AI",
  },
  {
    id: "nutritrack",
    title: "Food Nutrition – NutriTrack",
    category: "Full Stack",
    role: "MERN Developer",
    period: "Full Stack Web App",
    featured: false,
    image: NutriTrack,
    summary:
      "MERN-stack health & nutrition web app generating personalized dietary suggestions from user health inputs.",
    description:
      "MERN-stack application providing personalized dietary suggestions based on user health metrics and goals, built with a clean, responsive frontend layout.",
    highlights: [
      "Calculated personalized nutritional recommendations from dynamic user health profiles.",
      "Persisted user meal and health records in MongoDB with a responsive React UI.",
    ],
    stack: ["React.js", "JavaScript", "CSS3", "MongoDB"],
    github: "https://github.com/Ramanivemula/Food_Nutrition",
    live: "",
    status: "MERN Stack",
  },
  /*
  {
    id: "tourism-india",
    title: "Tourism Website – INDIA",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    period: "Figma Prototype",
    featured: false,
    image: Tourism,
    summary:
      "Responsive travel showcase for Indian destinations emphasizing visual hierarchy and intuitive navigation.",
    description:
      "Responsive website showcasing Indian travel destinations with clear layout, visual hierarchy, and intuitive navigation. Focused on user-first layout and optimized usability.",
    highlights: [
      "Crafted high-contrast editorial typography and destination discovery cards in Figma.",
    ],
    stack: ["Figma", "UI/UX Design", "Responsive Design"],
    github: "",
    live: "https://www.figma.com/file/weDkoX53dBKRcIXTaExI5s/Tourisum--website-INDIA-",
    status: "Figma Case Study",
  },
  {
    id: "plastic-waste",
    title: "Plastic Waste Management – Awareness",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    period: "Figma Prototype",
    featured: false,
    image: PlasticWaste,
    summary:
      "Educational environmental interface driven by clear typography, iconography, and structured storytelling.",
    description:
      "Informational layout focused on educating users about plastic waste using clear typography, icons, and layout flow to deliver environmental messaging effectively.",
    highlights: [
      "Structured multi-section awareness storytelling for maximum readability and civic engagement.",
    ],
    stack: ["Figma", "Typography", "Visual Design"],
    github: "",
    live: "https://www.figma.com/file/Mdyw59hdWUFzWhR9JmKCe2/EVS",
    status: "Figma Case Study",
  },
  {
    id: "blog-platform-ui",
    title: "Blog Platform UI",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    period: "Figma Prototype",
    featured: false,
    image: BlogPlatform,
    summary:
      "Minimal card-based editorial blog interface prioritizing typography, modular spacing, and reading clarity.",
    description:
      "Minimal card-based blog interface emphasizing readability and clean navigation. Applied principles of spacing, modular layout, and UX clarity.",
    highlights: [
      "Designed modular card grids and distraction-free article reading layouts.",
    ],
    stack: ["Figma", "Wireframing", "UI Design"],
    github: "",
    live: "https://www.figma.com/file/ZRy33ZwQK17RtW0yyxbEZt/BLOGS",
    status: "Figma Case Study",
  },
  */
];

export default projectData;
