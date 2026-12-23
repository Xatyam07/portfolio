import { Project } from "~/types/data";

export const projects: Project[] = [
  {
    id: "venueverse",
    title: "VenueVerse",
    subtitle: "Lead Developer · AI-Powered Venue Discovery & Booking Platform (200+ Users)",
    category: "Live in Production · Real-World Product",
    categories: ["Full Stack", "AI/ML"],
    description:
      "Live production AI-powered venue discovery and booking platform serving 200+ registered users (venue & hotel owners and customers, currently free access). Built end-to-end with multi-role Customer, Venue Owner, and Admin dashboards, AI-powered recommendations, Firebase & JWT auth, PostgreSQL, and Cloudinary.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Firebase",
      "Cloudinary",
      "Tailwind CSS",
      "Vercel",
      "Render",
    ],
    liveUrl: "https://www.venueverse.sbs/",
    githubUrl: "https://github.com/Xatyam07/VenueVerse",
    image: "/projects/venueverse-sbs.png",
    featured: true,
    highlights: [
      {
        icon: "MapPin",
        label: "Venue Discovery & AI",
        detail: "Search, filter, compare amenities, and AI-powered recommendations",
      },
      {
        icon: "Users",
        label: "Multi-Role Dashboards",
        detail: "Dedicated customer, venue owner, and administrator workflows",
      },
      {
        icon: "Zap",
        label: "Booking Inquiries",
        detail: "Availability tracking, reservation requests, and status updates",
      },
      {
        icon: "BarChart",
        label: "Owner Analytics",
        detail: "Performance and booking insights for venue partners",
      },
    ],
    caseStudy: {
      problem:
        "Event customers struggle to discover and compare venues across fragmented listings, while venue and hotel owners lack a unified multi-role platform to manage listings, availability, media, and booking inquiries.",
      solution:
        "As Lead Developer and Product Developer, I engineered VenueVerse end-to-end as a real-world production product—combining Next.js multi-role dashboards (Customer, Venue Owner, Admin), FastAPI/Node.js REST APIs, Firebase & JWT authentication, PostgreSQL persistence, Cloudinary media delivery, and AI-powered recommendations, currently providing free access to 200+ registered users.",
      architecture: [
        {
          id: "vv-fe",
          label: "Frontend",
          tech: "Next.js · React · TypeScript",
          description:
            "Responsive SSR/CSR web application serving customer discovery, owner dashboards, and admin panels.",
        },
        {
          id: "vv-api",
          label: "REST API",
          tech: "FastAPI · Node.js",
          description:
            "Stateless RESTful endpoints handling search, filtering, booking inquiries, and AI recommendation scoring.",
        },
        {
          id: "vv-auth",
          label: "Authentication",
          tech: "Firebase Auth · JWT",
          description:
            "Role-based access control separating customer, venue owner, and administrator sessions.",
        },
        {
          id: "vv-db",
          label: "Database",
          tech: "PostgreSQL",
          description:
            "Relational storage for venue metadata, availability slots, user profiles, and booking records.",
        },
        {
          id: "vv-cdn",
          label: "Cloud Storage",
          tech: "Cloudinary",
          description:
            "Optimized venue photo uploads, transformations, and CDN delivery.",
        },
      ],
      features: [
        "Multi-criteria venue search, filtering, and side-by-side comparison",
        "AI-powered venue recommendation features tailored to event requirements",
        "Dedicated Customer, Venue Owner, and Administrator dashboards",
        "Cloudinary media management and PostgreSQL-backed booking inquiries",
      ],
      challenges: [
        "Synchronizing role-based permissions cleanly across Next.js client views and backend APIs",
        "Designing responsive media-heavy venue cards without degrading page load performance",
      ],
      infrastructure: ["Vercel (Frontend)", "Render (Backend API)", "PostgreSQL", "Firebase Auth", "Cloudinary"],
      outcomes: [
        "Live in production at https://www.venueverse.sbs/ with 200+ registered users (venue & hotel owners and customers, free access)",
        "Built beyond the classroom: owned the complete SDLC across product architecture, multi-role engineering, testing, and cloud deployment",
      ],
    },
  },

  {
    id: "cyberthreatai",
    title: "CyberThreatAI",
    subtitle: "Multimodal AI-Powered Cyber Threat Detection Platform",
    category: "AI/ML & Cybersecurity",
    categories: ["AI/ML", "Cybersecurity"],
    description:
      "Multimodal AI cybersecurity platform detecting fake news, scams, phishing websites, malicious URLs, and deepfakes via ensemble intelligence, combining NLP models, heuristic rules, and explainable AI.",
    techStack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Transformers",
      "Scikit-Learn",
      "OpenCV",
      "NLP",
      "SQLite",
      "Firebase",
    ],
    liveUrl: "https://cyberthreatai.me/",
    githubUrl: "https://github.com/Xatyam07/cyberthreatai",
    image: "/projects/cyberthreatai.png",
    featured: true,
    highlights: [
      {
        icon: "ShieldCheck",
        label: "Phishing & Scam Detection",
        detail: "Real-time URL scanning and malicious pattern analysis",
      },
      {
        icon: "Brain",
        label: "Ensemble Intelligence",
        detail: "Combines NLP models, heuristic rules, and multimodal fusion",
      },
      {
        icon: "Globe",
        label: "Live Fact-Checking API",
        detail: "FastAPI backend with explainable AI and live threat analysis",
      },
      {
        icon: "Lock",
        label: "Continuous Learning",
        detail: "Feedback-driven pipelines across text, image, and video inputs",
      },
    ],
    caseStudy: {
      problem:
        "Modern online threats span phishing URLs, deceptive text, manipulated images, and deepfake videos—single-modality detectors miss cross-channel attacks and rarely explain their verdicts.",
      solution:
        "Built a multimodal ensemble pipeline on FastAPI and Streamlit that fuses NLP transformers, Scikit-learn classifiers, OpenCV visual analysis, and heuristic checks with explainable risk breakdowns.",
      architecture: [
        {
          id: "ct-in",
          label: "Input",
          tech: "Text · URL · Image · Video",
          description:
            "Accepts suspicious URLs, news claims, screenshots, or video clips via web UI and API.",
        },
        {
          id: "ct-pre",
          label: "Preprocessing",
          tech: "Python · OpenCV · Tokenizers",
          description:
            "Normalizes URLs, extracts lexical/domain signals, tokenizes text, and samples media frames.",
        },
        {
          id: "ct-ml",
          label: "AI Models",
          tech: "Transformers · Scikit-Learn",
          description:
            "Runs NLP classification, visual anomaly checks, and heuristic rule engines in parallel.",
        },
        {
          id: "ct-ana",
          label: "Ensemble Analysis",
          tech: "Multimodal Fusion · FastAPI",
          description:
            "Aggregates modality confidence scores and generates human-readable risk explanations.",
        },
        {
          id: "ct-res",
          label: "Results & Feedback",
          tech: "SQLite · Firebase",
          description:
            "Displays threat verdicts, security recommendations, and logs feedback for continuous improvement.",
        },
      ],
      features: [
        "Multimodal detection across text, URLs, images, and video",
        "FastAPI backend with live fact-checking API and explainable AI signals",
        "Feedback-driven continuous learning data pipeline",
        "Interactive Streamlit interface deployed at cyberthreatai.me",
      ],
      challenges: [
        "Balancing inference latency with ensemble accuracy across multiple ML models",
        "Presenting probabilistic model outputs as clear, actionable security guidance",
      ],
      infrastructure: ["FastAPI", "Streamlit", "SQLite", "Firebase", "Cloud Deployment"],
      outcomes: [
        "Live production deployment serving real-time threat analysis at https://cyberthreatai.me/",
      ],
    },
  },

  {
    id: "guardianx",
    title: "GuardianX",
    subtitle: "Real-Time Android Parental Control & Digital Safety Application",
    category: "Android",
    categories: ["Android", "Full Stack"],
    description:
      "Consent-based native Android parental control and digital safety application featuring dedicated Parent and Child apps, real-time GPS location tracking, digital wellbeing analytics, device status monitoring, notification synchronization, WebRTC remote assistance, and WebSocket communication.",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "WebRTC",
      "WebSockets",
      "Render",
      "Vercel",
    ],
    websiteUrl: "https://guardiany.vercel.app/",
    downloadUrl: "https://guardiany.vercel.app/",
    downloadLabel: "Download App",
    image: "/projects/guardianx.png",
    deviceFrame: true,
    featured: true,
    highlights: [
      {
        icon: "Smartphone",
        label: "Parent & Child Apps",
        detail: "Dedicated native Kotlin + Jetpack Compose Android applications",
      },
      {
        icon: "MapPin",
        label: "Real-Time GPS & Status",
        detail: "Live location tracking and device online/offline monitoring",
      },
      {
        icon: "Activity",
        label: "Digital Wellbeing",
        detail: "App usage insights and consent-based notification synchronization",
      },
      {
        icon: "Zap",
        label: "WebRTC & WebSockets",
        detail: "Remote assistance, real-time communication, and APK update delivery",
      },
    ],
    caseStudy: {
      problem:
        "Parents need transparent, consent-based visibility into their child's device safety, location, and screen time without relying on intrusive or unreliable background trackers.",
      solution:
        "Architected GuardianX as a dual-app native Android ecosystem (Parent & Child) powered by Kotlin, Jetpack Compose, Material 3, a FastAPI + PostgreSQL backend, and low-latency WebRTC/WebSocket channels.",
      architecture: [
        {
          id: "gx-app",
          label: "Android Apps",
          tech: "Kotlin · Jetpack Compose · Material 3",
          description:
            "Dedicated Parent and Child Android applications with consent-based permissions and foreground sync.",
        },
        {
          id: "gx-api",
          label: "Authorized Backend",
          tech: "Python · FastAPI",
          description:
            "Authenticated REST API managing device pairing, policy enforcement, and integrated APK update checks.",
        },
        {
          id: "gx-rt",
          label: "Real-Time Comm",
          tech: "WebRTC · WebSockets",
          description:
            "Bi-directional WebSocket telemetry for online/offline status & notifications, plus WebRTC remote assistance.",
        },
        {
          id: "gx-db",
          label: "Data Services",
          tech: "PostgreSQL · Render · Vercel",
          description:
            "PostgreSQL persistence for wellbeing analytics and GPS history, with Render API and Vercel distribution portal.",
        },
      ],
      features: [
        "Dedicated Parent and Child native Android applications built with Jetpack Compose & Material 3",
        "Real-time GPS location tracking and device online/offline status monitoring",
        "Digital wellbeing analytics, app usage insights, and notification synchronization",
        "Consent-based WebRTC remote assistance, WebSocket sync, and integrated APK update delivery",
      ],
      challenges: [
        "Maintaining reliable background telemetry and WebSocket connectivity under Android battery optimizations",
        "Coordinating WebRTC signaling and consent-based permissions cleanly between Parent and Child devices",
      ],
      infrastructure: ["Android (Kotlin / Compose)", "Render (FastAPI)", "PostgreSQL", "Vercel (Official Portal)"],
      outcomes: [
        "Published official distribution & release portal at https://guardiany.vercel.app/",
        "Integrated APK update delivery system without hardcoding version-specific download URLs",
      ],
    },
  },

  {
    id: "homesphere-ai",
    title: "HomeSphere AI",
    subtitle: "AI-Powered Home Services Platform",
    category: "Full Stack",
    categories: ["Full Stack", "AI/ML"],
    description:
      "HomeSphere AI is an intelligent home services platform designed to simplify the discovery and booking of professional household services through a modern, user-friendly digital experience.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Artificial Intelligence",
      "Vercel",
    ],
    liveUrl: "https://homesphereai.vercel.app/",
    githubUrl: "https://github.com/Xatyam07/HomeServiceAI",
    image: "/projects/homesphere-ai.png",
    featured: true,
    highlights: [
      {
        icon: "Sparkles",
        label: "AI Service Assistant",
        detail: "Intelligent assistance to help users identify home service needs",
      },
      {
        icon: "Globe",
        label: "Service Discovery",
        detail: "Structured browsing for professional household services",
      },
      {
        icon: "Zap",
        label: "Modern Booking Flow",
        detail: "Clean, responsive interface for streamlined service booking",
      },
      {
        icon: "ShieldCheck",
        label: "Production Deployed",
        detail: "Hosted on Vercel with fast edge delivery",
      },
    ],
    caseStudy: {
      problem:
        "Homeowners often struggle to diagnose household maintenance issues accurately and connect with the right service category quickly.",
      solution:
        "Built HomeSphere AI with Next.js, React, and Tailwind CSS to combine an AI-assisted service discovery flow with a clean, accessible booking experience.",
      architecture: [
        {
          id: "hs-ui",
          label: "Web Client",
          tech: "Next.js · React · Tailwind CSS",
          description:
            "Responsive frontend providing service exploration, AI assistant input, and booking views.",
        },
        {
          id: "hs-ai",
          label: "AI Assistant",
          tech: "Intelligent Guidance",
          description:
            "Processes user-described household issues and surfaces relevant service categories.",
        },
        {
          id: "hs-edge",
          label: "Edge Hosting",
          tech: "Vercel",
          description:
            "Global CDN deployment ensuring fast page loads across desktop and mobile devices.",
        },
      ],
      features: [
        "AI-assisted household issue and service discovery interface",
        "Clean, responsive service browsing and booking experience",
        "Modern dark-mode-ready UI deployed on Vercel",
      ],
      challenges: [
        "Designing an intuitive prompt-to-service flow that works cleanly for non-technical users",
      ],
      infrastructure: ["Next.js", "Vercel"],
      outcomes: [
        "Deployed live at https://homesphereai.vercel.app/",
      ],
    },
  },

  {
    id: "foodbridge",
    title: "FoodBridge",
    subtitle: "Cross-Platform Food Donation & Distribution Application",
    category: "Android",
    categories: ["Android", "Full Stack"],
    description:
      "A food donation and distribution platform connecting restaurants, NGOs, donors, and beneficiaries to reduce food waste via real-time donation requests, pickup scheduling, location-based matching, and tracking.",
    techStack: [
      "Flutter",
      "Android Studio",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
      "REST API",
    ],
    githubUrl: "https://github.com/Xatyam07/FoodBridge-App",
    image: "/projects/foodbridge.png",
    featured: false,
    highlights: [
      {
        icon: "Users",
        label: "Donor & NGO Matching",
        detail: "Connects restaurants and donors with local NGOs",
      },
      {
        icon: "MapPin",
        label: "Pickup Tracking",
        detail: "Location-aware pickup scheduling and status updates",
      },
    ],
    caseStudy: {
      problem:
        "Surplus edible food from restaurants and events often goes to waste due to the lack of real-time coordination with nearby NGOs and volunteers.",
      solution:
        "Created a cross-platform mobile app with Flutter, Firebase, and a Node.js/Express/MongoDB backend enabling real-time donation listings and pickup coordination.",
      architecture: [
        {
          id: "fb-app",
          label: "Mobile App",
          tech: "Flutter · Android Studio",
          description: "Cross-platform mobile interface for donors, NGOs, and volunteers.",
        },
        {
          id: "fb-api",
          label: "Backend API",
          tech: "Node.js · Express",
          description: "REST API handling donation requests, matching, and pickup states.",
        },
        {
          id: "fb-db",
          label: "Data & Auth",
          tech: "MongoDB · Firebase",
          description: "Stores donation records, user profiles, and push notifications.",
        },
      ],
      features: [
        "Real-time food donation request creation and pickup scheduling",
        "Location-based donor-to-NGO matching and beneficiary management",
      ],
      challenges: [
        "Coordinating time-sensitive perishable food pickups across multiple user roles",
      ],
      infrastructure: ["Flutter", "Node.js / Express", "MongoDB", "Firebase"],
      outcomes: [
        "Built and published source repository on GitHub (FoodBridge-App)",
      ],
    },
  },

  {
    id: "speech-to-text",
    title: "Speech-to-Text System",
    subtitle: "Real-Time Audio Transcription Platform",
    category: "AI/ML",
    categories: ["AI/ML", "Full Stack"],
    description:
      "A real-time speech-to-text platform built with React, Nhost Authentication, and Deepgram Speech AI, enabling authenticated users to stream live microphone audio for instant transcription.",
    techStack: [
      "React 19",
      "JavaScript",
      "Vite",
      "Nhost",
      "Deepgram",
      "WebSockets",
      "Tailwind CSS",
      "Vercel",
    ],
    githubUrl: "https://github.com/Xatyam07/Vocallab-assessment",
    liveUrl: "https://vocallab-assessment.vercel.app",
    image: "/projects/speech.png",
    featured: false,
    highlights: [
      {
        icon: "Mic",
        label: "Live Transcription",
        detail: "Real-time microphone audio streaming via Deepgram",
      },
      {
        icon: "Lock",
        label: "Nhost Authentication",
        detail: "Protected user sessions and transcription dashboards",
      },
    ],
    caseStudy: {
      problem:
        "Converting live browser microphone streams into accurate text in real time requires low-latency WebSocket audio streaming and secure session handling.",
      solution:
        "Integrated React 19 + Vite with Nhost authentication and Deepgram's streaming Speech-to-Text API over WebSockets.",
      architecture: [
        {
          id: "st-mic",
          label: "Audio Capture",
          tech: "Browser MediaRecorder · React 19",
          description: "Captures live microphone audio chunks in the browser.",
        },
        {
          id: "st-auth",
          label: "Auth Gate",
          tech: "Nhost",
          description: "Secures user sessions before opening streaming transcription.",
        },
        {
          id: "st-ws",
          label: "Speech AI",
          tech: "Deepgram · WebSockets",
          description: "Streams audio packets and returns instant transcript updates.",
        },
      ],
      features: [
        "Protected dashboard with Nhost authentication",
        "Instant live microphone-to-text transcription using Deepgram",
      ],
      challenges: [
        "Handling WebSocket lifecycle and browser audio permissions gracefully",
      ],
      infrastructure: ["React 19 / Vite", "Nhost", "Deepgram", "Vercel"],
      outcomes: [
        "Deployed live at https://vocallab-assessment.vercel.app",
      ],
    },
  },
];
