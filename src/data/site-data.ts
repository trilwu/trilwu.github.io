/** Site configuration */
export const siteConfig = {
  name: "Tri Luu",
  role: "Security Engineering",
  description: "Researching security for securities. Building tools, breaking things, applying AI to both sides of the attack surface.",
};

/** What I'm focused on right now */
export const now = [
  "Applying AI to automate threat detection and red team workflows",
  "Building defense-in-depth for a financial services firm",
  "Writing about security engineering on Substack",
  "Mentoring capstone students on applied AI for security",
];

/** Featured projects */
export const projects = [
  {
    title: "APTTrail",
    description: "Aggregates APT indicators of compromise from Maltrail into a clean hourly-updated threat feed. Used by security teams to enrich their detection rules.",
    url: "https://github.com/trilwu/apttrail",
    tags: ["Threat Intelligence", "IoC", "Python"],
  },
  {
    title: "SecSkills",
    description: "Turns Claude Code into a penetration testing assistant — custom security skills for recon, exploitation, and reporting workflows.",
    url: "https://github.com/trilwu/secskills",
    tags: ["AI + Security", "Claude", "Red Team"],
  },
  {
    title: "CrossPet",
    description: "A fun playground on an ESP32-C3 based e-ink device for my reading habits — virtual pet, mini-games, and tools squeezed into limited resources.",
    url: "https://trilwu.github.io/crosspet/",
    tags: ["ESP32", "E-Reader", "Side Project"],
  },
];

/** Interests — what people can reach out about */
export const interests = [
  "Applied AI for Security",
  "Offensive Security",
  "Defensive Security",
  "Enterprise AI Security",
  "Threat Hunting",
  "Security Automation",
  "Open Source",
];

/** Social links */
export const socialLinks = [
  { label: "GitHub", href: "https://github.com/trilwu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/trilwu/" },
  { label: "Substack", href: "https://trilwu.substack.com/" },
];

/** Writing section */
export const writing = {
  description: "Notes on applied AI for security engineering — how AI changes both offense and defense. Things I find worth sharing.",
  url: "https://trilwu.substack.com/",
  topics: [
    "Using LLMs for threat hunting and detection engineering",
    "AI-powered offensive security and red teaming",
    "Enterprise AI security — risks, governance, and defense",
    "Building security programs from scratch",
  ],
};
