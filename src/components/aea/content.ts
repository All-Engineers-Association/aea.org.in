// All copy shown on the AEA site lives here. Edit this file to update the page;
// components in this folder only handle layout and behaviour. See docs/CONTENT.md.
//
// The hero and "Who we are" photos in /public/images are placeholders —
// replace them with AEA photos when available (keep the same filenames, or update `img()` paths).

import { DEPARTMENTS, YEARS } from "@/lib/member-options";

/** Previous AEA site; still hosts the members-only projects portal. */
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
  notify: "mailto:supportaeac@gmail.com?subject=Vision%20to%20Venture%20updates",
};

export const hero = {
  badge: "All Engineers Association · Siliguri, West Bengal",
  title: "Build what moves tomorrow.",
  lead: "One association. Every discipline. A living network of engineers turning curiosity into capability — and capability into impact.",
  image: { src: img("hero-team.jpg"), alt: "Five AEA members in suits and ties presenting on stage in front of the AEA logo" },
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
    "The All Engineers Association (AEA) is a multidisciplinary engineering community for students who want more than a syllabus.",
    "We connect mechanical minds with software builders, circuit hackers with civil thinkers, and every curious engineer in between. Through projects, workshops, mentorship, and a little healthy chaos, we make room for ideas to become real.",
  ],
  cta: "See our orbit",
  image: {
    src: img("about-presentation.jpg"),
    alt: "An AEA member presenting a slide titled “Five Platforms → One Home”, showing LinkedIn, LeetCode, GitHub, Kaggle and Google Scholar feeding into AEA",
  },
};

export const stats = {
  eyebrow: "Why AEA exists",
  title: "One association. Every discipline. One shared voice.",
  body: "A living network of engineers turning curiosity into capability — and capability into impact.",
  items: [
    { value: "500+", label: "Engineers in our network" },
    { value: "50+", label: "Events & workshops / year" },
    { value: "06", label: "Engineering departments" },
    { value: "01", label: "Shared voice" },
  ],
};

export const event = {
  eyebrow: "On the radar · Upcoming webinar",
  title: "Vision to Venture",
  subtitle: "From idea to startup",
  body: "Abhishek Gupta, CEO of Sargvision, on turning an idea into a startup — with practical advice straight from a founder.",
  badges: ["Totally free", "Free e-certificates for all participants"],
  cta: "Get notified",
  details: [
    { label: "Date", value: "30 Dec 2026" },
    { label: "Time", value: "6:45 PM onwards" },
    { label: "Speaker", value: "Abhishek Gupta", note: "CEO · Sargvision" },
    { label: "Format", value: "Online webinar" },
  ],
  speakerCredentials: "NVIDIA Certified AI Professional · Erasmus Mundus Scholar (EU) · NASA Space Apps Global Nominee",
  poster: {
    src: img("event-vision-to-venture.jpg"),
    alt: "Poster: AEA presents Vision to Venture, from idea to startup, with Abhishek Gupta, CEO of Sargvision. 30 Dec 2026, 6:45 PM onwards. Totally free, with free e-certificates for all participants.",
    width: 1022,
    height: 1280,
  },
  past: {
    label: "Past events",
    items: [
      {
        title: "Google Gemini Session",
        kind: "Session",
        body: "An insightful session exploring the features and capabilities of Google's Gemini AI models.",
        details: [
          { label: "Date", value: "28th Nov 2026" },
          { label: "Time", value: "6:30 PM onwards" },
          { label: "Speaker", value: "Shaurya Chauhan", note: "Google Student Ambassador" },
          { label: "Format", value: "Online Webinar" },
        ],
        image: {
          src: img("event-google-gemini-session.jpg"),
          alt: "Google Gemini Session — Online Webinar with Shaurya Chauhan on 28th November 2026, 6:30 PM onwards",
        },
      },
    ],
  },
};

export const team = {
  eyebrow: "People in motion · Leadership",
  title: "The signal is people.",
  body: "Students leading students. Mentors opening doors. A crew that keeps the whole system moving.",
  cta: "Join Us",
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
      bio: "IIT Madras student, IIT Ropar intern. Bringing academic depth and a builder’s instinct to every AEA initiative.",
      linkedin: "https://www.linkedin.com/in/md-ayan-sk-16a264322/",
    },
    {
      initials: "BA",
      name: "Banti Agarwal",
      role: "03 / Secretary",
      tags: ["Systems", "Ops"],
      bio: "10 SGPA MAKAUT. Keeping the association sharp, coordinated, and ready to move together.",
      linkedin: "https://www.linkedin.com/in/banti-agarwal-ab6086385/",
    },
    {
      initials: "MS",
      name: "Mit Sharma",
      role: "04 / Treasurer",
      tags: ["Finance", "Planning"],
      bio: "Managing the association’s finances with precision and transparency. Every rupee powers great engineering.",
    },
    {
      initials: "BB",
      name: "Bethin Baishya",
      role: "05 / Corporate Lead",
      tags: ["Sponsors", "Industry"],
      bio: "Building AEA’s links with companies and sponsors — partnerships, industry talks and opportunities for members.",
    },
  ] as { initials: string; name: string; role: string; tags: string[]; bio: string; linkedin?: string }[],
};

