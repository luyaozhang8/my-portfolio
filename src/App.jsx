import React, { useEffect, useState, useRef } from 'react';
import { Mail, Phone, Github, Linkedin, Terminal, Globe, Layout, ArrowUpRight, FileText, MapPin, Languages } from 'lucide-react';

// =====================================================================
// PROFILE — edit your personal details here.
// Any field left as an empty string "" is simply hidden on the page.
// =====================================================================
const PROFILE = {
  name: "Luyao Zhang",
  email: "luyao121401@gmail.com",
  github: "luyaozhang8",
  linkedin: "https://linkedin.com/in/luyao-zhang-a469053b6",       // e.g. "https://www.linkedin.com/in/your-name"
  phone: ""+43 67761823245",          // e.g. "+43 660 1234567" (a European number, or leave empty)
  location: "Based in Salzburg, Austria",       // e.g. "Based in Vienna, Austria"
  workStatus: "Seeking internship",     // e.g. "EU work permit" / "Open to relocation"
  languages: "English (C1), Chinese (native)",      // e.g. "English (C1) · German (B1) · Chinese (native)"
  cvUrl: "/Luyao_Zhang_CV.pdf",          // put your CV PDF in /public (e.g. public/Luyao_Zhang_CV.pdf) and set "/Luyao_Zhang_CV.pdf"
};

const GH_ASSETS = `https://raw.githubusercontent.com/${PROFILE.github}/image-store/main`;

/**
 * Luyao Zhang's Portfolio — job-search edition (Europe)
 * - Removed the "Click to enter" cover page; the intro now sits directly in the hero.
 * - Removed the custom cursor (native cursor is better for accessibility).
 * - Contact section reworked for job applications; details live in PROFILE above.
 */

// --- Assets Configuration ---
const ASSETS = {
  // Cover Image
  cover: `${GH_ASSETS}/work1/bromo.jpg`,

  // Project 1: Xinjiang (YouTube)
  project1: [
    { type: 'youtube', id: "MPdzTuXMIe0" }
  ],

  // Project 2: Field Work System (Video + 3 Images)
  project2: [
    { type: 'video', src: `${GH_ASSETS}/work1/work1_video.mp4` },
    { type: 'image', src: `${GH_ASSETS}/work1/login.jpg` },
    { type: 'image', src: `${GH_ASSETS}/work1/任务统计.jpg` },
    { type: 'image', src: `${GH_ASSETS}/work1/数据管理.jpg` }
  ],

  // Project 3: ETAS (Single Image - Prediction Result)
  project3: [
    { type: 'image', src: `${GH_ASSETS}/aftershock/prediction_result.jpg` }
  ]
};

// --- Components ---

const ProjectSlider = ({ slides, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    timeoutRef.current = setTimeout(() => setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1)), 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [currentIndex, slides.length]);

  return (
    <div className="group relative overflow-hidden bg-zinc-100 rounded-sm aspect-[16/10] shadow-sm border border-zinc-200 transition-all duration-700 hover:shadow-2xl">
      <div className="flex transition-transform duration-1000 cubic-bezier(0.23, 1, 0.32, 1) h-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {slides.map((slide, index) => (
          <div key={index} className="min-w-full h-full relative overflow-hidden flex items-center justify-center bg-zinc-900">
            {slide.type === 'video' && (
              <video
                src={slide.src}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                onError={(e) => console.error("Video failed to load:", slide.src)}
              />
            )}
            {slide.type === 'image' && (
              <img
                src={slide.src}
                alt={title}
                // REMOVED scaling effect as requested ("不要做放大处理")
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1518186239717-319049a9ec60?q=80&w=1200"; }}
              />
            )}
            {slide.type === 'youtube' && (
              <div className="w-full h-full relative">
                <iframe
                  src={`https://www.youtube.com/embed/${slide.id}?autoplay=1&mute=1&loop=1&playlist=${slide.id}&modestbranding=1&rel=0&iv_load_policy=3`}
                  className="w-full h-full object-cover"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-8 flex gap-3 z-10">
          {slides.map((_, index) => (
            <button key={index} onClick={() => setCurrentIndex(index)} className={`h-1 transition-all duration-500 rounded-full ${currentIndex === index ? 'w-12 bg-white' : 'w-4 bg-white/40'}`} />
          ))}
        </div>
      )}

      {slides[currentIndex].type !== 'youtube' && (
        <div className="absolute top-6 right-6 z-20 pointer-events-none">
          <span className={`${slides[currentIndex].type !== 'image' ? 'bg-red-500' : 'bg-white/20'} text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full flex items-center gap-2 backdrop-blur-sm`}>
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            {slides[currentIndex].type !== 'image' ? 'Live Demo' : 'Gallery View'}
          </span>
        </div>
      )}
    </div>
  );
};

