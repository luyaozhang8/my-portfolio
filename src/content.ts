// =====================================================================
// CONTENT — all the text on your portfolio lives in this file.
// Edit text here; you never need to touch the other files for content.
//
// Rules so the site keeps building:
//   • every text value is wrapped in "double quotes"
//   • every line inside { } or [ ] ends with a comma
//   • a field left as "" is simply hidden on the page
//   • if something is wrong, the Vercel build stops and tells you the
//     line number — the live site keeps showing the last good version
// =====================================================================

import type { Project, ExperienceItem, SkillGroup } from './types';

export const PROFILE = {
  name: "Luyao Zhang",
  title: "WebGIS Frontend Developer",
  email: "luyao121401@gmail.com",
  github: "luyaozhang8",
  linkedin: "https://www.linkedin.com/in/luyao-zhang-a469053b6",
  phone: "+43 677 618 23245",
  location: "Based in Salzburg, Austria",
  workStatus: "Seeking internship",
  languages: "English (C1), Chinese (native)",
  cvUrl: "/Luyao_Zhang_CV.pdf",   // the PDF lives in public/ — write the path WITHOUT "public"
  photo: "",                      // e.g. "/photo.jpg" after putting photo.jpg in public/
  siteUrl: "https://portfolioluyao.vercel.app",
};

// --- Hero (first screen) ---
export const HERO = {
  headline: ["WEBGIS &", "GEOVIS DEV."] as [string, string],
  tagline: "I build interactive web maps and geospatial dashboards — most recently for earthquake monitoring and seismic hazard data.",
  sub: "Copernicus Master in Digital Earth student (GeoVIS track) with hands-on experience shipping WebGIS platforms for earthquake monitoring.",
};

// --- About ---
export const ABOUT = {
  paragraphs: [
    "I'm Luyao, a WebGIS frontend developer and an explorer at heart. I hold a B.Eng. in Information Management and Information Systems — a computer-science-oriented program — from the Institute of Disaster Prevention, where courses in GIS and web programming got me into building software around maps and spatial data.",
    "During my internship at GeoQuater Digital Earth I led the frontend of four seismic WebGIS projects with Vue.js, OpenLayers and GeoServer — two of them went into production while I was there. Today I'm pursuing the Copernicus Master in Digital Earth (Erasmus Mundus, GeoVIS track) in Salzburg and Olomouc.",
    "I'm looking for a WebGIS development internship — building web maps, geospatial dashboards or data-visualisation tools.",
  ],
};

// --- Projects ---
// Each project gets a card on the home page AND its own page at /projects/<slug>.
//
// media — what is shown in the big preview box (several = a slideshow):
//   { type: "image", src: "/images/projects/xxx.webp" }   ← files in public/images/projects/
//   { type: "video", src: "/images/projects/xxx.mp4" }
//   { type: "youtube", id: "VIDEO_ID" }
//   { type: "embed", src: "https://your-project.vercel.app", title: "My project" }
//        ↑ shows your live web page inside the box (it must allow being embedded)
//
// links (optional) — buttons on the card and the project page:
//   links: { live: "https://your-project.vercel.app", code: "https://github.com/luyaozhang8/your-repo" },
//
// caseStudy (optional) — extra sections on the project page, e.g.:
//   caseStudy: [
//     { heading: "The challenge", paragraphs: ["...", "..."] },
//     { heading: "What I built", bullets: ["...", "..."] },
//     { heading: "Screenshots", images: [{ src: "/images/projects/xxx.webp", caption: "..." }] },
//   ],