export const roles = {
  eyebrow: "Find your team",
  title: "There’s a place for your signal.",
  body: "Five departments run AEA. Pick the one that fits how you like to work.",
  items: [
    { title: "Technical", tags: "Projects · Workshops · Mentoring" },
    { title: "Management", tags: "Planning · Events · Operations" },
    { title: "PR", tags: "Outreach · Community · Communications" },
    { title: "Media", tags: "Content · Design · Reels" },
    { title: "Corporate", tags: "Sponsors · Industry · Partnerships" },
  ],
};

export const projects = {
  eyebrow: "Open projects",
  title: "Real engineering, run by members.",
  body: "Real engineering projects run by AEA members. Access is restricted to verified AEA members.",
  cta: "View all projects",
  items: [
    {
      category: "Web Development",
      status: "Active",
      title: "AEA Web Development",
      excerpt:
        "The official AEA website is an open, evolving platform. We are actively looking for members who can contribute to frontend development, UI/UX improvements, accessibility, and ongoing maintenance of the codebase.",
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
  // The dropdown options live in src/lib/member-options.ts, because the server checks them too.
  departments: [...DEPARTMENTS],
  years: [...YEARS],
  form: {
    steps: ["Sign in", "Your details"],
    signIn: {
      title: "Join the association",
      body: "Takes under a minute. No password needed.",
      google: "Continue with Google",
      googleSoon: "Coming soon",
      or: "or continue with email",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      sendCode: "Email me a code",
      oldMemberHint: "Joined on the old site? Use the same email — your member ID carries over.",
      privacy: "We only use your email for your membership.",
      googleErrors: {
        popupBlocked: "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
        unauthorizedDomain: "Google sign-in isn’t enabled for this address yet. Use your email instead.",
        failed: "Google sign-in didn’t work. Try again, or use your email.",
      },
    },
    code: {
      title: "Check your inbox",
      body: "We sent a 6-digit code to",
      changeEmail: "Change",
      label: "6-digit code",
      verify: "Verify and continue",
      resend: "Resend code",
      // "{s}" is replaced with the seconds left.
      resendIn: "Resend in {s}s",
      resent: "New code sent.",
      hint: "The code expires in 10 minutes. Can’t find it? Check your spam folder.",
      errors: {
        INVALID_OTP: "That code isn’t right. Check it and try again.",
        OTP_EXPIRED: "That code has expired. Send yourself a new one.",
        TOO_MANY_ATTEMPTS: "Too many tries. Send yourself a new code.",
      },
    },
    details: {
      title: "Tell us about you",
      signedInAs: "Signed in as",
      nameLabel: "Full name",
      namePlaceholder: "Full name",
      departmentLabel: "Department",
      yearLabel: "Year of study",
      messageLabel: "Message",
      messagePlaceholder: "Why do you want to join AEA? (optional)",
      submit: "Join AEA ↗",
    },
    done: {
      // "{name}" is replaced with the member's first name.
      welcomeTitle: "Welcome to AEA, {name}",
      welcomeBody: "You’re in. We’ve emailed your member ID to you as well.",
      memberTitle: "Welcome back, {name}",
      memberBody: "Your membership is active. Here’s your card.",
      card: {
        org: "All Engineers Association",
        kind: "Member",
        status: "Active",
        idLabel: "Member ID",
        nameLabel: "Name",
        departmentLabel: "Department",
        yearLabel: "Year",
        sinceLabel: "Member since",
      },
      copyId: "Copy ID",
      copied: "Copied",
      exploreLabel: "Explore",
      next: [
        { label: "Upcoming events", href: "/#events" },
        { label: "Member projects", href: "/#projects" },
        { label: "Meet the team", href: "/#team" },
      ],
      signOut: "Sign out",
    },
    working: "One moment…",
    genericError: "Something went wrong. Please try again.",
  },
};

export const footer = {
  tagline: "Voice of Engineers.",
  body: "Built for what’s next.",
  contact: [
    { label: "supportaeac@gmail.com", href: "mailto:supportaeac@gmail.com" },
    { label: "Siliguri, West Bengal" },
  ] as { label: string; href?: string }[],
  motto: "Unite ✦ Build ✦ Rise ✦ Lead",
  copyright: "© 2026 All Engineers Association",
};