const SimpleCard = ({ children, className = "" }) => {
  return (
    <div className={`p-8 bg-white border border-zinc-200 transition-all duration-300 hover:border-zinc-400 hover:shadow-lg ${className}`}>
      <div className="relative h-full">{children}</div>
    </div>
  );
};

const App = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('opacity-100', 'translate-y-0'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const facts = [
    PROFILE.location && { icon: <MapPin size={14} />, text: PROFILE.location },
    PROFILE.workStatus && { icon: <ArrowUpRight size={14} />, text: PROFILE.workStatus },
    PROFILE.languages && { icon: <Languages size={14} />, text: PROFILE.languages },
  ].filter(Boolean);

  const contacts = [
    PROFILE.email && { icon: <Mail />, label: 'Email', text: PROFILE.email, href: `mailto:${PROFILE.email}` },
    PROFILE.linkedin && { icon: <Linkedin />, label: 'LinkedIn', text: PROFILE.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, ''), href: PROFILE.linkedin },
    PROFILE.github && { icon: <Github />, label: 'GitHub', text: PROFILE.github, href: `https://github.com/${PROFILE.github}` },
    PROFILE.phone && { icon: <Phone />, label: 'Phone', text: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}` },
  ].filter(Boolean);

  return (
    <div className="bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white scroll-smooth relative">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 0.5px, transparent 0.5px), linear-gradient(90deg, #000 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }}></div>

      <nav className="fixed top-0 w-full z-50 mix-blend-difference py-8 px-8 md:px-12 flex justify-between items-center text-white backdrop-blur-[2px]">
        <div className="text-xl font-bold tracking-[0.2em]">LY.ZHANG</div>
        <div className="hidden md:flex space-x-12 text-[10px] font-bold tracking-[0.3em] uppercase">
          {['Research', 'Timeline', 'Stack', 'Contact'].map((item) => (<a key={item} href={`#${item.toLowerCase()}`} className="hover:text-zinc-400">{item}</a>))}
          {PROFILE.cvUrl && <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 border-b border-current">CV ↓</a>}
        </div>
      </nav>

      {/* Hero */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-24 max-w-[1920px] mx-auto relative overflow-hidden z-10">
        <div className="reveal opacity-0 translate-y-12 transition-all duration-[1.5s]">
          <span className="text-xs font-bold tracking-[0.4em] text-zinc-500 uppercase block mb-8">— {PROFILE.name} · WebGIS Frontend Developer</span>
          <h1 className="text-[12vw] md:text-[8vw] font-bold leading-[0.9] tracking-tighter mb-12">GEOSPATIAL DEV <br /><span className="italic font-light text-zinc-400">&</span> RESEARCHER.</h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-xl">
              <p className="text-2xl text-zinc-600 font-light leading-relaxed">Specializing in the intersection of <span className="text-zinc-900 font-medium">Earth Observation</span> and <span className="text-zinc-900 font-medium">WebGIS Architecture</span> to make the Digital Earth accessible.</p>
              <p className="mt-4 text-base text-zinc-500 leading-relaxed">I turn complex spatiotemporal data into clear, interactive maps — with a focus on seismic monitoring, disaster response and emergency management.</p>
              {facts.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-700">
                  {facts.map((f, i) => (<li key={i} className="flex items-center gap-2"><span className="text-emerald-600">{f.icon}</span>{f.text}</li>))}
                </ul>
              )}
            </div>
            <a href="#research" className="group flex items-center gap-6 cursor-pointer interactive">
              <div className="flex flex-col text-right"><span className="text-xs font-bold tracking-widest uppercase">Explore Portfolio</span></div>
              <div className="w-16 h-16 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all duration-500 hover:scale-110"><ArrowUpRight size={24} /></div>
            </a>
          </div>
        </div>
        <div className="absolute right-[-5%] top-[20%] text-[25vw] font-bold text-zinc-200/40 select-none -z-10 leading-none tracking-tighter transition-transform duration-100 ease-linear">GIS</div>
      </section>

      {/* Projects */}
      <section id="research" className="py-20 px-8 md:px-24 max-w-[1920px] mx-auto relative z-10">
        <div className="absolute left-8 md:left-24 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-zinc-200 to-transparent hidden lg:block"></div>
        <div className="flex justify-between items-end mb-20 reveal opacity-0 translate-y-12 pl-0 lg:pl-12">
          <div><span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 block mb-4 uppercase italic">Archive — 01</span><h2 className="text-6xl font-bold tracking-tighter">Research & Projects.</h2></div>
        </div>

        <div className="space-y-24">
          {/* Project 1 - Updated Text (Implementation Focus) */}
          <div className="grid lg:grid-cols-12 gap-12 items-center reveal opacity-0 translate-y-12 relative group">
            <div className="absolute left-[-5px] top-[50%] -translate-y-1/2 w-2.5 h-2.5 bg-zinc-900 rounded-full hidden lg:block ring-4 ring-zinc-50"></div>
            <div className="lg:col-span-8 pl-0 lg:pl-12"><ProjectSlider slides={ASSETS.project1} title="Xinjiang Project" /></div>
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6"><span className="text-4xl font-black text-zinc-300">01</span><span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-zinc-900 text-white px-2 py-1">WebGIS Engineering</span></div>
              <h3 className="text-3xl font-bold mb-6 leading-none italic">Xinjiang Urban Active Fault Detection DB</h3>
              <p className="text-zinc-500 text-base leading-relaxed mb-8 text-left">
                 Responsible for frontend page architecture and core function implementation, including map interactions. Developing a comprehensive WebGIS platform covering fault detection, risk census, drilling, mapping, and ground motion parameter management.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">{['OpenLayers', 'GeoServer', 'Vue.js'].map(tag => (<span key={tag} className="text-[10px] border border-zinc-200 px-3 py-1 text-zinc-500">{tag}</span>))}</div>
              <div className="grid grid-cols-2 gap-8 border-t border-zinc-200 pt-6">
                <div><h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2 tracking-widest">Type</h4><p className="text-sm font-medium">Enterprise WebGIS</p></div>
                <div><h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2 tracking-widest">Role</h4><p className="text-sm font-medium text-zinc-600">Frontend Implementation</p></div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-zinc-200/60" />

          {/* Project 2 */}
          <div className="grid lg:grid-cols-12 gap-12 items-center reveal opacity-0 translate-y-12 relative group">
            <div className="absolute left-[-5px] top-[50%] -translate-y-1/2 w-2.5 h-2.5 bg-zinc-300 rounded-full hidden lg:block ring-4 ring-zinc-50"></div>
            <div className="lg:col-span-4 pl-0 lg:pl-12 order-2 lg:order-1 text-right lg:text-left flex flex-col justify-center">
              <div className="flex items-center lg:justify-start justify-end gap-4 mb-6"><span className="text-4xl font-black text-zinc-300">02</span><span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-zinc-900 text-white px-2 py-1">System Architecture</span></div>
              <h3 className="text-3xl font-bold mb-6 leading-none italic">Field Work Information <br/>Management System</h3>
              <p className="text-zinc-500 text-base leading-relaxed mb-8">Engineered a comprehensive system for drilling project management, statistical analysis, and construction team oversight. Integrated map layers with task statistics and designed RBAC logic to streamline collaborative workflows.</p>
              <div className="flex flex-wrap lg:justify-start justify-end gap-2 mb-8">{['Vue.js', 'RBAC', 'Workflow', 'OpenLayers'].map(tag => (<span key={tag} className="text-[10px] border border-zinc-200 px-3 py-1 text-zinc-500">{tag}</span>))}</div>
              <div className="grid grid-cols-2 gap-8 border-t border-zinc-200 pt-6">
                <div><h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2 tracking-widest">Type</h4><p className="text-sm font-medium">Management System</p></div>
                <div><h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2 tracking-widest">Focus</h4><p className="text-sm font-medium text-zinc-600">Access Control & Workflow</p></div>
              </div>
            </div>
            <div className="lg:col-span-8 order-1 lg:order-2"><ProjectSlider slides={ASSETS.project2} title="Field Work" /></div>
          </div>

          <div className="w-full h-px bg-zinc-200/60" />

          {/* Project 3 - Layout 8:4 ratio (Image:Text) - Updated Description & Single Image */}
          <div className="grid lg:grid-cols-12 gap-12 items-center reveal opacity-0 translate-y-12 relative group">
            <div className="absolute left-[-5px] top-[50%] -translate-y-1/2 w-2.5 h-2.5 bg-zinc-300 rounded-full hidden lg:block ring-4 ring-zinc-50"></div>
            {/* Expanded Media Column (8/12) */}
            <div className="lg:col-span-8 pl-0 lg:pl-12"><ProjectSlider slides={ASSETS.project3} title="ETAS System" /></div>
            {/* Text Column (4/12) */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6"><span className="text-4xl font-black text-zinc-300">03</span><span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-zinc-900 text-white px-2 py-1">Algorithm & Viz</span></div>
              <h3 className="text-3xl font-bold mb-6 leading-none italic">ETAS-based Aftershock <br/>Prediction System</h3>
              <p className="text-zinc-500 text-base leading-relaxed mb-8 text-left">
                A seismic aftershock prediction system based on the ETAS model. Focusing on post-earthquake analysis, it visualizes the spatial distribution of potential aftershock probabilities based on historical data.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">{['Java', 'SpringBoot', 'BMap API', 'SQL'].map(tag => (<span key={tag} className="text-[10px] border border-zinc-200 px-3 py-1 text-zinc-500">{tag}</span>))}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline - Updated Academic Text */}
      <section id="timeline" className="py-20 px-8 md:px-24 max-w-[1920px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 reveal opacity-0 translate-y-12 transition-all duration-1000"><span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 block mb-8 uppercase italic">History</span><h2 className="text-5xl font-bold tracking-tighter">Academic & <br/> Professional.</h2></div>
          <div className="lg:col-span-8 space-y-16 reveal opacity-0 translate-y-12 transition-all duration-1000 delay-200">
            {[
                { year: '2023 — 2024', role: 'Front-End Dev Engineer', org: 'GeoQuater / Beijing', type: 'Internship', desc: 'Responsible for the front-end development and map functionality implementation for multiple seismic monitoring systems. Translated complex geological metrics into intuitive dashboards.' },
                { year: '2020 — 2024', role: 'B.Eng. Information Management', org: 'IDP / Hebei', type: 'Education', desc: 'Academic focus on GIS, Emergency Information Management, and Platform Implementation. Developing a deep understanding of disaster prevention technology through a digital lens.' }
            ].map((item, index) => (
                <div key={index} className="relative pl-8 border-l border-zinc-200 hover:border-zinc-900 transition-colors duration-500"><div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-zinc-900 rounded-full ring-4 ring-white"></div><div className="text-xs font-bold tracking-[0.2em] text-zinc-400 mb-2 uppercase">{item.year}</div><div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-4"><h3 className="text-2xl font-bold italic">{item.role}</h3><span className="text-sm font-medium text-zinc-500">@ {item.org}</span><span className="text-[10px] font-bold uppercase border border-zinc-200 px-2 py-0.5 rounded-full ml-auto text-zinc-400">{item.type}</span></div><p className="text-zinc-500 text-xl leading-relaxed max-w-2xl">{item.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="py-20 bg-zinc-100 px-8 md:px-24 relative z-10 border-y border-zinc-200">
        <div className="max-w-[1800px] mx-auto grid md:grid-cols-2 gap-16 items-start relative">
            <div className="reveal opacity-0 translate-y-12 sticky top-32">
              <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 block mb-8 uppercase">Technical Proficiency</span>
              <h2 className="text-7xl font-bold tracking-tighter leading-none mb-12 italic">TECHNICAL <br/> FOUNDATION.</h2>
              <p className="text-zinc-500 text-xl max-w-md leading-relaxed mb-8">My background focuses on front-end engineering and geospatial technologies, enabling me to build intuitive tools for Digital Earth applications.</p>
            </div>

            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-zinc-300 -translate-x-1/2"></div>

            <div className="grid grid-cols-1 gap-6 reveal opacity-0 translate-y-12 delay-300">
              {[
                { title: 'WebGIS Development', icon: <Globe className="text-zinc-900" />, skills: ['OpenLayers', 'GeoServer', 'BMap API', 'ArcGIS'] },
                { title: 'Front-End Stack', icon: <Layout className="text-zinc-900" />, skills: ['Vue.js', 'JavaScript', 'HTML/CSS', 'Element UI'] },
                { title: 'Tools', icon: <Terminal className="text-zinc-900" />, skills: ['VS Code', 'Git', 'PyCharm', 'IntelliJ', 'Eclipse'] }
              ].map((group, i) => (
                <SimpleCard key={i} className="group p-10 rounded-sm">
                  <div className="flex justify-between items-start mb-6"><div className="p-3 bg-zinc-100 rounded-sm group-hover:bg-zinc-900 group-hover:text-white transition-colors">{group.icon}</div><span className="text-zinc-200 text-6xl font-black leading-none opacity-20 transition-opacity">0{i+1}</span></div>
                  <h3 className="font-bold tracking-tight text-2xl italic mb-2">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">{group.skills.map((s, j) => (<span key={j} className="text-[10px] font-bold tracking-widest uppercase border border-zinc-100 bg-zinc-50 px-3 py-1.5 rounded-sm group-hover:border-zinc-200 transition-colors">{s}</span>))}</div>
                </SimpleCard>
              ))}
            </div>
        </div>
      </section>

      {/* Footer */}
      <section id="contact" className="py-40 bg-zinc-900 text-white px-8 relative overflow-hidden z-10 text-center">
        <span className="text-xs font-bold tracking-[0.5em] text-emerald-400 mb-12 block uppercase">Open to WebGIS &amp; Frontend Interships in Europe</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-12 uppercase text-zinc-300">UNVEILING COMPLEXITY.<br/> EMPOWERING RESCUE.</h2>
        <p className="text-zinc-400 text-xl font-light mb-16 max-w-3xl mx-auto">I build high-interactivity visualizations of complex spatiotemporal data for emergency services and Earth-observation teams. Let&rsquo;s talk.</p>
        {PROFILE.cvUrl && (
          <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 mb-20 px-8 py-4 bg-white text-zinc-900 text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-400 transition-colors">
            <FileText size={18} /> Download CV
          </a>
        )}
        <div className={`grid gap-6 max-w-5xl mx-auto mb-32 ${contacts.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : contacts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {contacts.map((c) => (
            <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex flex-col items-center p-8 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800/50 transition-all rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">
              <span className="mb-4 text-zinc-500 group-hover:text-white">{c.icon}</span>
              <span className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-2">{c.label}</span>
              <span className="text-lg font-light text-zinc-300 group-hover:text-white break-all">{c.text}</span>
            </a>
          ))}
        </div>
        <div className="flex justify-center border-t border-zinc-800 pt-12 text-zinc-500 text-[10px] font-bold tracking-[0.3em] uppercase">© {new Date().getFullYear()} {PROFILE.name} — WebGIS Developer</div>
        <div className="absolute inset-0 z-[-1] opacity-20"><div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div></div>
      </section>
    </div>
  );
};

export default App;
