import { SkillCategory } from "~/types/data";

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", icon: "https://skillicons.dev/icons?i=py", usedIn: ["CyberThreatAI", "VenueVerse", "GuardianX"] },
      { name: "Java", icon: "https://skillicons.dev/icons?i=java", usedIn: ["Wipro TalentNext", "DSA"] },
      { name: "Kotlin", icon: "https://skillicons.dev/icons?i=kotlin", usedIn: ["GuardianX"] },
      { name: "JavaScript", icon: "https://skillicons.dev/icons?i=js", usedIn: ["Speech-to-Text", "DsaStats"] },
      { name: "TypeScript", icon: "https://skillicons.dev/icons?i=ts", usedIn: ["VenueVerse", "HomeSphere AI"] },
      { name: "SQL", icon: "/icons/sql.svg", usedIn: ["VenueVerse", "GuardianX"] },
      { name: "Bash", icon: "/icons/bash.svg", usedIn: ["Linux & DevOps"] },
    ],
  },
  {
    category: "Frontend Engineering",
    skills: [
      { name: "React", icon: "https://skillicons.dev/icons?i=react", usedIn: ["VenueVerse", "HomeSphere AI", "Speech-to-Text"] },
      { name: "Next.js", icon: "https://skillicons.dev/icons?i=nextjs", usedIn: ["VenueVerse", "HomeSphere AI"] },
      { name: "Tailwind CSS", icon: "https://skillicons.dev/icons?i=tailwind", usedIn: ["VenueVerse", "HomeSphere AI"] },
      { name: "HTML5", icon: "https://skillicons.dev/icons?i=html", usedIn: ["Web Platforms"] },
      { name: "CSS3", icon: "https://skillicons.dev/icons?i=css", usedIn: ["Web Platforms"] },
      { name: "Framer Motion", icon: "/icons/framer.svg", usedIn: ["Portfolio"] },
      { name: "Streamlit", icon: "/icons/streamlit.svg", usedIn: ["CyberThreatAI"] },
    ],
  },
  {
    category: "Backend Engineering",
    skills: [
      { name: "FastAPI", icon: "https://skillicons.dev/icons?i=fastapi", usedIn: ["VenueVerse", "CyberThreatAI", "GuardianX"] },
      { name: "Node.js", icon: "https://skillicons.dev/icons?i=nodejs", usedIn: ["VenueVerse", "DsaStats", "FoodBridge"] },
      { name: "Express.js", icon: "https://skillicons.dev/icons?i=express", usedIn: ["DsaStats", "FoodBridge"] },
      { name: "Django", icon: "https://skillicons.dev/icons?i=django", usedIn: ["DsaStats"] },
      { name: "REST APIs", icon: "/icons/rest_api.svg", usedIn: ["VenueVerse", "GuardianX", "DsaStats"] },
      { name: "JWT Auth", icon: "/icons/jwt.svg", usedIn: ["VenueVerse"] },
      { name: "Nhost", icon: "/icons/nhost.svg", usedIn: ["Speech-to-Text"] },
    ],
  },
  {
    category: "Android Development",
    skills: [
      { name: "Kotlin", icon: "https://skillicons.dev/icons?i=kotlin", usedIn: ["GuardianX"] },
      { name: "Jetpack Compose", icon: "https://skillicons.dev/icons?i=androidstudio", usedIn: ["GuardianX"] },
      { name: "Material 3", icon: "https://skillicons.dev/icons?i=androidstudio", usedIn: ["GuardianX"] },
      { name: "Android Studio", icon: "https://skillicons.dev/icons?i=androidstudio", usedIn: ["GuardianX", "FoodBridge"] },
      { name: "Flutter", icon: "https://skillicons.dev/icons?i=flutter", usedIn: ["FoodBridge"] },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "https://skillicons.dev/icons?i=postgres", usedIn: ["VenueVerse", "GuardianX"] },
      { name: "Neon Database", icon: "https://skillicons.dev/icons?i=neon", usedIn: ["DsaStats"] },
      { name: "MySQL", icon: "https://skillicons.dev/icons?i=mysql", usedIn: ["Academic & Web"] },
      { name: "MongoDB", icon: "https://skillicons.dev/icons?i=mongodb", usedIn: ["FoodBridge"] },
      { name: "Firebase", icon: "https://skillicons.dev/icons?i=firebase", usedIn: ["VenueVerse", "CyberThreatAI", "FoodBridge"] },
      { name: "SQLite", icon: "https://skillicons.dev/icons?i=sqlite", usedIn: ["CyberThreatAI"] },
    ],
  },
  {
    category: "Artificial Intelligence & ML",
    skills: [
      { name: "Machine Learning", icon: "/icons/ml.svg", usedIn: ["CyberThreatAI"] },
      { name: "NLP", icon: "/icons/nlp.svg", usedIn: ["CyberThreatAI"] },
      { name: "Transformers", icon: "/icons/transformers.svg", usedIn: ["CyberThreatAI"] },
      { name: "Scikit-Learn", icon: "https://skillicons.dev/icons?i=sklearn", usedIn: ["CyberThreatAI"] },
      { name: "OpenCV", icon: "https://skillicons.dev/icons?i=opencv", usedIn: ["CyberThreatAI"] },
      { name: "Generative AI", icon: "/icons/openai.svg", usedIn: ["VenueVerse", "HomeSphere AI"] },
    ],
  },
  {
    category: "Real-Time Communication",
    skills: [
      { name: "WebRTC", icon: "/icons/websockets.svg", usedIn: ["GuardianX"] },
      { name: "WebSockets", icon: "/icons/websockets.svg", usedIn: ["GuardianX", "Speech-to-Text"] },
      { name: "Deepgram", icon: "/icons/deepgram.svg", usedIn: ["Speech-to-Text"] },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "Vercel", icon: "https://skillicons.dev/icons?i=vercel", usedIn: ["VenueVerse", "GuardianX", "HomeSphere AI"] },
      { name: "Render", icon: "https://cdn.simpleicons.org/render/46E3B7", usedIn: ["VenueVerse", "GuardianX", "DsaStats"] },
      { name: "Docker", icon: "https://skillicons.dev/icons?i=docker", usedIn: ["Containerized Services"] },
      { name: "AWS", icon: "https://skillicons.dev/icons?i=aws", usedIn: ["Cloud Infrastructure"] },
      { name: "Cloudinary", icon: "/icons/cloudinary.svg", usedIn: ["VenueVerse"] },
    ],
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git", icon: "https://skillicons.dev/icons?i=git", usedIn: ["All Projects"] },
      { name: "GitHub", icon: "https://skillicons.dev/icons?i=github", usedIn: ["All Projects"] },
      { name: "Linux", icon: "https://skillicons.dev/icons?i=linux", usedIn: ["Development & Security"] },
      { name: "Postman", icon: "https://skillicons.dev/icons?i=postman", usedIn: ["API Testing"] },
      { name: "Burp Suite", icon: "/icons/vuln.svg", usedIn: ["VAPT & ShadowFox"] },
      { name: "Nmap", icon: "/icons/threat_intel.svg", usedIn: ["Network Auditing"] },
    ],
  },
];
