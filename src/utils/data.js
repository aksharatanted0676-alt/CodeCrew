export const CREW_COLORS = {
  red: "#c51111",
  blue: "#132ed1",
  green: "#117f2d",
  pink: "#ed54ba",
  orange: "#ef7d0e",
  yellow: "#f5f557",
  black: "#3f474e",
  purple: "#6b2fbb",
  brown: "#71491e",
  cyan: "#38fedc",
};

export const LANGUAGES = [
  { id: "python", slug: "python", name: "Python", emoji: "🐍", color: "#3776ab", bg: "#1a2f4a", category: ["beginner", "web"] },
  { id: "javascript", slug: "javascript", name: "JavaScript", emoji: "⚡", color: "#f9c22e", bg: "#2a2000", category: ["beginner", "web"] },
  { id: "java", slug: "java", name: "Java", emoji: "☕", color: "#b07219", bg: "#2a1a00", category: ["intermediate"] },
  { id: "cpp", slug: "cpp", name: "C++", emoji: "⚙️", color: "#00599c", bg: "#001a2a", category: ["advanced", "systems"] },
  { id: "html", slug: "html", name: "HTML/CSS", emoji: "🎨", color: "#e34c26", bg: "#2a0e00", category: ["beginner", "web"] },
  { id: "c", slug: "c", name: "C Language", emoji: "🔧", color: "#555555", bg: "#1a1a1a", category: ["intermediate", "systems"] },
  { id: "kotlin", slug: "kotlin", name: "Kotlin", emoji: "🤖", color: "#7f52ff", bg: "#1a0a2a", category: ["intermediate"] },
  { id: "go", slug: "go", name: "Go", emoji: "🐹", color: "#00add8", bg: "#001a20", category: ["intermediate", "systems"] },
];

export const ONBOARD_QUESTIONS = [
  {
    q: "What's your experience with programming?",
    opts: ["Complete beginner 🐣", "I've done some tutorials 📖", "I know one language already 💻", "I'm fairly experienced 🚀"],
    key: "exp",
  },
  {
    q: "What do you want to build someday?",
    opts: ["Websites & apps 🌐", "Games 🎮", "Data science & AI 🤖", "System software & tools ⚙️"],
    key: "goal",
  },
  {
    q: "How do you prefer to learn?",
    opts: ["Visual examples 🎨", "Reading & notes 📚", "Practice by doing 💪", "Challenges & puzzles 🧩"],
    key: "style",
  },
];
