'use client';
import { useEffect, useRef, useState } from 'react';
import { profile, skills, experience, projects, stats, techMarquee, education } from '@/data/portfolio';

/* ── Utility ── */
function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, [threshold]);
  return scrolled;
}

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay = deleting ? speed / 2 : charIdx === current.length ? pause : speed;
    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) { setDisplay(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
        else setDeleting(true);
      } else {
        if (charIdx > 0) { setDisplay(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
        else { setDeleting(false); setWordIdx(i => (i + 1) % words.length); }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ── Nav ── */
function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

  return (
    <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100,
      padding: scrolled ? '14px 0' : '22px 0',
      background: scrolled ? 'rgba(5,5,8,0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      transition: 'all 0.3s' }}>
      <div className="container" style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        {/* Logo */}
        <a href="#hero" style={{ display:'flex', alignItems:'center', gap:'10px', textDecoration:'none' }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#6c47ff,#00d4ff)',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, fontWeight:800, color:'white' }}>
            U
          </div>
          <span style={{ fontWeight:700, fontSize:16, color:'white', letterSpacing:'-0.02em' }}>dhecode</span>
          <span style={{ fontSize:11, padding:'2px 8px', background:'rgba(108,71,255,0.15)', border:'1px solid rgba(108,71,255,0.3)',
            borderRadius:999, color:'#6c47ff', fontFamily:'monospace', fontWeight:600 }}>
            v2026
          </span>
        </a>

        {/* Desktop Links */}
        <div style={{ display:'flex', gap:32, alignItems:'center' }} className="nav-links-desktop">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{ color:'rgba(255,255,255,0.65)', textDecoration:'none', fontSize:14, fontWeight:500,
                transition:'color 0.2s', letterSpacing:'0.01em' }}
              onMouseEnter={e => (e.currentTarget.style.color='white')}
              onMouseLeave={e => (e.currentTarget.style.color='rgba(255,255,255,0.65)')}>
              {l}
            </a>
          ))}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-primary"
            style={{ padding:'9px 20px', fontSize:13 }}>
            GitHub ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(o => !o)} style={{ display:'none', background:'none', border:'none',
          color:'white', fontSize:22, cursor:'pointer' }} className="nav-hamburger">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background:'rgba(5,5,8,0.97)', borderTop:'1px solid rgba(255,255,255,0.06)',
          padding:'20px 24px', display:'flex', flexDirection:'column', gap:20 }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ color:'rgba(255,255,255,0.8)', textDecoration:'none', fontSize:16, fontWeight:500 }}>
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  const typed = useTypewriter(profile.taglines);

  return (
    <section id="hero" className="section grid-bg" style={{ minHeight:'100vh', display:'flex', alignItems:'center',
      paddingTop:120, paddingBottom:60 }}>
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>

          {/* Left content */}
          <div>
            {/* Status badge */}
            <div className="animate-fade-up delay-100" style={{ display:'inline-flex', alignItems:'center', gap:10,
              padding:'8px 16px', background:'rgba(34,197,94,0.08)', border:'1px solid rgba(34,197,94,0.2)',
              borderRadius:999, marginBottom:32 }}>
              <span className="status-dot"></span>
              <span style={{ fontSize:12, color:'#86efac', fontFamily:'monospace', fontWeight:500 }}>
                {profile.status} · {profile.location}
              </span>
            </div>

            {/* Name */}
            <h1 className="animate-fade-up delay-200" style={{ fontSize:'clamp(48px, 6vw, 80px)', fontWeight:900,
              lineHeight:1.0, letterSpacing:'-0.04em', marginBottom:16, color:'white' }}>
              {profile.name}<span className="grad-text">.</span>
            </h1>

            {/* Typewriter */}
            <div className="animate-fade-up delay-300" style={{ fontSize:'clamp(18px, 2.5vw, 28px)', fontWeight:600,
              color:'rgba(255,255,255,0.5)', marginBottom:28, minHeight:'2em', fontFamily:'monospace' }}>
              <span style={{ color:'#6c47ff' }}>_</span>{typed}
              <span className="cursor-blink" style={{ color:'#6c47ff', marginLeft:2 }}>|</span>
            </div>

            {/* Bio */}
            <p className="animate-fade-up delay-300" style={{ fontSize:16, lineHeight:1.8, color:'rgba(255,255,255,0.55)',
              marginBottom:40, maxWidth:480 }}>
              {profile.bio}
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-400" style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
              <a href="#projects" className="btn-primary" style={{ fontSize:15 }}>
                View Projects <span>→</span>
              </a>
              <a href={profile.github} target="_blank" rel="noopener" className="btn-ghost" style={{ fontSize:15 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener" className="btn-ghost" style={{ fontSize:15 }}>
                LinkedIn ↗
              </a>
            </div>

            {/* Stats row */}
            <div className="animate-fade-up delay-500" style={{ display:'flex', gap:32, marginTop:48, paddingTop:40,
              borderTop:'1px solid rgba(255,255,255,0.06)' }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{ fontSize:28, fontWeight:800, color:'white', letterSpacing:'-0.03em' }}>{s.value}</div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'monospace', marginTop:2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: avatar */}
          <div className="animate-fade-in delay-300" style={{ display:'flex', justifyContent:'center', position:'relative' }}>
            {/* Spinning ring */}
            <div style={{ position:'absolute', width:380, height:380, borderRadius:'50%',
              border:'1px solid rgba(108,71,255,0.2)', top:'50%', left:'50%',
              transform:'translate(-50%,-50%)' }} className="animate-spin-slow">
              {[0,60,120,180,240,300].map(deg => (
                <div key={deg} style={{ position:'absolute', width:8, height:8, borderRadius:'50%',
                  background: deg % 120 === 0 ? '#6c47ff' : 'rgba(108,71,255,0.3)',
                  top:'50%', left:'50%',
                  transform:`translate(-50%,-50%) rotate(${deg}deg) translateY(-189px)` }} />
              ))}
            </div>
            <div style={{ position:'absolute', width:320, height:320, borderRadius:'50%',
              border:'1px dashed rgba(0,212,255,0.15)', top:'50%', left:'50%',
              transform:'translate(-50%,-50%)' }}></div>

            {/* Avatar */}
            <div style={{ width:260, height:260, borderRadius:'50%', position:'relative', zIndex:2 }}>
              <div style={{ position:'absolute', inset:-4, borderRadius:'50%',
                background:'linear-gradient(135deg, #6c47ff, #00d4ff, #ff6b6b)',
                animation:'spin-slow 8s linear infinite' }}></div>
              <div style={{ position:'absolute', inset:0, borderRadius:'50%',
                background:'var(--bg)', margin:3, overflow:'hidden', zIndex:1 }}>
                <img src={profile.avatar} alt={profile.fullName}
                  style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%' }} />
              </div>
            </div>

            {/* Floating chips */}
            <div style={{ position:'absolute', top:'10%', right:'-5%', padding:'10px 16px',
              background:'rgba(13,13,20,0.9)', border:'1px solid rgba(108,71,255,0.3)',
              borderRadius:12, backdropFilter:'blur(20px)', fontSize:12, fontFamily:'monospace',
              color:'rgba(255,255,255,0.8)', zIndex:3, whiteSpace:'nowrap' }}>
              <span style={{ color:'#6c47ff' }}>const</span> role = <span style={{ color:'#00d4ff' }}>"AI Engineer"</span>
            </div>
            <div style={{ position:'absolute', bottom:'15%', left:'-8%', padding:'10px 16px',
              background:'rgba(13,13,20,0.9)', border:'1px solid rgba(0,212,255,0.3)',
              borderRadius:12, backdropFilter:'blur(20px)', fontSize:12, fontFamily:'monospace',
              color:'rgba(255,255,255,0.8)', zIndex:3, whiteSpace:'nowrap' }}>
              <span style={{ color:'#22c55e' }}>✓</span> Founder <span style={{ color:'#ff6b6b' }}>&</span> Builder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Marquee ── */
function TechMarquee() {
  return (
    <div style={{ padding:'32px 0', borderTop:'1px solid rgba(255,255,255,0.05)',
      borderBottom:'1px solid rgba(255,255,255,0.05)', overflow:'hidden',
      background:'linear-gradient(to right, rgba(108,71,255,0.03), rgba(0,212,255,0.03))' }}>
      <div style={{ display:'flex', gap:40, animation:'marquee 30s linear infinite', width:'max-content' }}>
        {[...techMarquee, ...techMarquee].map((tech, i) => (
          <span key={i} style={{ display:'flex', alignItems:'center', gap:12, color:'rgba(255,255,255,0.35)',
            fontSize:13, fontFamily:'monospace', whiteSpace:'nowrap', fontWeight:500 }}>
            <span style={{ color:'#6c47ff', opacity:0.5 }}>◆</span>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── About/Skills ── */
function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-label">02 · Skills & Stack</div>
        <h2 style={{ fontSize:'clamp(32px, 4vw, 52px)', fontWeight:800, letterSpacing:'-0.03em',
          marginBottom:16, color:'white' }}>
          What I build <span className="grad-text">with</span>.
        </h2>
        <p style={{ fontSize:16, color:'rgba(255,255,255,0.45)', marginBottom:60, maxWidth:520, lineHeight:1.7 }}>
          A focused stack across AI, web, mobile, and backend engineering — built over 4+ years of shipping real products.
        </p>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:20 }}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="glass" style={{ padding:'28px 24px' }}>
              <div style={{ fontSize:11, fontFamily:'monospace', color:'#6c47ff', fontWeight:700,
                letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:20 }}>
                {category}
              </div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                {items.map(skill => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Experience ── */
function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-label">03 · Experience</div>
        <h2 style={{ fontSize:'clamp(32px, 4vw, 52px)', fontWeight:800, letterSpacing:'-0.03em',
          marginBottom:60, color:'white' }}>
          Professional <span className="grad-text">journey</span>.
        </h2>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'start' }}>
          {/* Timeline */}
          <div>
            {experience.map(exp => (
              <div key={exp.company} className="timeline-item">
                <div className="timeline-dot"></div>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                  <span style={{ fontSize:11, padding:'3px 10px', background:`rgba(108,71,255,0.12)`,
                    border:`1px solid rgba(108,71,255,0.25)`, borderRadius:999, color:'#6c47ff',
                    fontFamily:'monospace', fontWeight:600 }}>
                    {exp.type}
                  </span>
                  <span style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'monospace' }}>
                    {exp.period}
                  </span>
                </div>
                <h3 style={{ fontSize:20, fontWeight:700, color:'white', marginBottom:4, letterSpacing:'-0.02em' }}>
                  {exp.role}
                </h3>
                <div style={{ fontSize:14, color:'rgba(255,255,255,0.5)', marginBottom:20, fontWeight:500 }}>
                  {exp.company} · {exp.location}
                </div>
                <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
                  {exp.highlights.map((h, i) => (
                    <li key={i} style={{ display:'flex', gap:10, fontSize:14, color:'rgba(255,255,255,0.6)', lineHeight:1.6 }}>
                      <span style={{ color:'#6c47ff', marginTop:2, flexShrink:0 }}>▹</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginTop:20 }}>
                  {exp.stack.map(tech => (
                    <span key={tech} className="skill-pill" style={{ fontSize:11 }}>{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education + impact numbers */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            {education.map(edu => (
              <div key={edu.school} className="glass" style={{ padding:'28px 24px' }}>
                <div style={{ fontSize:11, fontFamily:'monospace', color:'#00d4ff', fontWeight:700,
                  letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:16 }}>
                  Education
                </div>
                <h3 style={{ fontSize:17, fontWeight:700, color:'white', marginBottom:6, lineHeight:1.4 }}>
                  {edu.degree}
                </h3>
                <div style={{ fontSize:14, color:'rgba(255,255,255,0.5)', marginBottom:4 }}>{edu.school}</div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'monospace', marginBottom:16 }}>
                  {edu.period} · Grade: {edu.grade}
                </div>
                <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', lineHeight:1.6 }}>{edu.details}</p>
              </div>
            ))}

            {/* Impact numbers */}
            {[
              { label: "Frontend response improved", value: "+45%", color: "#6c47ff" },
              { label: "API response time cut", value: "−62%", color: "#00d4ff" },
              { label: "Reporting accuracy up", value: "+30%", color: "#ff6b6b" },
            ].map(item => (
              <div key={item.label} className="glass" style={{ padding:'20px 24px',
                display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:14, color:'rgba(255,255,255,0.55)' }}>{item.label}</span>
                <span style={{ fontSize:28, fontWeight:800, color:item.color,
                  fontFamily:'monospace', letterSpacing:'-0.03em' }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Projects ── */
function Projects() {
  const [filter, setFilter] = useState<'all'|'featured'>('featured');
  const visible = filter === 'all' ? projects : projects.filter(p => p.featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-label">04 · Projects</div>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:48, flexWrap:'wrap', gap:20 }}>
          <h2 style={{ fontSize:'clamp(32px, 4vw, 52px)', fontWeight:800, letterSpacing:'-0.03em', color:'white' }}>
            Things I've <span className="grad-text">built</span>.
          </h2>
          <div style={{ display:'flex', gap:8 }}>
            {(['featured', 'all'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding:'8px 20px', borderRadius:8, border:'1px solid',
                  borderColor: filter === f ? '#6c47ff' : 'rgba(255,255,255,0.1)',
                  background: filter === f ? 'rgba(108,71,255,0.15)' : 'transparent',
                  color: filter === f ? '#a78bfa' : 'rgba(255,255,255,0.45)',
                  fontSize:13, fontWeight:600, cursor:'pointer', transition:'all 0.2s',
                  fontFamily:'monospace', textTransform:'capitalize' }}>
                {f === 'featured' ? '★ Featured' : 'All Projects'}
              </button>
            ))}
          </div>
        </div>

        {/* Featured 3-col grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:20 }}>
          {visible.map((proj, i) => (
            <div key={proj.id} className="glass" style={{ padding:'28px 24px', cursor:'default',
              borderRadius:16, position:'relative', overflow:'hidden' }}>
              {/* Top glow */}
              <div style={{ position:'absolute', top:0, left:0, right:0, height:1,
                background:`linear-gradient(to right, transparent, ${proj.color}60, transparent)` }}></div>

              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:16 }}>
                <span style={{ fontSize:32 }}>{proj.icon}</span>
                <div style={{ display:'flex', gap:10 }}>
                  <a href={proj.github} target="_blank" rel="noopener"
                    style={{ width:34, height:34, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
                      background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)',
                      color:'rgba(255,255,255,0.6)', textDecoration:'none', fontSize:16, transition:'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.1)'; e.currentTarget.style.color='white'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='rgba(255,255,255,0.6)'; }}>
                    ↗
                  </a>
                </div>
              </div>

              <h3 style={{ fontSize:17, fontWeight:700, color:'white', marginBottom:8, letterSpacing:'-0.02em' }}>
                {proj.name}
              </h3>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', lineHeight:1.6, marginBottom:20 }}>
                {proj.description}
              </p>

              <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                {proj.stack.map(tech => (
                  <span key={tech} style={{ fontSize:11, padding:'3px 10px',
                    background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)',
                    borderRadius:999, color:'rgba(255,255,255,0.4)', fontFamily:'monospace' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div style={{ textAlign:'center', marginTop:60 }}>
          <a href={profile.github} target="_blank" rel="noopener" className="btn-ghost"
            style={{ fontSize:15, padding:'14px 32px' }}>
            See all 28+ repos on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact() {
  const [msg, setMsg] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${profile.email}?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(msg)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
          <div>
            <div className="section-label">05 · Contact</div>
            <h2 style={{ fontSize:'clamp(32px, 4vw, 52px)', fontWeight:800, letterSpacing:'-0.03em',
              marginBottom:20, color:'white', lineHeight:1.1 }}>
              Got something<br/><span className="grad-text">interesting?</span>
            </h2>
            <p style={{ fontSize:16, color:'rgba(255,255,255,0.45)', lineHeight:1.8, marginBottom:40 }}>
              Whether it's a startup idea, an AI project, or just a collab — I'm always open to interesting conversations.
            </p>

            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {[
                { icon:'📧', label:'Email', value:profile.email, href:`mailto:${profile.email}` },
                { icon:'💼', label:'LinkedIn', value:'utkarsh-75bb32215', href:profile.linkedin },
                { icon:'🐙', label:'GitHub', value:'github.com/dhecode', href:profile.github },
              ].map(item => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener"
                  style={{ display:'flex', alignItems:'center', gap:16, padding:'16px 20px',
                    background:'rgba(13,13,20,0.6)', border:'1px solid rgba(255,255,255,0.07)',
                    borderRadius:12, textDecoration:'none', transition:'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(108,71,255,0.3)'; e.currentTarget.style.background='rgba(108,71,255,0.06)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.background='rgba(13,13,20,0.6)'; }}>
                  <span style={{ fontSize:20 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)', fontFamily:'monospace', marginBottom:2 }}>{item.label}</div>
                    <div style={{ fontSize:14, color:'rgba(255,255,255,0.75)', fontWeight:500 }}>{item.value}</div>
                  </div>
                  <span style={{ marginLeft:'auto', color:'rgba(255,255,255,0.3)' }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass" style={{ padding:'36px 32px' }}>
            {sent ? (
              <div style={{ textAlign:'center', padding:'40px 0' }}>
                <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
                <h3 style={{ color:'white', marginBottom:8 }}>Message Sent!</h3>
                <p style={{ color:'rgba(255,255,255,0.4)', fontSize:14 }}>Your email client will open to complete sending.</p>
              </div>
            ) : (
              <form onSubmit={handleSend} style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div style={{ fontSize:16, fontWeight:700, color:'white', marginBottom:8 }}>Send a message</div>
                {[
                  { label:'Your name', val:name, set:setName, type:'text' },
                  { label:'Your email', val:email, set:setEmail, type:'email' },
                ].map(f => (
                  <input key={f.label} type={f.type} placeholder={f.label} value={f.val}
                    onChange={e => f.set(e.target.value)} required
                    style={{ padding:'13px 16px', background:'rgba(255,255,255,0.04)',
                      border:'1px solid rgba(255,255,255,0.09)', borderRadius:10,
                      color:'white', fontSize:14, outline:'none', fontFamily:'inherit',
                      transition:'border-color 0.2s' }}
                    onFocus={e => e.target.style.borderColor='rgba(108,71,255,0.5)'}
                    onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                ))}
                <textarea placeholder="Your message..." value={msg} onChange={e => setMsg(e.target.value)}
                  required rows={5}
                  style={{ padding:'13px 16px', background:'rgba(255,255,255,0.04)',
                    border:'1px solid rgba(255,255,255,0.09)', borderRadius:10,
                    color:'white', fontSize:14, outline:'none', fontFamily:'inherit',
                    resize:'vertical', transition:'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor='rgba(108,71,255,0.5)'}
                  onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                <button type="submit" className="btn-primary" style={{ justifyContent:'center', fontSize:15 }}>
                  Send Message ↑
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer style={{ borderTop:'1px solid rgba(255,255,255,0.06)', padding:'40px 0',
      position:'relative', zIndex:1 }}>
      <div className="container" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.3)', fontFamily:'monospace' }}>
          © 2026 Utkarsh · <span style={{ color:'#6c47ff' }}>dhecode</span> · Built with Next.js & ♥
        </div>
        <div style={{ display:'flex', gap:20 }}>
          {[
            { label:'GitHub', href:profile.github },
            { label:'LinkedIn', href:profile.linkedin },
            { label:'Instagram', href:profile.instagram },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener"
              style={{ fontSize:13, color:'rgba(255,255,255,0.3)', textDecoration:'none',
                transition:'color 0.2s', fontFamily:'monospace' }}
              onMouseEnter={e => e.currentTarget.style.color='white'}
              onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.3)'}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ── About section ── */
function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-label">01 · About</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
          <div>
            <h2 style={{ fontSize:'clamp(32px, 4vw, 52px)', fontWeight:800, letterSpacing:'-0.03em',
              marginBottom:24, color:'white', lineHeight:1.1 }}>
              I build things<br/>that <span className="grad-text">actually ship</span>.
            </h2>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {[
                "I'm Utkarsh — an AI Engineer and Entrepreneur who builds intelligent systems and scalable products. I move fast from idea to shipped product.",
                "My work spans full-stack web, native iOS apps, AI/LLM integrations, and automation systems. Currently pushing the frontier at the intersection of AI and product engineering.",
                "When I'm not shipping code, I'm thinking about the next thing to build. I believe in minimal, focused tools that solve real problems — and deploying fast.",
              ].map((para, i) => (
                <p key={i} style={{ fontSize:16, color:'rgba(255,255,255,0.55)', lineHeight:1.8 }}>{para}</p>
              ))}
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {[
              { icon:'🤖', title:'AI Engineer', desc:'LLMs, RAG systems, AI agents, automation — building intelligent systems that work reliably at scale.' },
              { icon:'🚀', title:'Founder Mindset', desc:'I think in products, not features. Fast iteration, real user value, and scalable architecture.' },
              { icon:'📱', title:'Full Stack + Mobile', desc:'React, Next.js, Node.js, Swift — end-to-end from API to UI, including native iOS.' },
              { icon:'📊', title:'Data-Driven', desc:'Power BI, SQL, MongoDB — turning raw data into dashboards and business insights that matter.' },
            ].map(item => (
              <div key={item.title} className="glass" style={{ padding:'20px', display:'flex', gap:16, alignItems:'flex-start' }}>
                <span style={{ fontSize:24, flexShrink:0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, color:'white', marginBottom:4 }}>{item.title}</div>
                  <div style={{ fontSize:13, color:'rgba(255,255,255,0.4)', lineHeight:1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Root Page ── */
export default function Home() {
  return (
    <>
      {/* Background orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      <Nav />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
