import { useState, useEffect, useRef } from 'react'
import profileImg from '../assets/profile.jpg'
import lamboImg from '../assets/lambo.png'
import './Portfolio.css'

function AnimatedNumber({ to, prefix = '', suffix = '', duration = 1300 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setVal(to); return }

    let raf
    let started = false
    const run = () => {
      const start = performance.now()
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(Math.round(eased * to))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) { started = true; run() }
      })
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => { obs.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])

  return <span ref={ref}>{prefix}{val}{suffix}</span>
}

const TECH_STACK = [
  { name: 'HTML', icon: 'logos:html-5' },
  { name: 'CSS', icon: 'logos:css-3' },
  { name: 'JavaScript', icon: 'logos:javascript' },
  { name: 'Bootstrap', icon: 'logos:bootstrap' },
  { name: 'PHP', icon: 'logos:php' },
  { name: 'MySQL', icon: 'logos:mysql' },
  { name: 'XAMPP', badge: { color: '#FB7A24', letter: 'X' } },
  { name: 'Python', icon: 'logos:python' },
  { name: 'Figma', icon: 'logos:figma' },
  { name: 'Flutter', icon: 'logos:flutter' },
  { name: 'Kodular', badge: { color: '#3F9DDC', letter: 'K' } },
  { name: 'Power Apps', badge: { color: '#742774', letter: 'P', sub: 'Apps' } },
  { name: 'Power Automate', badge: { color: '#0066FF', letter: 'A', sub: 'Auto' } },
  { name: 'Power BI', icon: 'logos:microsoft-power-bi' },
  { name: 'SharePoint', badge: { color: '#038387', letter: 'S', sub: 'Point' } },
  { name: 'Dialogflow', icon: 'logos:dialogflow' },
  { name: 'Git', icon: 'logos:git-icon' },
  { name: 'GitHub', icon: 'logos:github-icon' },
  { name: 'Node.js', icon: 'logos:nodejs-icon' },
  { name: 'Express', badge: { color: '#000000', letter: 'E' } },
  { name: 'MongoDB', icon: 'logos:mongodb-icon' },
  { name: 'Discord.js', badge: { color: '#5865F2', letter: 'D' } },
]

const PROJECTS = [
  {
    title: 'Lamborghini Booking Website',
    description: 'ออกแบบ UX/UI เว็บไซต์สำหรับการจองและสั่งซื้อรถ Lamborghini ครอบคลุมตั้งแต่หน้าแสดงรุ่นรถ การเลือกออปชัน ไปจนถึงขั้นตอนการจอง ออกแบบทั้งหมดด้วย Figma',
    tags: ['Figma', 'UX/UI', 'Prototype'],
    image: lamboImg,
    gradient: 'linear-gradient(135deg, #0a1a2f 0%, #1e3a5f 50%, #0a1a2f 100%)',
    figma: true,
  },
]

const SOFT_SKILLS = [
  { icon: '🤝', title: 'Teamwork', desc: 'สามารถทำงานร่วมกับผู้อื่นและทำงานอิสระได้อย่างมีประสิทธิภาพ' },
  { icon: '💪', title: 'Responsibility', desc: 'มีความรับผิดชอบสูง ปฏิบัติงานตามที่ได้รับมอบหมายอย่างเต็มที่' },
  { icon: '✨', title: 'Creativity', desc: 'มีความคิดสร้างสรรค์ ใส่ใจรายละเอียดในทุกขั้นตอนของการทำงาน' },
  { icon: '🚀', title: 'Fast Learner', desc: 'เรียนรู้สิ่งใหม่ได้อย่างรวดเร็ว แม่นยำ และปรับตัวได้ดี' },
  { icon: '💬', title: 'Communication', desc: 'สื่อสารได้อย่างชัดเจน มีมนุษยสัมพันธ์ที่ดีกับเพื่อนร่วมงาน' },
  { icon: '⏱️', title: 'Time Management', desc: 'บริหารจัดการเวลาและวางแผนงานได้อย่างเป็นระบบ' },
]

