// Edit this file to update your personal info, links and EmailJS keys.

export const profile = {
  name: "Dhruvil Modi",
  // Each of these is shown one at a time in a rotating line under your name.
  roles: ["Flutter Developer", "Software Developer", "Website Developer"],
  bio:
    "I'm a Flutter, software and web developer who enjoys building products end to end — from the screen someone taps, through the backend logic, to the data behind it. Currently working as a Flutter Developer, with hands-on experience across mobile apps, web platforms and data tooling.",
  location: "India",
  email: "dhruvil.imscit21@gmail.com", // ← replace with your real email
  github: "https://github.com/your-username", // ← replace
  linkedin: "https://linkedin.com/in/your-username", // ← replace
  resumeUrl: "", // optional link to a hosted PDF resume
};

// EmailJS — create a free account at https://www.emailjs.com
// then replace these three values (see README.md for the full walkthrough).
export const emailjsConfig = {
  serviceId: "service_i7oilgg",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "xUTs0X3VzZm2zgEPN",
};

// Education + work, newest first. type is "work" or "education".
export const timeline = [
  {
    type: "work",
    title: "Flutter Developer",
    place: "Adintors Pvt Ltd",
    dates: "June 2026 — Present",
    description: "Working full-time as a Flutter developer, building and shipping mobile features.",
  },
  {
    type: "work",
    title: "Flutter Developer Intern",
    place: "Adintors Pvt Ltd",
    dates: "Jan 2026 — June 2026",
    description: "Internship focused on Flutter app development, picking up production workflows.",
  },
  {
    type: "education",
    title: "MSc IT",
    place: "GLS University",
    dates: "2024 — 2026",
    description: "Master's in Information Technology.",
  },
  {
    type: "education",
    title: "BSc IT",
    place: "GLS University",
    dates: "2021 — 2024",
    description: "Bachelor's in Information Technology.",
  },
];

export const skillGroups = [
  {
    label: "Mobile & Frontend",
    items: ["Flutter", "Dart", "Responsive Web UI"],
  },
  {
    label: "Backend & Data",
    items: ["Python", "Django", "MySQL", "NumPy", "Pandas", "Matplotlib", "Power BI"],
  },
  {
    label: "Tools & Workflow",
    items: ["Git", "CI/CD"],
  },
  
];

// Add your real projects here later — each card renders automatically.
// `image` is optional: drop your screenshot in /public/projects/ and point to it
// as shown below (or use a full https:// URL). Leave it out / "" to skip the image.
export const projects = [
  {
    title: "Project Name",
    description: "One or two sentences on what it does and the problem it solves.",
    stack: ["Flutter", "Django", "MySQL"],
    link: "https://github.com/your-username/project",
    image: "/projects/project-name.png",
  },
  {
    title: "Project Name",
    description: "One or two sentences on what it does and the problem it solves.",
    stack: ["Flutter", "Django", "MySQL"],
    link: "https://github.com/your-username/project",
    image: "/projects/project-name.png",
  },
];
