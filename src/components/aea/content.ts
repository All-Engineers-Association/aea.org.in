// All copy shown on the AEA Club site lives here. Edit this file to update the page;
// components in this folder only handle layout and behaviour. See docs/CONTENT.md.
//
// The hero and "Who we are" photos in /public/images are placeholders —
// replace them with club photos when available (keep the same filenames, or update `img()` paths).

/** Previous club site; still hosts the members-only projects portal. */
export const SOURCE = "https://aea-club-website.vercel.app";
const img = (name: string) => `/images/${name}`;

export const navLinks = [
  { label: "About", href: "/#story" },
  { label: "Departments", href: "/#departments" },
  { label: "Events", href: "/#events" },
  { label: "Team", href: "/#team" },
  { label: "Projects", href: "/#projects" },
] as const;

export const links = {
  join: "/#join",
  story: "/#story",
  departments: "/#departments",
  projects: `${SOURCE}/projects.html`,
  email: "mailto:supportaeac@gmail.com",
  notify: "mailto:supportaeac@gmail.com?subject=Tech%20Latent%20updates",
};

export const hero = {
  badge: "All Engineers Association · Siliguri, West Bengal",
  title: "Build what moves tomorrow.",
  lead: "One club. Every discipline. A living network of engineers turning curiosity into capability — and capability into impact.",
  image: { src: img("hero-auditorium.jpg"), alt: "Rows of empty chairs in a dark auditorium" },
  facts: ["500+ minds in motion", "Curious by default", "Built across boundaries", "Ready for what’s next"],
};

export const departments = {
  eyebrow: "Our expertise",
  title: "Different inputs. One signal.",
  body: "Pick a direction, then cross the room. Our strongest work happens at the edges between disciplines.",
  items: [
    {
      name: "Mechanical",
      glyph: "◌",
      body: "Robotics, CAD, systems design, and the elegant art of making things move.",
    },
    {
      name: "Computer Science",
      glyph: "{ }",
      body: "Full-stack builds, AI/ML, cybersecurity, and software with a point of view.",
    },
    {
      name: "Electronics",
      glyph: "⌁",
      body: "Embedded systems, power, IoT, and circuits that make the invisible useful.",
    },
    {
      name: "Civil",
      glyph: "╱╲",
      body: "Structural thinking, sustainable construction, and cities built for people.",
    },
    {
      name: "Chemical",
      glyph: "✣",
      body: "Materials, process optimization, and environmental solutions that scale.",
    },
    {
      name: "Aerospace",
      glyph: "✧",
      body: "Aerodynamics, propulsion, and the stubborn belief that up is a direction.",
    },
  ] as const,
};

export const stripTitle = "Curious by default. Built across boundaries.";
export const stripBody =
  "We connect mechanical minds with software builders, circuit hackers with civil thinkers, and every curious engineer in between.";

export const about = {
  eyebrow: "Who we are",
  title: "The room where disciplines collide.",
  body: [
    "AEA Club is a multidisciplinary engineering community for students who want more than a syllabus.",
    "We connect mechanical minds with software builders, circuit hackers with civil thinkers, and every curious engineer in between. Through projects, workshops, mentorship, and a little healthy chaos, we make room for ideas to become real.",
  ],
  cta: "See our orbit",
  image: { src: img("about-mingling.jpg"), alt: "People mingling at an indoor event with warm lighting" },
};

export const stats = {
  eyebrow: "Why AEA exists",
  title: "One club. Every discipline. One shared voice.",
  body: "A living network of engineers turning curiosity into capability — and capability into impact.",
  items: [
    { value: "500+", label: "Engineers in our network" },
    { value: "50+", label: "Events & workshops / year" },
    { value: "06", label: "Engineering departments" },
    { value: "01", label: "Shared voice" },
  ],
};

export const event = {
  eyebrow: "On the radar · Upcoming event",
  title: "Tech Latent",
  body: "A stage for the ideas, projects, demos, and weird little experiments that make engineering worth doing. Bring what you’re building.",
  cta: "Get notified",
  details: [
    { label: "When", value: "TBA · 2026" },
    { label: "Format", value: "Showcase + live demos" },
  ],
};

