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
  phone: "",
  location: "Based in Salzburg, Austria",
  workStatus: "Seeking internship",
  languages: "English (C1), Chinese (native)",
  cvUrl: "/Luyao_Zhang_CV.pdf",   // the PDF lives in public/ — write the path WITHOUT "public"
  avatar: "/avatar.webp",         // round photo at the start of the home page; "" hides it
  siteUrl: "https://portfolioluyao.vercel.app",
  // Contact form: paste the Web3Forms access key here (get it at web3forms.com with your email).
  // It is meant to be public — it can only deliver messages to your inbox.
  // While it is "", the Send button opens the visitor's email app instead.
  contactFormKey: "b91a82b8-95c2-4000-910e-b28c59d3369d",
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
    "I'm looking for a WebGIS development internship — building web maps, geospatial dashboards or data-visualisation tools, including Earth-observation work for humanitarian and environmental questions.",
  ],
};

// --- Projects ---
// Each project gets a card in "Projects at a glance" on the home page AND its own page at /projects/<slug>.
//
// Card fields — order, featured (large card), kind ("WebGIS" | "Earth Observation" | "Full-stack"),
// year, context, role, shortTitle (≤ 40 characters), oneLiner (≤ 120 characters), cover, liveBadge.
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
    order: 1,
    featured: true,
    kind: "WebGIS",
    year: "2023–24 · demo 2026",
    context: "Internship",
    role: "Frontend developer",
    shortTitle: "Urban Active Fault DB",
    oneLiner: "Built in my internship (7 modules, 32% faster map loading); later adapted to open data as a live demo.",
    cover: "/images/projects/cover-fault-db.webp",
    liveBadge: "Live demo",
    label: "WebGIS Engineering · Internship",
    title: "Xinjiang Urban Active Fault Detection & Seismic Hazard Assessment DB",
    period: "Dec 2023 – Apr 2024 · open-data demo 2026",
    summary: "A WebGIS platform for managing active-fault detection, risk census, drilling, thematic mapping and ground-motion parameters across Xinjiang's cities, built during my internship (video). Because it runs on client data, I later adapted it to open European data so it can be shown publicly, and optimised and extended it (live demo).",
    highlights: [
      "Built 20+ pages across the map view and 7 business modules",
      "Sped up OpenLayers map loading by 32%",
      "Wrapped shared components and utilities to cut duplicated code",
      "Cross-browser testing on Chrome, Firefox and Edge",
      "Open-data demo: replaced the client data with open European data and added site checks, fault-activity ranking, earthquake scenarios and print-ready maps, in English, German and Chinese",
    ],
    tags: ["Vue.js", "OpenLayers", "GeoServer"],
    meta: [["Type", "Enterprise WebGIS · Internship"], ["Role", "Frontend Developer"]],
    media: [
      { type: "youtube", id: "MPdzTuXMIe0" },
      { type: "embed", src: "https://active-fault-explorer-demo.vercel.app", title: "Open-data demo (live)" },
    ],
    links: {
      live: "https://active-fault-explorer-demo.vercel.app",
      liveLabel: "Live demo",
      code: "https://github.com/luyaozhang8/active-fault-explorer-demo",
    },
    caseStudy: [
      {
        heading: "The internship project",
        paragraphs: [
          "At GeoQuater Digital Earth I worked on the frontend of this platform for urban active-fault detection and seismic hazard assessment in Xinjiang, built with Vue.js, OpenLayers and GeoServer. The video above shows the original system.",
        ],
        bullets: [
          "Built 20+ pages across the map view and 7 business modules",
          "Sped up OpenLayers map loading by 32%",
          "Wrapped shared components and utilities to cut duplicated code",
          "Cross-browser testing on Chrome, Firefox and Edge",
        ],
      },
      {
        heading: "Open-data demo",
        paragraphs: [
          "The original system runs on client data and cannot be made public. I adapted it to open European data — EFSM20, NOAFaults and QAFI faults and the EMSC earthquake catalogue — so it can be shown and used by anyone, and then optimised and extended it.",
        ],
        bullets: [
          "**Site check**: distance to the nearest active fault and earthquakes nearby, for any address or map click",
          "**Fault activity**: faults ranked by nearby earthquakes since 1998, with a yearly time series",
          "**Earthquake scenarios**: intensity estimates from the Allen et al. (2012) equation, a 12-hour action checklist and print-ready maps",
          "**Real-time and multilingual**: recent EMSC earthquakes, and an interface in English, German and Chinese",
        ],
        link: { href: "https://active-fault-explorer-demo.vercel.app", label: "Open the live demo" },
      },
      {
        heading: "Limitations",
        paragraphs: [
          "The demo is based on public data and is no substitute for a professional site-specific seismic hazard assessment or official emergency information.",
        ],
      },
    ],
  },
  {
    slug: "al-fawwar-built-up-change",
    order: 2,
    featured: true,
    kind: "Earth Observation",
    year: "2026",
    context: "Hackathon · team",
    role: "My part of a team",
    shortTitle: "Al-Fawwar Camp, Zoomed In",
    oneLiner: "1 m change detection: the camp core grew +1% while its population rose +10% — it is getting denser.",
    cover: "/images/projects/cover-alfawwar.webp",
    label: "Earth Observation · Humanitarian",
    title: "A Changing Landscape in Hebron — Zooming in on Al-Fawwar Camp",
    period: "Nov 2026",
    summary: "A 15-student GeoHumanitarian hackathon on a question from Médecins Sans Frontières (MSF): how has the landscape around Hebron changed since 2020? While the group mapped vegetation, land cover, building and population change across the region, I zoomed in on one special place — Al-Fawwar refugee camp — to see whether it follows the regional trend. Is the camp growing out, or up?",
    highlights: [
      "Built a five-step change-detection workflow on 1 m imagery: co-registration, K-means classification, masking, hand checks and accuracy-based correction",
      "Showed that a naive image comparison is mostly noise: 96% of flagged pixels in the camp core were removed as misalignment, shadow or sharpness differences",
      "Found the camp core barely grew (+1% new buildings) while its 200 m ring grew +11%, compared with +17% in Khursa village",
      "Linked imagery with PCBS population projections: +10% people on almost the same footprint, so the camp is getting denser",
      "Validated with 20 random points per class: 77.5% overall agreement in Al-Fawwar, 76.2% in Khursa, and reported the weak 'lost' class (40%) openly",
    ],
    tags: ["Google Earth Engine", "Python (Colab)", "QGIS", "ArcGIS Pro", "K-means", "Change detection", "Accuracy assessment"],
    meta: [
      ["Type", "Group hackathon · my own zoom-in study"],
      ["My role", "Al-Fawwar camp analysis (solo, own data)"],
      ["Course", "GeoHumanitarian Action · Copernicus Master in Digital Earth"],
    ],
    media: [
      { type: "embed", src: "https://tommihab.github.io/Hebron-StoryMap/#fawwar", title: "Group StoryMap — Al Fawwar chapter (live)" },
      { type: "image", src: "/images/projects/alfawwar-change-map-and-density.webp", fit: "contain", alt: "Built-up change map of Al-Fawwar camp, 2022 to 2026, and new building area per 50 m cell" },
      { type: "image", src: "/images/projects/alfawwar-resolution-10m-vs-1m.webp", fit: "contain", alt: "The same camp at 10 m and 1 m resolution" },
      { type: "image", src: "/images/projects/alfawwar-vs-khursa-comparison.webp", fit: "contain", alt: "New buildings and existing building cover: Al-Fawwar camp versus Khursa village" },
    ],
    links: {
      live: "https://tommihab.github.io/Hebron-StoryMap/",
      liveLabel: "Group StoryMap",
      code: "https://github.com/tommihab/Hebron-StoryMap",
      codeLabel: "StoryMap repo",
    },
    caseStudy: [
      {
        heading: "The group project",
        paragraphs: [
          "Médecins Sans Frontières asked our class how Earth observation could show landscape change around Hebron between 2020 and 2026. Over two to three weeks, about fifteen of us split the work by theme — vegetation, land cover, buildings and population — each finding our own data, and wrote the results together as one StoryMap.",
        ],
        team: {
          themes: ["Vegetation change", "Land-cover change", "Building change", "Population change"],
          focus: "Zoom-in: Al-Fawwar refugee camp (my part)",
          linked: ["Building change", "Population change"],
        },
        link: { href: "https://tommihab.github.io/Hebron-StoryMap/", label: "View the group StoryMap" },
      },
      {
        heading: "Why zoom in on the camp",
        paragraphs: [
          "Regional analyses describe the average picture. A refugee camp is not an average place: it is small, very dense and bounded, so it may change in a very different way from the towns and villages around it. I wanted to see exactly that difference — does the camp follow the regional growth in buildings and population, or not?",
          "My question was simple: *is the camp growing out, or up?* To have a fair reference, I ran the same analysis for **Khursa**, an ordinary village nearby.",
        ],
        images: [{ src: "/images/projects/alfawwar-study-areas.webp", caption: "Study areas: Al-Fawwar camp (magenta) and Khursa village (yellow).", alt: "Satellite overview of the project footprint with Al-Fawwar camp outlined in magenta and Khursa village in yellow" }],
      },
      {
        heading: "Why 1 m imagery",
        paragraphs: [
          "Regional change mapping usually works with Sentinel-2 at 10 m. At that scale the camp is one grey block; individual buildings only become visible at about 1 m. I therefore used two Esri World Imagery Wayback scenes, from **2 February 2022** and **29 January 2026**.",
        ],
        images: [{ src: "/images/projects/alfawwar-resolution-10m-vs-1m.webp", caption: "The same camp at 10 m (Sentinel-2 scale) and 1 m (Esri Wayback).", alt: "Al-Fawwar camp shown at 10 m and at 1 m pixel size side by side" }],
      },
      {
        heading: "Five steps from two images to verified change",
        steps: [
          { title: "Imagery", text: "2022-02-02 and 2026-01-29, Esri Wayback, ~1 m." },
          { title: "Align + classify", text: "Co-register the two scenes; K-means on colour and texture; select roof classes." },
          { title: "Mask + denoise", text: "Remove OSM roads, shadow and vegetation; 2 m positional tolerance; minimum patch size 30 m²." },
          { title: "Check by hand", text: "Inspect the largest patches in QGIS; 20 random points per class." },
          { title: "Correct + compare", text: "Correct the figures with the sampled accuracy; compare camp core, 200 m ring, Khursa village and its ring." },
        ],
        notes: [
          "One example of why masking mattered: roads look like flat roofs to the classifier. Road strips made up **17–19% of the pixels** first labelled “built-up”, so I masked them with OpenStreetMap roads.",
        ],
        images: [{ src: "/images/projects/alfawwar-workflow-five-steps.webp", caption: "Step 3 example: built-up pixels before and after removing OSM road strips.", alt: "Five-step workflow and an example of built-up pixels before and after removing road strips" }],
      },
      {
        heading: "Most “change” was noise",
        paragraphs: [
          "Comparing the two dates directly flags change almost everywhere — even in blocks where nothing was built. The 2022 scene is sharper with short shadows; the 2026 scene is blurrier with long shadows, and the viewing angle and alignment differ slightly.",
          "After co-registration, a shadow mask, a 2 m position tolerance and a 30 m² minimum patch size, only **4%** of the flagged pixels in the camp core and **17%** in the surrounding ring were kept as real change.",
        ],
        bars: {
          title: "Share of pixels flagged as “changed”",
          valueLabel: "Kept as real change",
          restLabel: "Removed as noise",
          rows: [
            { label: "Camp core", value: 4 },
            { label: "200 m ring", value: 17 },
          ],
        },
        images: [{ src: "/images/projects/alfawwar-noise-filtering.webp", alt: "The same blocks in the camp core in 2022 and 2026, with different sharpness and shadows, and the share of flagged pixels kept or removed" }],
      },
      {
        heading: "What changed",
        paragraphs: [
          "The camp core barely grew: new buildings equal about **+1%** of its 2022 buildings. Most new construction sits along the southern and south-eastern edge, in the 200 m ring around the camp (**+11%**), which also had the highest density of new building area per km² of the four areas I compared.",
        ],
        stats: [
          { value: "+1%", label: "Camp core, new buildings as % of 2022 buildings" },
          { value: "+11%", label: "200 m ring around the camp" },
          { value: "Highest", label: "New building area per km² of the four areas, in the camp ring" },
        ],
        images: [{ src: "/images/projects/alfawwar-change-map-and-density.webp", caption: "Orange = new built-up, blue = flagged as lost (checked by hand). Right: new built-up area per 50 m cell.", alt: "Built-up change map of Al-Fawwar camp, 2022 to 2026, and new building area per 50 m cell" }],
      },
      {
        heading: "Compared with an ordinary village",
        paragraphs: [
          "Khursa village shows the opposite pattern: it started with little land covered by buildings and grew much more.",
        ],
        table: {
          head: ["Area", "New buildings 2022→2026 (% of 2022 buildings, corrected)", "Land covered by buildings in 2022"],
          rows: [
            ["Al-Fawwar camp core", "+1%", "48%"],
            ["Al-Fawwar 200 m ring", "+11%", "24%"],
            ["Khursa village", "+17%", "8%"],
            ["Khursa 200 m ring", "+19%", "6%"],
          ],
        },
        notes: [
          "Nearly half of the camp core was already covered by buildings in 2022, so there is little free land left to build on.",
        ],
        images: [{ src: "/images/projects/alfawwar-vs-khursa-comparison.webp", caption: "Yellow = PCBS village boundary. Bright bare slopes in the north were removed in the correction.", alt: "New buildings and existing building cover: Al-Fawwar camp versus Khursa village, with the Khursa change map" }],
      },
      {
        heading: "More people on the same land",
        paragraphs: [
          "Imagery shows footprints, not people, so I combined it with population figures. PCBS projections put the camp at **8,618 → 9,506** people (**+10%**) over the same period, while building footprint grew only about 1%. Footprint per person fell from about **16 to 15 m²**. For Khursa, population was estimated from its 2017–2021 trend (+11%), and building growth (+17%) outpaced it.",
          "Together with zero demolitions recorded in the camp for 2022–2026 (imagery and OCHA records), this points to the camp **growing up rather than out** — extra storeys or more crowded homes. Satellites cannot see storeys, so this is an inference, not a measurement. For context, UNRWA reported about 47,000 people per km² in the camp in 2023.",
        ],
        images: [{ src: "/images/projects/alfawwar-population-density.webp", alt: "Population growth versus new buildings for Al-Fawwar camp and Khursa village, footprint per person and a 2026 view of the camp core" }],
      },
      {
        heading: "How far to trust it",
        table: {
          head: ["Class (20 random points each)", "Al-Fawwar", "Khursa"],
          rows: [
            ["Built-up, no change", "95%", "90%"],
            ["Not built-up", "95%", "100%"],
            ["New", "80%", "75%"],
            ["Lost", "40%", "40%"],
            ["Overall", "77.5%", "76.2%"],
          ],
          boldLastRow: true,
        },
        notes: [
          "Figures in this project are corrected: patches I checked by hand count as checked, the rest are discounted by the sampled accuracy.",
          "**Limitations.** The “lost” class is unreliable (40%) — parallax and remaining shadows often look like disappearing buildings — so I do not report demolitions from imagery alone. Different image dates, sharpness and viewing angles limit what 1 m optical data can show. Population figures are projections, not counts. And from imagery I cannot tell who built a structure or why.",
        ],
      },
      {
        heading: "What the zoom-in shows",
        paragraphs: [
          "Seen from the region, growth means new buildings spreading over open land. Up close, Al-Fawwar tells a different story: the camp core has almost no room left and barely expands, while its population keeps rising — so it grows **up and inward**, not out. The new construction happens at its edges, in the surrounding ring.",
          "This is the kind of difference a 10 m regional view cannot show, and the reason I treated the camp as its own case. My analysis is a separate chapter of the group StoryMap.",
        ],
      },
      {
        heading: "What I learned",
        bullets: [
          "At 1 m, the hard part of change detection is not finding change but proving it is real. Most of my time went into removing false change.",
          "Reporting a weak result (40% for “lost”) is part of the result.",
          "A comparison area (Khursa) turned a single number into a finding.",
          "In a sensitive context, precise and neutral wording matters as much as the analysis.",
          "In a group project, looking for the place where the overall picture may not hold gave me a clear, self-contained question.",
        ],
      },
      {
        heading: "How we worked and credits",
        paragraphs: [
          "Each of us owned one theme and found our own data. One teammate set up a GitHub-based StoryMap editor, and we wrote our chapters in it together. The Al-Fawwar analysis on this page — data, method and results — is my individual contribution; full team credits are in the StoryMap.",
        ],
        link: { href: "https://tommihab.github.io/Hebron-StoryMap/", label: "View the group StoryMap" },
      },
    ],
  },
  {
    slug: "seismic-test-site",
    order: 3,
    kind: "WebGIS",
    year: "2023–24",
    context: "Internship",
    role: "Frontend developer",
    shortTitle: "Seismic Test Site Field System",
    oneLiner: "Role-based access for 3 user roles and task workflows on top of map layers.",
    cover: "/images/projects/cover-test-site.webp",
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
    order: 4,
    kind: "Full-stack",
    year: "2023–24",
    context: "Bachelor thesis",
    role: "Full-stack developer",
    shortTitle: "ETAS Aftershock Prediction",
    oneLiner: "Aftershock probability maps from 8,000+ records; marker loading 64% faster.",
    cover: "/images/projects/cover-etas.webp",
    label: "Bachelor Thesis · Full-Stack",
    title: "ETAS-based Aftershock Prediction System",
    period: "Sep 2023 – May 2024",
    summary: "My bachelor thesis: a full-stack system that applies the ETAS model to historical earthquake data and maps the spatial probability of aftershocks.",
    highlights: [
      "REST API in Spring Boot handling 8,000+ seismic records",
      "Lazy-loaded map markers: 64% faster response",
      "Python crawler and pandas/NumPy pipeline for CENC earthquake data",
    ],
    tags: ["Vue.js", "Baidu Maps API", "Spring Boot", "Java", "Python", "SQL"],
    meta: [["Type", "Bachelor thesis · Full-stack system"], ["Role", "Full-Stack Developer"]],
    media: [{ type: "image", src: "/images/projects/etas-prediction-result.webp", alt: "Aftershock probability map" }],
  },
];

