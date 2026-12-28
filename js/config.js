/**
 * Kevin Webb — Personal Hub Configuration
 * Edit links, projects, or bio here without touching index.html.
 */
window.SITE_CONFIG = {
  profile: {
    name: "Kevin Webb",
    tagline: "Software engineer, soccer fan, traveler & builder.",
    bio: "Building data tools, exploring new places with my wife, and organizing soccer in San Diego.",
    location: "San Diego, CA",
    status: "Online",
    avatar: "https://avatars.githubusercontent.com/u/29305664?v=4",
    githubUsername: "kevinlwebb",
  },

  // Primary social & personal links (rendered in Quick Links + Bento cards)
  socialLinks: [
    {
      id: "peaches",
      title: "Peaches Abroad",
      subtitle: "Travel blog with my wife · Stories & itineraries",
      handle: "medium.com/@peachesabroad",
      url: "https://medium.com/@peachesabroad",
      category: "travel",
      badge: "Blog",
      icon: "peach",
    },
    {
      id: "youtube-personal",
      title: "Webb Ventures",
      subtitle: "Travel & soccer videos",
      handle: "youtube.com/@thewebbventures",
      url: "https://www.youtube.com/@thewebbventures",
      category: "media",
      badge: "YouTube",
      icon: "youtube",
    },
    {
      id: "instagram",
      title: "Instagram",
      subtitle: "Trips, stadiums & everyday snapshots",
      handle: "@webbventures",
      url: "https://www.instagram.com/webbventures/",
      category: "media",
      badge: "Photos",
      icon: "instagram",
    },
    {
      id: "tiktok",
      title: "TikTok",
      subtitle: "Short travel & soccer clips",
      handle: "@webbventures",
      url: "https://www.tiktok.com/@webbventures",
      category: "media",
      badge: "Clips",
      icon: "tiktok",
    },
    {
      id: "github",
      title: "GitHub",
      subtitle: "Open-source code, Python packages & experiments",
      handle: "@kevinlwebb",
      url: "https://github.com/kevinlwebb",
      category: "code",
      badge: "Code",
      icon: "github",
    },
    {
      id: "youtube-demos",
      title: "Project Demos",
      subtitle: "School & GitHub build walkthroughs",
      handle: "youtube.com/@kevinwebb5418",
      url: "https://www.youtube.com/@kevinwebb5418",
      category: "code",
      badge: "Demos",
      icon: "video",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      subtitle: "Engineering, QA & career",
      handle: "in/kevinlwebb03",
      url: "https://www.linkedin.com/in/kevinlwebb03/",
      category: "work",
      badge: "Work",
      icon: "linkedin",
    },
  ],

  // Live GitHub Pages projects (auto-updated via GitHub Actions)
  githubPages: [
    {
      name: "SDFC Analytics",
      desc: "San Diego FC travel & climate impact, salary cap efficiency, and shot maps.",
      url: "https://kevinlwebb.github.io/sdfc-analytics/",
      repo: "https://github.com/kevinlwebb/sdfc-analytics",
      tag: "Soccer · Data",
      accent: "#0d9488",
    },
    {
      name: "DFW Environmental Dashboard",
      desc: "Live North Texas AQI & weather telemetry, interactive map, and 12-month forecast.",
      url: "https://kevinlwebb.github.io/Dallas-Environmental-Dashboard/",
      repo: "https://github.com/kevinlwebb/Dallas-Environmental-Dashboard",
      tag: "Civic · Map",
      accent: "#16a34a",
    },
    {
      name: "Georgia School Analysis",
      desc: "2015–2021 CRDC civil-rights reporting paradox, interactive map & GLM/ML findings.",
      url: "https://kevinlwebb.github.io/School-Discrimination-Analysis/",
      repo: "https://github.com/kevinlwebb/School-Discrimination-Analysis",
      tag: "Data Science",
      accent: "#c2410c",
    },
    {
      name: "Tweet Aggression NLP",
      desc: "Interactive client-side tweet classifier, data-leakage forensics & 5-fold CV benchmark.",
      url: "https://kevinlwebb.github.io/TwitterAggressionProject/",
      repo: "https://github.com/kevinlwebb/TwitterAggressionProject",
      tag: "NLP · Demo",
      accent: "#e11d48",
    },
  ],

  outsideWork: [
    { emoji: "⚽", label: "San Diego FC & pickup soccer" },
    { emoji: "✈️", label: "Travel & itineraries" },
    { emoji: "🐍", label: "Python & automation" },
    { emoji: "🎮", label: "Pokémon & side projects" },
  ],
};