export const PROJECTS: Project[] = [
  {
    slug: "xinjiang-fault-db",
    label: "WebGIS Engineering",
    title: "Xinjiang Urban Active Fault Detection & Seismic Hazard Assessment DB",
    period: "Dec 2023 – Apr 2024",
    summary: "A WebGIS platform for managing active-fault detection, risk census, drilling, thematic mapping and ground-motion parameters across Xinjiang's cities.",
    highlights: [
      "Built 20+ pages across the map view and 7 business modules",
      "Sped up OpenLayers map loading by 32%",
      "Wrapped shared components and utilities to cut duplicated code",
      "Cross-browser testing on Chrome, Firefox and Edge",
      "Live demo: the same system with the client data swapped for open European data, in English, German and Chinese, so it can be shown publicly",
      "Added to the demo: a step-by-step workflow from site check and fault-activity ranking to an earthquake scenario, a 12-hour action checklist and print-ready 300 dpi maps",
      "Scenario intensity from the Allen et al. (2012) equation, checked against OpenQuake reference values; affected population from the JRC GHS-POP grid",
      "Compared the predicted intensities with 2,323 EMSC felt reports from the 2016 Norcia M6.5 earthquake",
      "Connected the demo to the EMSC real-time feed: new earthquakes appear within minutes and open as scenarios in one click, with no backend",
      "Wrote a trilingual user guide inside the demo that can be saved as PDF",
    ],
    tags: ["Vue.js", "OpenLayers", "GeoServer"],
    meta: [["Type", "Enterprise WebGIS"], ["Role", "Frontend Developer"]],
    media: [
      { type: "embed", src: "https://active-fault-explorer-demo.vercel.app", title: "Live demo (open-data version)" },
      { type: "youtube", id: "MPdzTuXMIe0" },
    ],
    links: {
      live: "https://active-fault-explorer-demo.vercel.app",
      code: "https://github.com/luyaozhang8/active-fault-explorer-demo",
    },
  },
  {
    slug: "seismic-test-site",
    label: "System Architecture",
    title: "China Seismic Test Site — On-site Work Management System",
    period: "Nov 2023 – Mar 2024",
    summary: "A management system for drilling projects at a national seismic test site, combining map layers with task statistics for staff, managers and construction teams.",
    highlights: [
      "Designed role-based access control (RBAC) for 3 user roles",
      "Built 5 core pages: login, construction units, drilling tasks and more",
      "Implemented notifications and task-review workflows",
    ],
    tags: ["Vue.js", "OpenLayers", "GeoServer", "RBAC"],
    meta: [["Type", "Management System"], ["Focus", "Access Control & Workflow"]],
    media: [
      { type: "video", src: "/images/projects/test-site-demo.mp4" },
      { type: "image", src: "/images/projects/test-site-login.webp", alt: "Login page" },
      { type: "image", src: "/images/projects/test-site-task-stats.webp", alt: "Task statistics with map layers" },
      { type: "image", src: "/images/projects/test-site-data-management.webp", alt: "Data management view" },
    ],
  },
  {
    slug: "etas-aftershock",
    label: "Full-Stack & Viz",
    title: "ETAS-based Aftershock Prediction System",
    period: "Sep 2023 – May 2024",
    summary: "A full-stack system that applies the ETAS model to historical earthquake data and maps the spatial probability of aftershocks.",
    highlights: [
      "REST API in Spring Boot handling 8,000+ seismic records",
      "Lazy-loaded map markers: 64% faster response",
      "Python crawler and pandas/NumPy pipeline for CENC earthquake data",
    ],
    tags: ["Vue.js", "Baidu Maps API", "Spring Boot", "Java", "Python", "SQL"],
    meta: [["Type", "Full-Stack System"], ["Role", "Full-Stack Developer"]],
    media: [{ type: "image", src: "/images/projects/etas-prediction-result.webp", alt: "Aftershock probability map" }],
  },
];

// --- Experience & Education (newest first) ---
export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Oct 2026 — Sep 2028",
    role: "Copernicus Master in Digital Earth",
    org: "Erasmus Mundus Joint Master · GeoVIS track",
    place: "Salzburg, Austria & Olomouc, Czechia",
    type: "Education",
    desc: "Joint master's in Earth observation, geoinformatics and geovisualisation.",
  },
  {
    period: "Oct 2023 — Apr 2024",
    role: "Front-End Development Engineer",
    org: "GeoQuater Digital Earth (Beijing) Technology",
    place: "Hebei, China",
    type: "Internship",
    desc: "Led frontend development for 4 seismic WebGIS projects; 2 were launched and put into use during the internship with positive client feedback.",
  },
  {
    period: "Oct 2020 — Jun 2024",
    role: "B.Eng. Information Management & Information Systems",
    org: "Institute of Disaster Prevention",
    place: "Hebei, China",
    type: "Education",
    desc: "Core courses: GIS Principles & Applications, Data Structures & Algorithms, Web Programming, Machine Learning.",
    points: [
      "Average 90/100 · Top 5% in major",
      "President's Scholarship (2021) · First-Class Scholarship (2022, 2023)",
    ],
  },
];

// --- Skills ---
// icon: "globe" | "layout" | "server" | "terminal" | "database" | "map"
export const SKILLS: SkillGroup[] = [
  { title: "WebGIS & Mapping", icon: "globe", items: ["OpenLayers", "GeoServer", "Baidu Maps API", "ArcGIS"] },
  { title: "Frontend", icon: "layout", items: ["JavaScript", "Vue.js", "React", "HTML / CSS", "Element UI", "Tailwind CSS"] },
  { title: "Backend & Data", icon: "server", items: ["Java", "Spring Boot", "Python", "pandas / NumPy", "SQL", "C / C++"] },
  { title: "Tools", icon: "terminal", items: ["Git", "VS Code", "IntelliJ IDEA"] },
];