const PROJECT_ROLES = [
  {
    title: 'NNNOF Card Trading Marketplace',
    meta: [
      { label: 'ตำแหน่ง', value: 'Frontend Developer' },
      { label: 'รูปแบบงาน', value: 'Web Application / E-commerce' },
      { label: 'ขอบเขตงาน', value: 'UX/UI + Frontend' },
    ],
    points: [
      'พัฒนาเว็บแอปด้วย React และ Tailwind CSS เป็นหลัก',
      'ออกแบบโครงสร้างคอมโพเนนต์ให้นำกลับมาใช้ซ้ำและขยายระบบต่อได้ง่าย',
      'เชื่อมหลายระบบ (Auth, KYC, Wallet, Auction) ให้ทำงานร่วมกันได้ลื่นไหล',
      'รองรับหลายภาษา (i18n) และปรับ UI ให้ใช้งานง่ายและโหลดไวขึ้น',
    ],
  },
  {
    title: 'Restaurant Reservation System',
    meta: [
      { label: 'ตำแหน่ง', value: 'Full-Stack Developer' },
      { label: 'รูปแบบงาน', value: 'Mobile App + REST API' },
      { label: 'ขอบเขตงาน', value: 'Frontend + Backend' },
    ],
    points: [
      'พัฒนา Mobile App ด้วย Flutter (Dart) สำหรับฝั่งลูกค้า',
      'ออกแบบ REST API ด้วย PHP เชื่อมต่อฐานข้อมูล MySQL บน XAMPP',
      'จัดการระบบ Authentication และการจองโต๊ะแบบเลือกช่วงเวลา',
      'สร้าง Admin Panel สำหรับจัดการโต๊ะ การจอง และข้อมูลลูกค้า',
    ],
  },
  {
    title: 'ALTH - Thailand Public Community',
    meta: [
      { label: 'ตำแหน่ง', value: 'Full-Stack Developer' },
      { label: 'รูปแบบงาน', value: 'Apex Legends Community Hub' },
      { label: 'ขอบเขตงาน', value: 'Frontend + Backend + Bot Integration' },
    ],
    points: [
      'พัฒนาแพลตฟอร์ม Full-Stack สำหรับคอมมูนิตี้ Apex Legends ด้วย MERN Stack (MongoDB, Express, React, Node.js)',
      'ออกแบบ REST API รองรับระบบ News Transmission ดึงข้อมูลข่าวสารแบบ Real-time',
      'พัฒนา Discord Bot ด้วย discord.js เพื่อเชื่อมต่อข้อมูลคอมมูนิตี้และระบบอัตโนมัติ',
      'ออกแบบ UI สไตล์ "Apex Aesthetic" พร้อมแอนิเมชันที่ลื่นไหลโดยใช้ Framer Motion',
    ],
  },
]

const LANGUAGES = [
  { name: 'ภาษาไทย', level: 5, note: 'Native' },
  { name: 'English ', level: 3, note: '(Communicative) Level B2 (CEFR)' },
]

