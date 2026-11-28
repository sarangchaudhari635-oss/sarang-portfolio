import { useState } from 'react'
import styles from './GuiModal.module.css'

// ─── Data ─────────────────────────────────────────────────────────────

const STATS = [
  { value: '20+', label: 'HACKATHONS' },
  { value: '4', label: 'CTF COMPETITIONS' },
  { value: '3', label: 'ORGANIZED' },
  { value: '9', label: 'COMPETITION WINS' },
]

const PROJECTS = [
  {
    id: 'glitchguard',
    name: 'GLITCHGUARD',
    category: 'Hardware Security Research',
    stack: 'Rust · Xous OS · Baochip-1x · Dabao Board · Python · FastAPI · React',
    desc: 'Open-silicon hardware attack detection & defence research framework for the Dabao/Baochip-1x platform running Xous OS. Investigates fault-injection indicators, runtime integrity monitoring, and cryptographic verification. Physically worked with Baochip-1x (Stepping A0) in developer security mode.',
    award: null,
    badge: 'HARDWARE SECURITY',
    github: 'https://github.com/sarangchaudhari635-oss/GlitchGuard',
  },
  {
    id: 'trustprint',
    name: 'TRUSTPRINT',
    category: 'Silicon Security Research',
    stack: 'Rust · RTL Analysis · Waveform Analysis · MMU Modelling · BIO Firmware',
    desc: 'Silicon-level security verification research framework (v0.9.0-alpha). Rust workspace with modules for RTL parsing, waveform analysis, IRIS, BIO firmware, cryptographic evidence generation, and MMU modelling.',
    award: null,
    badge: 'SILICON SECURITY',
    github: 'https://github.com/sarangchaudhari635-oss/TRUSTPRINT',
  },
  {
    id: 'authoritygraph',
    name: 'AUTHORITYGRAPH',
    category: 'Blockchain Security / Solana',
    stack: 'TypeScript · React · Vite · Node.js · Express · Solana SDK · Zod',
    desc: 'Evidence-first, read-only Solana security posture analyzer. Identifies privileged administrative authorities: program upgrade authorities, SPL Token mint/freeze authorities, and Token-2022 account analysis.',
    award: null,
    badge: 'SOLANA SECURITY',
    github: 'https://github.com/sarangchaudhari635-oss/Authoritygraph',
  },
  {
    id: 'mole',
    name: 'Mole',
    category: 'B2B Circular Economy',
    stack: 'React · Next.js · Supabase · PostgreSQL · Tailwind CSS',
    desc: 'B2B circular economy platform enabling industries to exchange industrial waste as reusable resources. Reached the grand final of DeerHack 2026 Nepal — 10,000+ applications, 18 finalist teams from 10 countries.',
    award: '2nd Position — DeerHack 2026 Nepal 🥈 | Techvision 1st Runner-Up',
    badge: 'AWARD WINNER',
    github: 'https://github.com/sarangchaudhari635-oss',
  },
  {
    id: 'lifeevent',
    name: 'LIFEEVENT AI',
    category: 'AI / Emergency Technology',
    stack: 'AI · React · Emergency Tech',
    desc: 'AI-driven emergency assistance platform exploring how technology helps users navigate critical real-world emergency situations. Initial focus: the medical emergency journey — actionable AI guidance.',
    award: null,
    badge: 'AI / EMERGENCY TECH',
    github: 'https://github.com/sarangchaudhari635-oss/LifeEvent',
  },
  {
    id: 'teslearn',
    name: 'TesLearn',
    category: 'EdTech / Multi-Modal AI Engine',
    stack: 'Python 3.13 · FastAPI · LiteLLM · OpenRouter · SQLite · GSAP · WebSockets',
    desc: 'Turns any study topic into 7 AI-generated learning experiences: GSAP animated video, HTML5 virtual lab, interactive Markmap mind map, smart notes, podcast dialogue (TTS), comic strip, and Socratic tutor. 11 API routers with content guardrails.',
    award: null,
    badge: 'AI / EDTECH',
    github: 'https://github.com/sarangchaudhari635-oss/Teslearn',
  },
  {
    id: 'privbadge',
    name: 'PrivBadge',
    category: 'Blockchain / Web3',
    stack: 'StarkNet · Cairo · Pedersen Hash · ArgentX · Braavos',
    desc: 'On-chain credential issuance system on StarkNet L2. Pedersen Hash commitments for privacy-preserving verification. NFT badges (ERC-721 equivalent) for provable on-chain achievements. Testnet: StarkNet Sepolia.',
    award: 'Testnet Live — StarkNet Sepolia',
    badge: 'STARKNET',
    github: null,
  },
  {
    id: 'shadowhunter',
    name: 'ShadowHunter',
    category: 'Cybersecurity Tool',
    stack: 'React · GSAP · Node.js · Express · Google Cloud · Opal AI',
    desc: 'AI-powered email security tool that maps a user\'s digital footprint by discovering websites linked to their email, detects breached platforms, and generates a real-time security score.',
    award: null,
    badge: 'CYBERSECURITY',
    github: 'https://github.com/sarangchaudhari635-oss/ShadowHunter',
  },
  {
    id: 'nodesphere',
    name: 'NodeSphere',
    category: 'AI Visual Mind-Mapping',
    stack: 'React · TypeScript · Vite · React Flow · AI',
    desc: 'Visual thinking platform that transforms a single idea into a structured network of insights. Interactive node-based canvas, AI-driven idea expansion, and local-first knowledge organization.',
    award: null,
    badge: 'AI / PRODUCTIVITY',
    github: 'https://github.com/sarangchaudhari635-oss/NodeSphere',
  },
  {
    id: 'factline',
    name: 'Factline',
    category: 'AI Misinformation Detection',
    stack: 'Node.js · Express · PostgreSQL · React · NLP · Perplexity API',
    desc: 'Real-time misinformation detection system that analyzes user-submitted claims, validates them using AI and external sources, and identifies trending false narratives through semantic clustering.',
    award: null,
    badge: 'AI / INFOSEC',
    github: null,
  },
  {
    id: 'reformx',
    name: 'REFORMX',
    category: 'IoT + Smart Waste',
    stack: 'Python · IoT Sensors · ML · Mole integration',
    desc: 'Smart waste management system combining IoT-enabled smart bins with anomaly detection. AI-optimized waste collection routing and real-time monitoring dashboard.',
    award: '1st Runner-Up — SUSTAINX 2026 🥈',
    badge: 'IoT / AI',
    github: null,
  },
]

