export const personalInfo = {
  name: "Anirban Dutta",
  title: "Python Developer",
  tagline: "",
  description: "",
  email: "anirbandutt0@gmail.com",
  location: "India",
  availability: "Open to opportunities",
  resumeUrl: "",
};
export const githubInfo = {
  name: "AnirbanDutta-code",
  title: "Python Developer",
  tagline: "",
  description: "",
};

export const linkdin = {
  name: "AnirbanDutta",
  title: "Python Developer",
  link: "https://www.linkedin.com/in/anirban-dutta-319aa1381/",
  description: "",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/AnirbanDutta-code",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/anirban-dutta-319aa1381/",
    icon: "linkedin",
  },
  // {
  //   name: "Twitter",
  //   url: "https://twitter.com/anirban",
  //   icon: "twitter",
  // },
  // {
  //   name: "Dribbble",
  //   url: "https://dribbble.com/anirban",
  //   icon: "dribbble",
  // },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Languages",
    icon: "palette",
    items: [
      "Python",
      "Javascript",
      "CSS",
      "HTML",

    ],
  },
  {
    category: "Data science",
    icon: "palette",
    items: [
      "Numpy",
      "Pandas",
      "Matplotlib",
      "Sikit-Learn",
      "Linear Regrassion",
      "Logestic Regression",
      "Statistics"
    ],
  },
  {
    category: "Machine Learning",
    icon: "code",
    items: [
      "Logistic Regression",
    "  Decision Trees",
      "Random Forests",
     " Gradient Boosting (XGBoost, LightGBM, CatBoost)",
     " Unsupervised Learning ",
    ],
  },
  {
    category: "Deep Learning",
    icon: "server",
    items: [
      "ANN",
      "CNNs",
      "RNNs",
      " Transformers",
     "Pytorch Besics"
    ],
  },
  {
    category: "Tools",
    icon: "tool",
    items: ["Git", "Linux",
      " Basic Model Deployment ",
      "FastAPI",
      "Docker Fundamentals",],
  },
  {
    category: "Web ",
    icon: "server",
    items: [
      "ReactJS",
      "ExpressJS",
       "middlewares",
      "FASTAPI (uvicorn , pydantic)",
     "MongoDB"
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Movie vooper",
    subtitle: "full stack movie recomendarion system",
    description:
      "",
    longDescription:
      "Lumina was born from the need for a unified design language across multiple product teams. Starting from first principles, I established a robust token system covering color, typography, spacing, and motion. The component library includes 60+ production-ready components with full accessibility support, dark mode, and responsive behavior built in. Each component was meticulously crafted with attention to interaction states, edge cases, and developer experience.",
    image:
      "https://github.com/AnirbanDutta-code/TF-IDF-movie_recommendation_system/blob/main/demo.png?raw=true",
    tags: ["React", "javascript", "TF-IDF matrix","FASTAPI"],
    github: "https://github.com/AnirbanDutta-code/TF-IDF-movie_recommendation_system",
    live: "",
    featured: true,
  },
  {
    id: 2,
    title: "LSTM text prediction",
    subtitle: "AI-Powered Analytics Dashboard",
    description:
      "An intelligent analytics platform that transforms complex datasets into clear, actionable insights through elegant data visualization and natural language queries.",
    longDescription:
      "Meridian reimagines how teams interact with their data. Instead of rigid dashboards, users can ask questions in natural language and receive beautifully rendered visualizations. The platform leverages machine learning to surface anomalies, predict trends, and generate automated reports. I designed the entire interface with a focus on reducing cognitive load — every chart, every metric, and every interaction was crafted to communicate clearly and efficiently.",
    image:
      "https://github.com/AnirbanDutta-code/text_predictions/blob/main/text.png?raw=true",
    tags: ["Next.js", "D3.js", "Python", "OpenAI", "PostgreSQL"],
    github: "https://github.com/AnirbanDutta-code/text_predictions",
    live: "https://resilient-concha-bc4c3c.netlify.app/",
    featured: true,
  },
  
  {
    id: 3,
    title: "Simple Fast api application",
    subtitle: "AI-Powered Analytics Dashboard",
    description:
      "An intelligent analytics platform that transforms complex datasets into clear, actionable insights through elegant data visualization and natural language queries.",
    longDescription:
      "Meridian reimagines how teams interact with their data. Instead of rigid dashboards, users can ask questions in natural language and receive beautifully rendered visualizations. The platform leverages machine learning to surface anomalies, predict trends, and generate automated reports. I designed the entire interface with a focus on reducing cognitive load — every chart, every metric, and every interaction was crafted to communicate clearly and efficiently.",
    image:
      "",
    tags: ["Next.js", "D3.js", "Python", "OpenAI", "PostgreSQL"],
    github: "https://github.com/AnirbanDutta-code/fast-api-application",
    live: "",
    featured: true,
  },
  {
    id: 4,
    title: "Multimodel  State Estimator",
    subtitle: "AI-Powered Analytics Dashboard",
    description:
      "An intelligent analytics platform that transforms complex datasets into clear, actionable insights through elegant data visualization and natural language queries.",
    longDescription:
      "Meridian reimagines how teams interact with their data. Instead of rigid dashboards, users can ask questions in natural language and receive beautifully rendered visualizations. The platform leverages machine learning to surface anomalies, predict trends, and generate automated reports. I designed the entire interface with a focus on reducing cognitive load — every chart, every metric, and every interaction was crafted to communicate clearly and efficiently.",
    image:
      "",
    tags: ["Next.js", "D3.js", "Python", "OpenAI", "PostgreSQL"],
    github: "https://github.com/AnirbanDutta-code/multimodel-human-state-estimator",
    live: "",
    featured: true,
  },
  {
    id: 5,
    title: "Tradding Bot",
    subtitle: "AI-Powered Analytics Dashboard",
    description:
      "An intelligent analytics platform that transforms complex datasets into clear, actionable insights through elegant data visualization and natural language queries.",
    longDescription:
      "Meridian reimagines how teams interact with their data. Instead of rigid dashboards, users can ask questions in natural language and receive beautifully rendered visualizations. The platform leverages machine learning to surface anomalies, predict trends, and generate automated reports. I designed the entire interface with a focus on reducing cognitive load — every chart, every metric, and every interaction was crafted to communicate clearly and efficiently.",
    image:
      "",
    tags: ["Next.js", "D3.js", "Python", "OpenAI", "PostgreSQL"],
    github: "https://github.com/AnirbanDutta-code/tradding_bot",
    live: "",
    featured: true,
  },
];

export const testimonials = [
  {
    id: 1,
    quote:
      "Anirban brings a rare combination of design sensibility and engineering excellence. Every project he touches becomes something extraordinary.",
    author: "Sarah Chen",
    role: "VP of Product, Stellar Labs",
    avatar: null,
  },
  {
    id: 2,
    quote:
      "Working with Anirban was transformative for our team. His attention to detail and passion for craft elevated our entire product experience.",
    author: "Marcus Reid",
    role: "CTO, Nexus Digital",
    avatar: null,
  },
  {
    id: 3,
    quote:
      "The level of polish and thoughtfulness in Anirban's work is unmatched. He doesn't just build features — he crafts experiences.",
    author: "Elena Volkov",
    role: "Design Director, Craft Studio",
    avatar: null,
  },
];

export const stats = [];