const FIGMA_URL = 'https://www.figma.com/design/L22DIwZ6agv5gyJTRheTMV/e-commerce-66713927?node-id=0-1&t=WsanBucb31snN32I-1'
const FIGMA_EMBED = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGMA_URL)}`
const NNNOF_URL = `${import.meta.env.BASE_URL || '/'}nnnof/`
const RESTAURANT_URL = `${import.meta.env.BASE_URL || '/'}restaurant/`
const ALTH_URL = 'https://alth-publiccommunity.xyz/'
const ALTH_LOCAL_URL = `${import.meta.env.BASE_URL || '/'}alth/index.html`

function Portfolio() {
  const [activeSection, setActiveSection] = useState('about')
  const [copiedField, setCopiedField] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    // Scroll-spy: highlight nav based on the section in view
    const ids = ['about', 'skills', 'projects', 'soft-skills', 'contact']
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => spy.observe(s))

    // Reveal-on-scroll for key blocks
    const revealSelector =
      '.section-head, .objective-card, .featured-project, ' +
      '.languages, .certificates, .project-card, .soft-card, .contact-card'
    const revealEls = document.querySelectorAll(revealSelector)
    revealEls.forEach((el) => el.classList.add('reveal'))
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            reveal.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    revealEls.forEach((el) => reveal.observe(el))

    return () => {
      spy.disconnect()
      reveal.disconnect()
    }
  }, [])

  const handleCopy = (text, field) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const scrollTo = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const renderRole = (title) => {
    const r = PROJECT_ROLES.find((x) => x.title === title)
    if (!r) return null
    return (
      <div className="role-detail">
        <span className="role-detail-label">บทบาทของผมในโปรเจกต์นี้</span>
        <div className="featured-meta">
          {r.meta.map((m) => (
            <div className="meta-box" key={m.label}>
              <small>{m.label}</small>
              <strong>{m.value}</strong>
            </div>
          ))}
        </div>
        <ul className="featured-bullets">
          {r.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    )
  }

  const openPreview = (type) => {
    setPreview(type)
    document.body.style.overflow = 'hidden'
  }
  const closePreview = () => {
    setPreview(null)
    document.body.style.overflow = ''
  }

  return (
    <div className="portfolio">
      <header className="nav">
        <div className="nav-inner">
          <div className="nav-brand" onClick={() => scrollTo('about')}>
            <div className="nav-mark">T</div>
            <span>Tanakorn Phoarmat</span>
          </div>
          <nav className="nav-links">
            {['about', 'skills', 'projects', 'soft-skills', 'contact'].map((id) => (
              <button
                key={id}
                className={activeSection === id ? 'active' : ''}
                onClick={() => scrollTo(id)}
              >
                {{
                  about: 'About',
                  skills: 'Skills',
                  projects: 'Projects',
                  'soft-skills': 'Strengths',
                  contact: 'Contact',
                }[id]}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <a
              href={`${import.meta.env.BASE_URL || '/'}RESUME.pdf`}
              download="Tanakorn-Phoarmat-Resume.pdf"
              className="cv-btn"
            >
              <span>📄</span> ดาวน์โหลด CV
            </a>
          </div>
        </div>
      </header>

      <section id="about" className="hero">
        <div className="hero-bg-orb hb-1" />
        <div className="hero-bg-orb hb-2" />

        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-tag">
              <span className="dot" /> ฝึกงานสาย IT · กันยายน – ธันวาคม 2026
            </span>
            <h1>
              <span className="grad hello-big">สวัสดีครับ</span><br />
              <span className="name-line">ผมชื่อ นาย ธนากร โพธิ์อามาตย์</span><br />
              IT Student &<br />
              Web Developer
            </h1>
            <p className="hero-desc">
              นักศึกษาชั้นปีที่ 3 สาขาเทคโนโลยีสารสนเทศและการสื่อสาร
              มหาวิทยาลัยศรีปทุม วิทยาเขตชลบุรี มีความสนใจด้านการพัฒนาเว็บไซต์
              การออกแบบ UX/UI และระบบจัดการข้อมูล
              ปัจจุบันกำลังมองหาโอกาสในการฝึกงานเพื่อนำความรู้ที่ได้ศึกษามา
              ประยุกต์ใช้กับงานจริงและพัฒนาทักษะจากประสบการณ์การทำงาน
            </p>

            <div className="hero-cta">
              <button className="btn-primary" onClick={() => scrollTo('projects')}>
                ดูผลงาน <span>→</span>
              </button>
              <button className="btn-ghost" onClick={() => scrollTo('contact')}>
                ช่องทางติดต่อ
              </button>
            </div>

            <div className="quick-stats">
              <div>
                <strong><AnimatedNumber to={13} suffix="+" /></strong><span>เทคโนโลยี</span>
              </div>
              <div>
                <strong><AnimatedNumber to={4} /></strong><span>โปรเจกต์</span>
              </div>
              <div>
                <strong><AnimatedNumber to={3} prefix="ปี " /></strong><span>กำลังศึกษา</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-frame">
              <div className="avatar">
                <img src={profileImg} alt="ธนากร โพธิ์อามาตย์" />
              </div>
              <div className="floating-card fc-1">
                <span>💻</span>
                <small>Web Developer</small>
              </div>
              <div className="floating-card fc-2">
                <span>🎨</span>
                <small>UX/UI Designer</small>
              </div>
              <div className="floating-card fc-3">
                <span>🎓</span>
                <small>SPU Chonburi</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section objective-section">
        <div className="objective-card">
          <div className="objective-mark">"</div>
          <span className="section-label">CAREER OBJECTIVE</span>
          <h2>เป้าหมายในการฝึกงาน</h2>
          <p>
            มีความมุ่งมั่นในการฝึกงานสายเทคโนโลยีสารสนเทศ เพื่อพัฒนาทักษะจาก
            ประสบการณ์การทำงานจริง เรียนรู้การทำงานเป็นทีมในสภาพแวดล้อม
            แบบมืออาชีพ และนำความรู้ด้านการเขียนโปรแกรม การพัฒนาแอปพลิเคชัน
            ตลอดจนระบบสารสนเทศ มาประยุกต์ใช้เพื่อสนับสนุนการเติบโตขององค์กร
            เป็นผู้ที่มีแรงจูงใจในการเรียนรู้ ซื่อสัตย์ ปรับตัวได้ดี และมีความรับผิดชอบ
            ต่องานที่ได้รับมอบหมายอย่างเต็มที่
          </p>

          <div className="education-mini">
            <div className="edu-icon">🎓</div>
            <div>
              <strong>มหาวิทยาลัยศรีปทุม วิทยาเขตชลบุรี</strong>
              <small>สาขาเทคโนโลยีสารสนเทศและการสื่อสาร · 2023 – 2026</small>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="section-head">
          <span className="section-label">TECHNICAL SKILLS</span>
          <h2>ทักษะทางเทคนิค</h2>
          <p>เทคโนโลยีและเครื่องมือที่ใช้ในการพัฒนาผลงาน</p>
        </div>

        <div className="tech-grid">
          {TECH_STACK.map((t) => (
            <div className="tech-item" key={t.name}>
              <div className="tech-icon">
                {t.badge ? (
                  <div className="tech-badge" style={{ background: t.badge.color }}>
                    <span>{t.badge.letter}</span>
                    {t.badge.sub && <small>{t.badge.sub}</small>}
                  </div>
                ) : (
                  <img
                    src={`https://api.iconify.design/${t.icon}.svg`}
                    alt={t.name}
                    loading="lazy"
                    width="48"
                    height="48"
                  />
                )}
              </div>
              <span className="tech-name">{t.name}</span>
            </div>
          ))}
        </div>

        <div className="languages">
          <h3>ทักษะด้านภาษา</h3>
          <div className="lang-row">
            {LANGUAGES.map((l) => (
              <div className="lang-item" key={l.name}>
                <div className="lang-meta">
                  <strong>{l.name}</strong>
                </div>
                <small className="lang-note">{l.note}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="certificates">
          <h3>ใบรับรอง</h3>
          <div className="cert-card">
            <div className="cert-top">
              <div className="cert-logo-wrap">
                <div className="cert-logo">EF<span>SET</span></div>
              </div>
              <div className="cert-title">
                <strong>EF SET English Certificate</strong>
                <small>ใบรับรองภาษาอังกฤษมาตรฐานสากล · ออกใบรับรอง 17 มี.ค. 2026</small>
              </div>
              <div className="cert-overall">
                <strong>58<span>/100</span></strong>
                <span className="cert-level-badge">B2 Upper Intermediate</span>
              </div>
            </div>

            <div className="cert-skills">
              <div className="cert-skill">
                <div className="cert-skill-head">
                  <strong>Reading</strong>
                  <span className="cert-score">68</span>
                </div>
                <span className="cert-tag c1">C1 Advanced</span>
              </div>
              <div className="cert-skill">
                <div className="cert-skill-head">
                  <strong>Writing</strong>
                  <span className="cert-score">97</span>
                </div>
                <span className="cert-tag c2">C2 Proficient</span>
              </div>
              <div className="cert-skill">
                <div className="cert-skill-head">
                  <strong>Listening</strong>
                  <span className="cert-score">27</span>
                </div>
                <span className="cert-tag a1">A1 Beginner</span>
              </div>
              <div className="cert-skill">
                <div className="cert-skill-head">
                  <strong>Speaking</strong>
                  <span className="cert-score">38</span>
                </div>
                <span className="cert-tag a2">A2 Elementary</span>
              </div>
            </div>

            <div className="cert-actions">
              <a
                href={`${import.meta.env.BASE_URL || '/'}EF-SET-Certificate.pdf`}
                download="EF-SET-Certificate-Tanakorn.pdf"
                className="cert-btn primary"
              >
                📄 ดาวน์โหลดใบรับรอง
              </a>
              <a
                href="https://cert.efset.org/T73VN6"
                target="_blank"
                rel="noreferrer"
                className="cert-btn secondary"
              >
                🔗 ตรวจสอบความถูกต้อง
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-head">
          <span className="section-label">PROJECTS & EXPERIENCE</span>
          <h2>ผลงานและประสบการณ์</h2>
          <p>โปรเจกต์ที่พัฒนาขึ้นในระหว่างการศึกษาและฝึกฝนทักษะด้วยตนเอง</p>
        </div>

        <div className="featured-project">
          <div className="featured-glow" />
          <div className="featured-grid">
            <div className="featured-info">
              <span className="featured-badge">⭐ Featured Project</span>
              <h3>NNNOF Card Trading Marketplace</h3>
              <p>
                แพลตฟอร์ม E-commerce สำหรับการซื้อ-ขาย และประมูลการ์ดสะสม
                ออกแบบ UX/UI ด้วย Figma ก่อนพัฒนาส่วน Frontend ด้วย React และ
                Tailwind CSS ครอบคลุมระบบหลักตั้งแต่ Authentication, KYC,
                Product, Auction, Cart, Wallet, Seller Dashboard, Order,
                Review, Support และ Admin Panel
              </p>

              <div className="featured-features">
                <div><span>🛒</span> Product + Auction</div>
                <div><span>💳</span> Wallet + Topup</div>
                <div><span>🆔</span> KYC Verification</div>
                <div><span>🌐</span> Multi-language (i18n)</div>
                <div><span>👤</span> Seller Dashboard</div>
                <div><span>⚙️</span> Admin Panel</div>
              </div>

              <div className="featured-tags">
                {['React 18', 'Vite', 'Tailwind CSS', 'React Router', 'i18n', 'Context API'].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="featured-actions">
                <button className="btn-primary" onClick={() => openPreview('nnnof')}>
                  🚀 ดู Live Demo
                </button>
                <a
                  href={NNNOF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="ext-link"
                  title="เปิดในแท็บใหม่"
                >
                  ↗
                </a>
              </div>
            </div>

            <div className="featured-preview" onClick={() => openPreview('nnnof')}>
              <div className="browser-frame">
                <div className="browser-bar">
                  <span /><span /><span />
                  <div className="browser-url">nnnof-platform.com</div>
                </div>
                <iframe
                  src={NNNOF_URL}
                  title="NNNOF Live Preview"
                  loading="lazy"
                  className="browser-iframe"
                />
                <div className="preview-overlay">
                  <span>🔍 คลิกเพื่อดูเต็มจอ</span>
                </div>
              </div>
            </div>
          </div>
          {renderRole('NNNOF Card Trading Marketplace')}
        </div>

        <div className="featured-project featured-alth">
          <div className="featured-glow" />
          <div className="featured-grid">
            <div className="featured-info">
              <span className="featured-badge featured-badge-blue">⭐ Featured Project</span>
              <h3>ALTH - Thailand Public Community</h3>
              <p>
                แพลตฟอร์มศูนย์รวมคอมมูนิตี้ Apex Legends ที่ใหญ่ที่สุดในประเทศไทย พัฒนาแบบ Full-Stack
                เชื่อมต่อระบบหลังบ้านด้วย Node.js/Express และ MongoDB พร้อม Discord Bot Integration
                สำหรับดึงข้อมูลข่าวสารแบบ Real-time และระบบจัดการคอมมูนิตี้ครบวงจร
              </p>

              <div className="featured-features">
                <div><span>⚙️</span> Node.js Backend</div>
                <div><span>🗄️</span> MongoDB Database</div>
                <div><span>🤖</span> Discord Bot API</div>
                <div><span>💬</span> News Transmission</div>
                <div><span>⚡</span> Framer Motion UI</div>
                <div><span>🌐</span> REST API Integration</div>
              </div>

              <div className="featured-tags">
                {['React', 'Node.js', 'Express', 'MongoDB', 'discord.js'].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="featured-actions">
                <button className="btn-primary" onClick={() => openPreview('alth')}>
                  🚀 ดู Live Demo
                </button>
                <a
                  href={ALTH_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="ext-link"
                  title="เปิดในแท็บใหม่"
                >
                  ↗
                </a>
              </div>
            </div>

            <div className="featured-preview" onClick={() => openPreview('alth')}>
              <div className="browser-frame">
                <div className="browser-bar">
                  <span /><span /><span />
                  <div className="browser-url">alth-publiccommunity.xyz</div>
                </div>
                <iframe
                  src={ALTH_LOCAL_URL}
                  title="ALTH Live Preview"
                  loading="lazy"
                  className="browser-iframe"
                />
                <div className="preview-overlay">
                  <span>🔍 คลิกเพื่อดูเต็มจอ</span>
                </div>
              </div>
            </div>
          </div>
          {renderRole('ALTH - Thailand Public Community')}
        </div>

        <div className="featured-project featured-restaurant">
          <div className="featured-glow" />
          <div className="featured-grid">
            <div className="featured-info">
              <span className="featured-badge featured-badge-orange">⭐ Featured Project</span>
              <h3>Restaurant Reservation System</h3>
              <p>
                ระบบจองโต๊ะร้านอาหารแบบ Full-Stack ประกอบด้วย Mobile App สำหรับ
                ลูกค้าพัฒนาด้วย Flutter และ REST API หลังบ้านด้วย PHP เชื่อมต่อ
                ฐานข้อมูล MySQL บน XAMPP ครอบคลุมตั้งแต่ระบบ Authentication,
                การจองโต๊ะ-เลือกช่วงเวลา, ประวัติการจอง, การจัดการโปรไฟล์ ไปจนถึง
                Admin Panel สำหรับจัดการโต๊ะและการจอง
              </p>

              <div className="featured-features">
                <div><span>🔐</span> Authentication</div>
                <div><span>🪑</span> Table Booking</div>
                <div><span>📅</span> Time Slot Selection</div>
                <div><span>📜</span> Reservation History</div>
                <div><span>👤</span> Profile Management</div>
                <div><span>⚙️</span> Admin Dashboard</div>
              </div>

              <div className="featured-tags">
                {['Flutter', 'Dart', 'PHP', 'MySQL', 'REST API', 'XAMPP'].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="featured-actions">
                <button className="btn-primary" onClick={() => openPreview('restaurant')}>
                  📱 ดู Live Demo
                </button>
                <a
                  href={RESTAURANT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="ext-link"
                  title="เปิดในแท็บใหม่"
                >
                  ↗
                </a>
              </div>
            </div>

            <div className="featured-preview" onClick={() => openPreview('restaurant')}>
              <div className="browser-frame">
                <div className="browser-bar">
                  <span /><span /><span />
                  <div className="browser-url">restaurant-reservation.app</div>
                </div>
                <iframe
                  src={RESTAURANT_URL}
                  title="Restaurant Live Preview"
                  loading="lazy"
                  className="browser-iframe"
                />
                <div className="preview-overlay">
                  <span>🔍 คลิกเพื่อดูเต็มจอ</span>
                </div>
              </div>
            </div>
          </div>
          {renderRole('Restaurant Reservation System')}
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div className="project-card" key={p.title}>
              <div className="project-cover" style={{ background: p.gradient }}>
                {p.image
                  ? <img src={p.image} alt={p.title} className="project-cover-img" />
                  : <span>{p.emoji}</span>}
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                {p.figma && (
                  <button
                    className="project-action-btn"
                    onClick={() => openPreview('figma')}
                  >
                    🎨 ดู Figma Design
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="soft-skills" className="section">
        <div className="section-head">
          <span className="section-label">SOFT SKILLS</span>
          <h2>คุณสมบัติส่วนบุคคล</h2>
          <p>ทักษะและคุณสมบัติที่พร้อมสำหรับการทำงานในสภาพแวดล้อมแบบมืออาชีพ</p>
        </div>

        <div className="soft-grid">
          {SOFT_SKILLS.map((s) => (
            <div className="soft-card" key={s.title}>
              <div className="soft-icon">{s.icon}</div>
              <strong>{s.title}</strong>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-head">
          <span className="section-label">CONTACT</span>
          <h2>ขอโอกาสร่วมงานและเติบโตไปด้วยกัน</h2>
          <p>ผมกำลังมองหาโอกาสในการฝึกงานและสร้างสรรค์โปรเจกต์ในสายเทคโนโลยีสารสนเทศ เพื่อสะสมประสบการณ์จากการทำงานจริง พร้อมรับฟังคำแนะนำและพัฒนาทักษะใหม่ ๆ อยู่เสมอ</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card line-card">
            <div className="contact-icon line">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"
                />
              </svg>
            </div>
            <div className="contact-info">
              <small>LINE ID</small>
              <strong>oakoak9119</strong>
            </div>
            <div className="contact-actions">
              <button
                onClick={() => handleCopy('oakoak9119', 'line')}
                className="copy-btn"
              >
                {copiedField === 'line' ? '✓ คัดลอกแล้ว' : 'คัดลอก ID'}
              </button>
              <a
                href="https://line.me/ti/p/~oakoak9119"
                className="contact-cta"
                target="_blank"
                rel="noreferrer"
              >
                เพิ่มเพื่อน →
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon email">✉️</div>
            <div className="contact-info">
              <small>Email</small>
              <strong>tanakornphoarmat@gmail.com</strong>
            </div>
            <div className="contact-actions">
              <button
                onClick={() => handleCopy('tanakornphoarmat@gmail.com', 'email')}
                className="copy-btn"
              >
                {copiedField === 'email' ? '✓ คัดลอกแล้ว' : 'คัดลอก'}
              </button>
              <a href="mailto:tanakornphoarmat@gmail.com" className="contact-cta">
                ส่งอีเมล →
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon phone">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M3.6 2.5a1.8 1.8 0 0 1 2.5-.1l2.7 2.5a1.8 1.8 0 0 1 .2 2.4L7.5 9.4a.6.6 0 0 0-.05.7c.8 1.4 1.8 2.7 3 3.9 1.2 1.2 2.5 2.2 3.9 3a.6.6 0 0 0 .7-.05l2.1-1.5a1.8 1.8 0 0 1 2.4.2l2.5 2.7a1.8 1.8 0 0 1-.1 2.5l-1.5 1.5c-.9.9-2.2 1.2-3.4.7-2.7-1-5.2-2.6-7.4-4.8C7.5 16 5.9 13.5 4.9 10.8c-.5-1.2-.2-2.5.7-3.4l1.5-1.5z"
                />
                <path
                  fill="currentColor"
                  d="M14.3 3.4l.4-1.9a11 11 0 0 1 9.2 8.9l-1.9.4a9 9 0 0 0-7.7-7.4zM13.5 7.6l.4-1.9a7 7 0 0 1 5.7 5.5l-1.9.4a5 5 0 0 0-4.2-4z"
                />
              </svg>
            </div>
            <div className="contact-info">
              <small>โทรศัพท์</small>
              <strong>061-362-6990</strong>
            </div>
            <div className="contact-actions">
              <button
                onClick={() => handleCopy('0613626990', 'phone')}
                className="copy-btn"
              >
                {copiedField === 'phone' ? '✓ คัดลอกแล้ว' : 'คัดลอก'}
              </button>
              <a href="tel:+66613626990" className="contact-cta">
                โทรหา →
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon github">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </div>
            <div className="contact-info">
              <small>GitHub</small>
              <strong>tanakornphoarmat</strong>
            </div>
            <div className="contact-actions">
              <a
                href="https://github.com/tanakornphoarmat?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="contact-cta"
              >
                ดู Repositories →
              </a>
            </div>
          </div>

          <div className="contact-card address-card">
            <div className="contact-icon address">📍</div>
            <div className="contact-info">
              <small>ที่อยู่</small>
              <strong>ชลบุรี</strong>
              <p className="address-text">
                345/92 ถ.อมตะ-ชลบุรี<br />
                ต.หนองไม้แดง อ.เมืองชลบุรี<br />
                จ.ชลบุรี 20000
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Tanakorn Phoarmat · พอร์ตโฟลิโอสำหรับการสมัครฝึกงานสาย IT</p>
      </footer>

      {preview && (() => {
        const previews = {
          nnnof: {
            title: '🚀 Live Demo — NNNOF Platform',
            sub: 'แสดงผลจากเว็บไซต์ที่ build เรียบร้อยแล้ว · ระบบ backend บางส่วนอาจไม่ทำงานในโหมดพรีวิว',
            src: NNNOF_URL,
            href: NNNOF_URL,
          },
          alth: {
            title: '🌐 Live Demo — ALTH Public Community',
            sub: 'เว็บไซต์ศูนย์รวมคอมมูนิตี้สำหรับเกมเมอร์และนักพัฒนา',
            src: ALTH_LOCAL_URL,
            href: ALTH_URL,
          },
          restaurant: {
            title: '📱 Live Demo — Restaurant Reservation',
            sub: 'Flutter Web Build · ระบบ backend (PHP/MySQL) ต้องรัน XAMPP จึงจะใช้งานข้อมูลจริงได้',
            src: RESTAURANT_URL,
            href: RESTAURANT_URL,
          },
          figma: {
            title: '🏎️ Figma Design — Lamborghini Booking',
            sub: 'ผลงานออกแบบ UX/UI สำหรับเว็บไซต์จองและสั่งซื้อรถ Lamborghini',
            src: FIGMA_EMBED,
            href: FIGMA_URL,
          },
        }
        const p = previews[preview]
        return (
          <div className="preview-modal" onClick={closePreview}>
            <div className="preview-shell" onClick={(e) => e.stopPropagation()}>
              <div className="preview-head">
                <div>
                  <strong>{p.title}</strong>
                  <small>{p.sub}</small>
                </div>
                <div className="preview-head-actions">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="open-tab-btn"
                  >
                    เปิดในแท็บใหม่ ↗
                  </a>
                  <button className="close-btn" onClick={closePreview} aria-label="ปิด">
                    ✕
                  </button>
                </div>
              </div>
              <iframe
                src={p.src}
                title={p.title}
                className="preview-iframe"
                allowFullScreen
              />
            </div>
          </div>
        )
      })()}
    </div>
  )
}

export default Portfolio