const SKILLS_BY_CATEGORY = [
  {
    label: 'Cybersecurity',
    color: 'red',
    tags: ['Ethical Hacking', 'Web App Security', 'Bug Bounty', 'Burp Suite', 'Nmap', 'Wireshark', 'Kali Linux', 'CTF', 'Vulnerability Research', 'Network Security'],
  },
  {
    label: 'Blockchain & Web3',
    color: 'purple',
    tags: ['Solana', 'Starknet', 'Cairo', 'Solidity', 'Smart Contract Security', 'On-chain Security', 'Pedersen Hash', 'ZK Commitments', 'NFT Architecture'],
  },
  {
    label: 'Hardware & IoT',
    color: 'orange',
    tags: ['ESP32', 'Embedded Systems', 'PCB Design', 'KiCad', 'Sensor Integration', 'Rust', 'Hardware Security', 'Serial Communication', 'Fault Injection'],
  },
  {
    label: 'Software Development',
    color: 'blue',
    tags: ['Python', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Next.js', 'FastAPI', 'HTML', 'CSS', 'REST APIs'],
  },
  {
    label: 'Cloud & Tools',
    color: 'green',
    tags: ['AWS', 'Git', 'GitHub', 'Docker', 'Supabase', 'PostgreSQL', 'Firebase', 'Vercel', 'Netlify', 'n8n', 'FlutterFlow'],
  },
]

const LEADERSHIP = [
  {
    title: 'AWS Student Builder Group Leader',
    org: 'Amazon Web Services',
    campus: 'SIGCE',
    status: 'Active',
    icon: '☁',
    desc: 'Leading the AWS student developer community at SIGCE. Organizing workshops, cloud labs, and planning AWS Student Community Day and industry collaborations.',
  },
  {
    title: 'Google Gemini Student Ambassador',
    org: 'Google',
    campus: 'SIGCE',
    status: 'Active',
    icon: '🌐',
    desc: 'Official campus ambassador representing Google developer initiatives. Running Gemini API events, workshops, student engagement, and technology awareness programs.',
  },
  {
    title: 'FlutterFlow Student Ambassador',
    org: 'FlutterFlow',
    campus: 'SIGCE',
    status: 'Active',
    icon: '📱',
    desc: 'Official campus representative. Organized FlutterFlow community event at SIGCE (159 participants). Workshops on no-code/low-code mobile app development.',
    highlight: '159 participants',
  },
  {
    title: 'Technical Head',
    org: 'College Technical Council',
    campus: 'SIGCE',
    status: 'Active',
    icon: '⚙',
    desc: 'Leading technical initiatives and competitive event planning for the college technical council.',
  },
  {
    title: 'GDG MAD Mumbai',
    org: 'Google Developer Groups',
    campus: 'Mumbai',
    status: 'Member',
    icon: '👥',
    desc: 'Active community member in GDG MAD Mumbai developer community.',
  },
  {
    title: 'GDG Goa',
    org: 'Google Developer Groups',
    campus: 'Goa',
    status: 'Volunteer',
    icon: '🤝',
    desc: 'Volunteer at GDG Goa community events.',
  },
]

const HACKATHONS_PARTICIPATED = [
  { name: 'DeerHack 2026', location: 'Nepal', result: '2ND POSITION', note: 'International · 10,000+ applications · 18 teams / 10 countries', isWin: true },
  { name: 'SUSTAINX 2026', location: 'S.I.E.S GST, Nerul', result: '1ST RUNNER-UP', note: 'Poster Presentation — REFORMX', isWin: true },
  { name: 'Unplugged 3.0', location: 'DJ Sanghvi', result: 'ROUND 2 QUALIFIED', note: 'Hardware Hackathon — SYGNIX · Team Lead', isWin: true },
  { name: 'Mumbai Hacks 2025', location: 'NESCO, Mumbai', result: 'PARTICIPATED', note: 'India\'s largest Agentic AI hackathon (3,500+ innovators)', isWin: false },
  { name: 'GDG Build & Grow AI', location: 'NMIMS MPSTME', result: 'PARTICIPATED', note: 'Agentic AI with Google Gemini × GDG Cloud Mumbai', isWin: false },
  { name: 'CodeLites 2.0', location: 'PDEA COE, Pune', result: 'PARTICIPATED', note: '24-hour national-level offline hackathon', isWin: false },
  { name: 'AIKTC Hackatoon', location: 'Kalsekar Campus', result: 'PARTICIPATED', note: 'National hackathon — AI & Innovation', isWin: false },
  { name: 'Anjuman Islamia HW', location: 'Mumbai', result: 'PARTICIPATED', note: 'Offline hardware hackathon', isWin: false },
  { name: '12+ More Hackathons', location: 'Various', result: 'COMPETED', note: '20+ total competitions over the past year', isWin: false },
]

const HACKATHONS_ORGANIZED = [
  { name: 'Techverse Hackathon', role: 'Organizer', note: 'Event design, participant coordination, judging, technical logistics, community outreach.' },
  { name: 'SparkCodes Hackathon', role: 'Organizer', note: '8-hour offline hackathon · 100+ participants · Event planning, registration, mentorship, execution.', highlight: '100+ participants' },
  { name: 'SIH Internal Hackathon', role: 'Organizer', note: 'Smart India Hackathon internal selection round at SIGCE. Problem statement distribution, judging panels, team management.' },
]

const CTF_COMPETITIONS = [
  { name: 'PAN-IIT CTF 2025', org: 'Redfox Cybersecurity', note: 'Web exploitation, cryptography, reverse engineering, forensics, binary exploitation.' },
  { name: 'H7CTF 2026', org: 'Various', note: 'Multi-category CTF challenges — web, crypto, pwn, forensics.' },
  { name: 'Hack!tUp', org: 'Various', note: 'Security research and practical vulnerability analysis.' },
  { name: 'Override.exe CTF 2026', org: 'Various', note: 'Competitive security challenge solving.' },
]

const CERTS = [
  { name: 'Open Source Connect', issuer: 'OSCG CO LTD', date: 'Feb 2026' },
  { name: 'Echelon 2k26 — ISEA Stay Safe Online', issuer: 'NIT Surat', date: 'Jan 2026' },
  { name: 'Cyber Security Job Simulation', issuer: 'Deloitte Australia (Forage)', date: 'Dec 2025' },
  { name: 'Quantitative Research Job Simulation', issuer: 'J.P. Morgan (Forage)', date: 'Dec 2025' },
  { name: 'Introduction to IoT & Digital Transformation', issuer: 'Cisco Networking Academy', date: 'Sep 2025' },
]

// ─── Component ────────────────────────────────────────────────────────

export default function GuiModal({ open, onClose }) {
  const [activeSection, setActiveSection] = useState('hero')

  if (!open) return null

  const NAV_ITEMS = [
    { id: 'hero', label: '⬡ IDENTITY' },
    { id: 'about', label: '// ABOUT' },
    { id: 'leadership', label: '◈ LEADERSHIP' },
    { id: 'skills', label: '⌥ SKILLS' },
    { id: 'projects', label: '▸ PROJECTS' },
    { id: 'hackathons', label: '⚡ HACKATHONS' },
    { id: 'organized', label: '🛠 ORGANIZED' },
    { id: 'ctf', label: '🔒 CTF' },
    { id: 'certs', label: '✓ CERTS' },
    { id: 'contact', label: '→ CONTACT' },
  ]

  const scrollTo = (id) => {
    setActiveSection(id)
    const el = document.getElementById(`gui-section-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>

        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>⬡ PORTFOLIO_VISUAL_MODE — SARANG CHAUDHARI</div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close portfolio">[ ✕ CLOSE ]</button>
        </div>

        {/* Navigation */}
        <nav className={styles.navBar} aria-label="Portfolio sections">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`${styles.navBtn} ${activeSection === item.id ? styles.navBtnActive : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* ── HERO ──────────────────────────────────────────────────── */}
        <section id="gui-section-hero" className={styles.section}>
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <div className={styles.avatar}>SC</div>
              <div className={styles.name}>Sarang Chaudhari</div>
              <div className={styles.role}>B.Tech — IoT, Blockchain & Cybersecurity</div>
              <div className={styles.college}>Smt Indira Gandhi College Of Engineering, SIGCE · Navi Mumbai</div>
              <div className={styles.badgeRow}>
                <span className={styles.badge}>AWS SBG Leader</span>
                <span className={styles.badge}>Google Ambassador</span>
                <span className={styles.badge}>FlutterFlow Ambassador</span>
              </div>
              <div className={styles.statusRow}>
                <span className={styles.statusDot}></span>
                <span className={styles.statusText}>Open to Opportunities</span>
              </div>
            </div>
            <div className={styles.statsGrid}>
              {STATS.map(s => (
                <div key={s.label} className={styles.statCard}>
                  <div className={styles.statValue}>{s.value}</div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ─────────────────────────────────────────────────── */}
        <section id="gui-section-about" className={styles.section}>
          <div className={styles.sectionTitle}>// ABOUT</div>
          <div className={styles.aboutCard}>
            <p className={styles.bio}>
              I work across the full stack of modern computing — from silicon-level hardware security research
              to on-chain Solana program analysis, from embedded Rust firmware on Xous OS to full-stack web applications.
              My work is shaped by curiosity, not checklists.
            </p>
            <p className={styles.bio}>
              I participate in CTFs and hackathons to sharpen real-world problem-solving. I lead the AWS Student Builder Group
              at SIGCE, represent Google and FlutterFlow as an official student ambassador, and organize hackathons and
              technical events that bring developers together.
            </p>
            <div className={styles.interestGrid}>
              {[
                'Cybersecurity & Ethical Hacking', 'Bug Bounty Hunting', 'Capture The Flag (CTF)',
                'Blockchain & Web3 Security', 'Solana Ecosystem Security', 'Hardware Security Research',
                'Silicon-Level Research', 'Embedded Systems & Rust', 'IoT & Sensor Systems',
                'AI & Agentic Applications', 'Open-Source Development', 'Developer Community Building',
              ].map(i => (
                <span key={i} className={styles.interestTag}>{i}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── LEADERSHIP ────────────────────────────────────────────── */}
        <section id="gui-section-leadership" className={styles.section}>
          <div className={styles.sectionTitle}>◈ LEADERSHIP & AMBASSADORSHIPS</div>
          <div className={styles.leaderGrid}>
            {LEADERSHIP.map(l => (
              <div key={l.title} className={styles.leaderCard}>
                <div className={styles.leaderIcon}>{l.icon}</div>
                <div className={styles.leaderContent}>
                  <div className={styles.leaderTitle}>{l.title}</div>
                  <div className={styles.leaderOrg}>{l.org} · {l.campus}</div>
                  <span className={styles.leaderStatus}>{l.status}</span>
                  <div className={styles.leaderDesc}>{l.desc}</div>
                  {l.highlight && <div className={styles.leaderHighlight}>⚡ {l.highlight}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SKILLS ────────────────────────────────────────────────── */}
        <section id="gui-section-skills" className={styles.section}>
          <div className={styles.sectionTitle}>⌥ TECHNICAL SKILLS</div>
          <div className={styles.skillCategories}>
            {SKILLS_BY_CATEGORY.map(cat => (
              <div key={cat.label} className={styles.skillCategory}>
                <div className={`${styles.skillCategoryLabel} ${styles[`skillColor_${cat.color}`]}`}>{cat.label}</div>
                <div className={styles.skillTagRow}>
                  {cat.tags.map(t => (
                    <span key={t} className={`${styles.skillTag} ${styles[`skillTag_${cat.color}`]}`}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ──────────────────────────────────────────────── */}
        <section id="gui-section-projects" className={styles.section}>
          <div className={styles.sectionTitle}>▸ FEATURED PROJECTS</div>
          <div className={styles.projectGrid}>
            {PROJECTS.map(p => (
              <div key={p.id} className={styles.projectCard}>
                <div className={styles.projectHeader}>
                  <div>
                    <div className={styles.projectName}>{p.name}</div>
                    <div className={styles.projectCategory}>{p.category}</div>
                  </div>
                  <span className={styles.projectBadge}>{p.badge}</span>
                </div>
                <div className={styles.projectStack}>{p.stack}</div>
                <div className={styles.projectDesc}>{p.desc}</div>
                <div className={styles.projectFooter}>
                  {p.award && <div className={styles.award}>🏆 {p.award}</div>}
                  {p.github && (
                    <a className={styles.repoLink} href={p.github} target="_blank" rel="noreferrer">
                      ⌥ GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── HACKATHONS ────────────────────────────────────────────── */}
        <section id="gui-section-hackathons" className={styles.section}>
          <div className={styles.sectionTitle}>⚡ HACKATHON PARTICIPATION (20+)</div>
          <div className={styles.hackGrid}>
            {HACKATHONS_PARTICIPATED.map(h => (
              <div key={h.name} className={`${styles.hackCard} ${h.isWin ? styles.hackCardWin : ''}`}>
                <div className={styles.hackName}>{h.name}</div>
                <div className={`${styles.hackResult} ${h.isWin ? styles.hackResultWin : ''}`}>{h.result}</div>
                <div className={styles.hackLocation}>{h.location}</div>
                <div className={styles.hackNote}>{h.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── ORGANIZED ─────────────────────────────────────────────── */}
        <section id="gui-section-organized" className={styles.section}>
          <div className={styles.sectionTitle}>🛠 HACKATHONS ORGANIZED (3)</div>
          <div className={styles.organizedGrid}>
            {HACKATHONS_ORGANIZED.map(h => (
              <div key={h.name} className={styles.organizedCard}>
                <div className={styles.organizedName}>{h.name}</div>
                <span className={styles.organizerBadge}>ORGANIZER</span>
                <div className={styles.organizedDesc}>{h.note}</div>
                {h.highlight && <div className={styles.organizedHighlight}>⚡ {h.highlight}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* ── CTF ───────────────────────────────────────────────────── */}
        <section id="gui-section-ctf" className={styles.section}>
          <div className={styles.sectionTitle}>🔒 CTF EXPERIENCE (4 COMPETITIONS)</div>
          <div className={styles.ctfGrid}>
            {CTF_COMPETITIONS.map(c => (
              <div key={c.name} className={styles.ctfCard}>
                <div className={styles.ctfName}>{c.name}</div>
                <div className={styles.ctfOrg}>{c.org}</div>
                <div className={styles.ctfNote}>{c.note}</div>
              </div>
            ))}
          </div>
          <div className={styles.ctfSkills}>
            <div className={styles.ctfSkillsTitle}>Skills Applied:</div>
            <div className={styles.skillTagRow}>
              {['Web Exploitation', 'Cryptography', 'Reverse Engineering', 'Binary Analysis', 'Network Forensics', 'Vulnerability Analysis'].map(s => (
                <span key={s} className={`${styles.skillTag} ${styles.skillTag_red}`}>{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS ────────────────────────────────────────── */}
        <section id="gui-section-certs" className={styles.section}>
          <div className={styles.sectionTitle}>✓ CERTIFICATIONS</div>
          <div className={styles.certGrid}>
            {CERTS.map(c => (
              <div key={c.name} className={styles.certCard}>
                <div className={styles.certName}>{c.name}</div>
                <div className={styles.certDate}>{c.date}</div>
                <div className={styles.certIssuer}>{c.issuer}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ───────────────────────────────────────────────── */}
        <section id="gui-section-contact" className={styles.section}>
          <div className={styles.sectionTitle}>→ CONTACT</div>
          <div className={styles.contactGrid}>
            <a className={styles.contactLink} href="https://github.com/sarangchaudhari635-oss" target="_blank" rel="noreferrer">
              <span className={styles.contactIcon}>⌥</span>
              <div>
                <div className={styles.contactLinkLabel}>GitHub</div>
                <div className={styles.contactLinkVal}>github.com/sarangchaudhari635-oss</div>
              </div>
            </a>
            <a className={styles.contactLink} href="https://linkedin.com/in/sarang-chaudhari-b10942381" target="_blank" rel="noreferrer">
              <span className={styles.contactIcon}>⬡</span>
              <div>
                <div className={styles.contactLinkLabel}>LinkedIn</div>
                <div className={styles.contactLinkVal}>linkedin.com/in/sarang-chaudhari-b10942381</div>
              </div>
            </a>
            <a className={styles.contactLink} href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">
              <span className={styles.contactIcon}>↓</span>
              <div>
                <div className={styles.contactLinkLabel}>Resume</div>
                <div className={styles.contactLinkVal}>Download PDF</div>
              </div>
            </a>
          </div>
          <div className={styles.contactMeta}>
            <span>📍 Navi Mumbai, Maharashtra, India</span>
            <span>· Open to internships, research roles & collaborations</span>
          </div>
        </section>

      </div>
    </div>
  )
}