export const team = {
  eyebrow: "People in motion · Leadership",
  title: "The signal is people.",
  body: "Students leading students. Mentors opening doors. A crew that keeps the whole system moving.",
  cta: "Join the club",
  people: [
    {
      initials: "AD",
      name: "Arkajyoti Das",
      role: "01 / President",
      tags: ["Direction", "Culture", "Impact"],
      bio: "Leads AEA with clarity, purpose, and a bias toward meaningful engineering impact. District Ranker — Class 10 Board.",
      linkedin: "https://www.linkedin.com/in/arkajyoti-das-a50825417/",
    },
    {
      initials: "MA",
      name: "Md Ayan Sk",
      role: "02 / Vice President",
      tags: ["Research", "Strategy"],
      bio: "IIT Madras student, IIT Ropar intern. Bringing academic depth and a builder’s instinct to every club initiative.",
      linkedin: "https://www.linkedin.com/in/md-ayan-sk-16a264322/",
    },
    {
      initials: "BA",
      name: "Banti Agarwal",
      role: "03 / Secretary",
      tags: ["Systems", "Ops"],
      bio: "10 SGPA MAKAUT. Keeping the club sharp, coordinated, and ready to move together.",
      linkedin: "https://www.linkedin.com/in/banti-agarwal-ab6086385/",
    },
    {
      initials: "MS",
      name: "Mit Sharma",
      role: "04 / Treasurer",
      tags: ["Finance", "Planning"],
      bio: "Managing the club’s finances with precision and transparency. Every rupee powers great engineering.",
    },
    {
      initials: "BB",
      name: "Bethin Baishya",
      role: "05 / Event Coordinator",
      tags: ["Events", "Logistics"],
      bio: "Orchestrating impactful events — from workshops and hackathons to seminars and club drives.",
    },
  ] as { initials: string; name: string; role: string; tags: string[]; bio: string; linkedin?: string }[],
};

export const roles = {
  eyebrow: "Find your frequency",
  title: "There’s a place for your signal.",
  body: "Open roles for the people who want to shape what AEA becomes next.",
  items: [
    { title: "Technical Lead", tags: "Projects · Workshops · Mentoring" },
    { title: "Events Architect", tags: "Planning · Logistics · Creativity" },
    { title: "Media & Comms", tags: "Content · Reels · Branding" },
    { title: "Design Director", tags: "Figma · Visuals · Systems" },
    { title: "Partnerships", tags: "Networking · Sponsors · Comms" },
  ],
};

export const projects = {
  eyebrow: "Open projects",
  title: "Real engineering, run by members.",
  body: "Real engineering projects run by AEA Club members. Access is restricted to verified AEA Club members.",
  cta: "View all projects",
  items: [
    {
      category: "Web Development",
      status: "Active",
      title: "AEA Club Web Development",
      excerpt:
        "The official AEA Club website is an open, evolving platform. We are actively looking for members who can contribute to frontend development, UI/UX improvements, accessibility, and ongoing maintenance of the codebase.",
      stack: "HTML · CSS · JS",
      seats: "2 seats open",
    },
    {
      category: "IoT · Embedded Systems",
      status: "Upcoming",
      title: "Smart Campus Automation System",
      excerpt:
        "A campus-wide automation initiative to monitor energy consumption, automate lighting, and collect environmental sensor data in real time — hardware design plus a centralised dashboard.",
      stack: "Arduino · Python · IoT",
      seats: "3 seats open",
    },
  ],
};

export const finalCta = {
  title: "Voice of engineers. Built for what’s next.",
  body: "Unite ✦ Build ✦ Rise ✦ Lead",
};

export const join = {
  eyebrow: "Open enrollment",
  title: "Make your move.",
  body: "Bring the half-built idea. The impossible question. The thing you haven’t found a team for yet.",
  details: [
    { label: "Email", value: "supportaeac@gmail.com", href: "mailto:supportaeac@gmail.com" },
    { label: "Location", value: "Siliguri, West Bengal" },
    { label: "Status", value: "Open" },
    { label: "Access", value: "Everyone" },
  ] as { label: string; value: string; href?: string }[],
  departments: [
    "Mechanical Engineering",
    "Computer Science",
    "Electronics Engineering",
    "Civil Engineering",
    "Chemical Engineering",
    "Aerospace Engineering",
    "Other",
  ],
  years: ["First Year", "Second Year", "Third Year", "Final Year", "Post-Graduate"],
};

export const footer = {
  tagline: "Voice of Engineers.",
  body: "Built for what’s next.",
  contact: [
    { label: "supportaeac@gmail.com", href: "mailto:supportaeac@gmail.com" },
    { label: "Siliguri, West Bengal" },
  ] as { label: string; href?: string }[],
  motto: "Unite ✦ Build ✦ Rise ✦ Lead",
  copyright: "© 2026 AEA Club",
};