// --- University / funder logos: hero of the home page + footer of every page ---
export const AFFILIATIONS: { label: string; href?: string; logos: { src: string; alt: string; href?: string; large?: boolean }[] } = {
  label: "Copernicus Master in Digital Earth · Erasmus Mundus",
  href: "https://www.master-cde.eu/",   // 点击文字标签打开项目官网
  // 每个 logo 各自链接到对应机构的官方网站
  logos: [
    { src: "/logos/copernicus-master.webp", alt: "Copernicus Master in Digital Earth", href: "https://www.master-cde.eu/" },
    { src: "/logos/uni-salzburg.webp", alt: "Universität Salzburg", href: "https://www.plus.ac.at/" },
    { src: "/logos/palacky-olomouc.webp", alt: "Palacký University Olomouc", href: "https://www.upol.cz/en/", large: true },
    { src: "/logos/eu-cofunded.webp", alt: "Co-funded by the European Union", href: "https://erasmus-plus.ec.europa.eu/" },
  ],
};

// --- Experience & Education (newest first) ---
export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Oct 2026 — Sep 2028",
    role: "Copernicus Master in Digital Earth",
    href: "https://www.master-cde.eu/",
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
      "Thesis: ETAS-based aftershock prediction system (full-stack, Vue.js + Spring Boot)",
    ],
  },
];

// --- Skills ---
// icon: "globe" | "layout" | "server" | "terminal" | "database" | "map"
export const SKILLS: SkillGroup[] = [
  { title: "WebGIS & Mapping", icon: "globe", items: ["OpenLayers", "GeoServer", "Baidu Maps API", "ArcGIS"] },
  { title: "Frontend", icon: "layout", items: ["JavaScript", "Vue.js", "React", "HTML / CSS", "Element UI", "Tailwind CSS"] },
  { title: "Backend & Data", icon: "server", items: ["Java", "Spring Boot", "Python", "pandas / NumPy", "SQL", "C / C++"] },
  { title: "Earth Observation & Remote Sensing", icon: "map", items: ["Google Earth Engine", "QGIS", "ArcGIS Pro", "Python (Colab)", "Change detection", "Unsupervised classification (K-means)", "Accuracy assessment"] },
  { title: "Tools", icon: "terminal", items: ["Git", "VS Code", "IntelliJ IDEA"] },
];
