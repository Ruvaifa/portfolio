import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { getCountryRings } from './topojson.js'

gsap.registerPlugin(ScrollTrigger)

/* ─── DATA ──────────────────────────────────────────── */
const EXPERIENCE = [
  { id:'01', name:'AYVIAM', sub1:'SOFTWARE & GROWTH', sub2:'RECSYS + GTM', href:'#contact' },
  { id:'02', name:'CRUKX', sub1:'CO-FOUNDER & COO', sub2:'$25K RAISED', href:'https://crukx.dev', style:{background:'var(--primary)',color:'var(--paper)',borderColor:'var(--primary)'} },
  { id:'03', name:'PARKQ', sub1:'SDE INTERN', sub2:'GO BACKEND', href:'#contact' },
  { id:'04', name:'SIXTH SENSE LAB', sub1:'RESEARCH INTERN', sub2:'15X FASTER', href:'#contact' },
  { id:'05', name:'UiT - NORWAY', sub1:'RESEARCH INTERN', sub2:'PUBLISHED', href:'https://doi.org/10.1016/j.array.2026.100919' },
  { id:'06', name:'EECS CLUB', sub1:'HEAD', sub2:'9,000+ REGS', href:'#wins' },
  { id:'07', name:'HANDSHAKE AI', sub1:'AI EVALUATION', sub2:'PASS@K', href:'#wins' },
  { id:'08', name:"WHAT'S NEXT?", sub1:'OPEN TO ROLES', sub2:'SWE / PRODUCT', href:'#contact' },
]

const PROJECTS = [
  { id:'09', name:'CAMPUSFLOW', sub1:'HACKATHON', sub2:'PODIUM WIN', href:'https://github.com/Ruvaifa/campusflow', style:{background:'var(--paper)',color:'var(--ink)',borderColor:'var(--paper)'} },
  { id:'10', name:'PITSTOPAI', sub1:'pgvector + RAG', sub2:'TOP 120 / 3500', href:'https://github.com/Ruvaifa/PitStopAI' },
  { id:'11', name:'CRUKX LAUNCH', sub1:'PRODUCT HUNT', sub2:'#45 OF 866', href:'https://crukx.dev' },
  { id:'12', name:'CRESTRL', sub1:'LLM HALLUCINATION', sub2:'RL PAPER', href:'https://github.com/Ruvaifa/crestrl-paper' },
  { id:'13', name:'CODEGUARD', sub1:'AI INFRA', sub2:'VULN SCANNER', href:'https://github.com/Ruvaifa/code-guard-nexus' },
  { id:'14', name:'COLLEGEMAP BOT', sub1:'WHATSAPP', sub2:'STARTUP', href:'https://github.com/Ruvaifa/collegemap-whatsapp-bot' },
  { id:'15', name:'RUL BENCHMARK', sub1:'PYTORCH', sub2:'R² = 0.87', href:'https://github.com/Ruvaifa/rul_paper' },
  { id:'16', name:'SIM SIMULATOR', sub1:'FOURIER OPTICS', sub2:'SUPER-RES', href:'https://github.com/Ruvaifa/sim-image-simulation' },
]

// Two audiences, one site. ?for=product opens the product lens directly.
const LENS = {
  tech: {
    label: 'ENGINEERING',
    bio: [
      ['Software engineer across backend, applied AI and embedded systems.', "Built ParkQ's real-time backend solo in Go —", '2,000 concurrent users, sub-100 ms p95 chat latency.'],
      ['Co-founded Crukx, an AI inference-efficiency platform:', '62% lower memory, 2.4x throughput, verified equivalence.', 'Architected a 3-phase recommendation engine at Ayviam.'],
    ],
    chips: ['Python','Go','TypeScript','PostgreSQL','LLM / RAG','PyTorch','Docker / AWS'],
    cv: '/resume/Ruvaifa_CV_SDE.pdf',
    openTo: 'Backend / AI-ML / systems internships where the codebase is real, the ownership is high, and the problem is worth losing sleep over.',
  },
  product: {
    label: 'PRODUCT',
    bio: [
      ['Product & growth, with an engineering background.', 'Co-founded Crukx: 100+ discovery calls, 3 pivots,', '$25K raised, #45 of 866 on Product Hunt.'],
      ['At Ayviam I delivered 7 go-to-market strategies,', 'ran the Meta Ads + SEO/GEO plan, and set the KPIs', 'and A/B plan for a new short-video feed.'],
    ],
    chips: ['Customer Discovery','Go-to-Market','A/B Testing','KPIs','Roadmapping','SEO / GEO','Meta Ads','SQL'],
    cv: '/resume/Ruvaifa_CV_Product.pdf',
    openTo: 'Product / growth / product-ops internships where I talk to users, ship launches, read the numbers — and can still build the thing.',
  },
}

const WINS = [
  { place:'2nd Place',   name:'VibeHack 2.0 International Hackathon — Lovable & Devnovate', meta:'3000+ Participants ● 2025' },
  { place:'2nd Runner Up', name:'Ethos Hackathon — IIT Guwahati (CampusFlow)', meta:'2000+ Participants ● 2025' },
  { place:'Top 120',     name:'Atlassian & Williams Racing Hackathon (PitStopAI)', meta:'3500+ Teams ● 2025' },
  { place:'#45 / 866',   name:'Product Hunt Launch — Crukx', meta:'2026' },
  { place:'$25K',        name:'Angel Funding Raised — Crukx', meta:'2026' },
  { place:'7 Critical',  name:'C-DAC BOSS GNU/Linux 11 Bug Bounty — vulnerabilities reported', meta:'2026' },
  { place:'Head',        name:'EECS Club, IISER Bhopal — ArmaCode & IBM Qiskit Fall Fest', meta:'9000+ Registrations ● 2025–26' },
  { place:'Mentor',      name:'BeingIITian on YouTube', meta:'26,000+ Students ● 2024–25' },
  { place:'Finalist',    name:'Manthan Hackathon — MANIT Bhopal', meta:'2026' },
  { place:'Scholarship', name:'Research Merit Scholarship — UiT, The Arctic University of Norway', meta:'2026' },
]

const BADGES = [
  { emoji:'💻', label:'BACKEND SYSTEMS', dx:-500, dy:-130, rot:-10 },
  { emoji:'✨', label:'AI RELIABILITY',  dx:520,  dy:-180, rot:8  },
  { emoji:'⚡', label:'LLM AGENTS',     dx:-530, dy:70,   rot:-6 },
  { emoji:'🧭', label:'PRODUCT SENSE',  dx:570,  dy:30,   rot:10 },
  { emoji:'🐹', label:'GO / GOLANG',    dx:-480, dy:190,  rot:5  },
  { emoji:'📊', label:'APPLIED ML',     dx:540,  dy:220,  rot:-7 },
  { emoji:'🚢', label:'SHIPPING FAST',  dx:-220, dy:-260, rot:-3 },
  { emoji:'📈', label:'GO-TO-MARKET',   dx:220,  dy:295,  rot:4  },
]

const TERM_DATA = {
  story: [
    '—— the story so far ——',
    '',
    '2003 — born in lucknow. grew up around bicycles.',
    '       i learned early that',
    '       things work better when you understand',
    '       how they\'re put together.',
    '',
    '2022 — got into IISER Bhopal for EECS.',
    '       first time living away from home.',
    '       spent the first month being homesick.',
    '       spent the next three years building things.',
    '2024 — became head of the EECS Club.',
    '       Helped friends in a youtube channel to help students',
    '       get into good colleges through Outliers. 26,000 people showed up.',
    '       i did not expect that.',
    '',
    '2025 — research intern at the Sixth Sense Lab.',
    '       wrote Python that moved a physical probe',
    '       across a conductive substrate at micron precision.',
    '       first time my code touched something real.',
    '       that felt different from everything before it.',
    '2025 — built multiple projects throughout the  year.',
    '       two hackathon podiums, one top-120 finish.',
    '       learned that the team that stays the longest',
    '       usually wins. stayed longer.',
    '',
    '2025 — research intern at a university in Norway.',
    '       got a merit scholarship. i did not pack for that.',
    '2026 — published a paper in Elsevier.',
    '       main finding: boring, careful data preparation',
    '       beats a fancy neural network almost every time.',
    '       i think about that outside of ML too.',
    '',
    '2026 — co-founded Crukx with my friend.',
    '       three pivots: hallucination detection, agent release gates,',
    '       then model compression that proves it didn\'t break anything.',
    '       100+ customer calls, $25K raised, #45 on Product Hunt.',
    '       28 beta testers incl. NVIDIA and Microsoft engineers.',
    '       i was studying for exams during some of the calls.',
    '2026 — sole backend engineer at ParkQ.',
    '       architected the whole thing in Go from scratch.',
    '       when it breaks at 2am, there\'s no one else to call.',
    '       it has broken at 2am.',
    '2026 — software & growth intern at Ayviam.',
    '       designed a recommendation engine for a short-video app,',
    '       then wrote the go-to-market plan for the studio itself.',
    '       turns out i like both halves.',
    '',
    '2026 — this page.',
    '       the loop is still open.',
    '       next thing will be smaller and stranger.',
  ],
  building: [
    '—— currently shipping ——',
    'Ayviam — 3-phase recsys for a short-video feed + 7 go-to-market strategies.',
    'Crukx — model compression + behavioral-equivalence checks. since closed. crukx.dev.',
    'ParkQ — entire Go backend. location, real-time chat, Docker on AWS. just me.',
    'EECS Club - IISER Bhopal\'s largest technical club',
    'applying — SWE, AI-ML and product internships at places building real things.',
  ],
  research: [
    '—— the research ——',
    'paper    — "Evaluating the impact of data preprocessing on deep neural architectures',
    '            for Remaining Useful Life estimation of turbofan engines"',
    'journal  — Elsevier ARRAY, 2026. DOI: 10.1016/j.array.2026.100919',
    'result   — R² = 0.87, RMSE = 14.62 on NASA C-MAPSS dataset.',
    'finding  — a vanilla LSTM with good preprocessing beat every complex architecture.',
    '           data-centric > architecture-chasing. i think about that outside ML too.',
    'lab      — Sixth Sense Lab, IISER Bhopal. electro-lithography. micron-scale precision.',
    '           wrote Python that moved a probe in physical space. that felt different.',
    'scholarship — merit award, UiT The Arctic University of Norway.',
  ],
  contact: [
    '—— where to find me ——',
    'email    — ruvaifa99@gmail.com',
    'github   — github.com/Ruvaifa',
    'linkedin — linkedin.com/in/ruvaifa-mohammad-a5648a300',
    'startup  — crukx.dev',
    'phone    — +91-7985348148',
    'resume   — ruvaifa.site/resume/Ruvaifa_CV_SDE.pdf',
    '           ruvaifa.site/resume/Ruvaifa_CV_Product.pdf',
    'location — IISER Bhopal, Madhya Pradesh, India',
    '           open to Bangalore, Noida, remote, or wherever the problem is interesting.',
  ],
  help: [
    'available commands:',
    '  story      the whole arc, compressed',
    '  building   what i\'m shipping right now',
    '  research   the paper, the lab, the numbers',
    '  contact    where to find me',
    '  message    send me something (lands in my inbox)',
    '  clear      wipe the screen',
  ],
}

/* ─── AUDIO INFRASTRUCTURE ───────────────────────────── */
const AUDIO_URL = '/audio/through-my-system.mp3'
let audioInstance = null
let audioContext = null
let analyserNode = null
let frequencyData = null
let animationFrameId = null
let isAudioPlaying = false
let currentAudioUrl = AUDIO_URL

const visualizerCallbacks = new Set()
const playStateCallbacks = new Set()

function initAudio() {
  if (audioInstance) return
  audioInstance = new Audio(currentAudioUrl)
  audioInstance.loop = true
  audioInstance.preload = 'auto'
  audioInstance.crossOrigin = 'anonymous'
  audioInstance.addEventListener('ended', () => {
    isAudioPlaying = false
    stopAnimation()
    playStateCallbacks.forEach(cb => cb(false))
  })
}

function initAudioContext() {
  if (audioContext) return
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  audioContext = new AudioContextClass()
  const source = audioContext.createMediaElementSource(audioInstance)
  analyserNode = audioContext.createAnalyser()
  analyserNode.fftSize = 256
  analyserNode.smoothingTimeConstant = 0.78
  frequencyData = new Uint8Array(analyserNode.frequencyBinCount)
  source.connect(analyserNode)
  analyserNode.connect(audioContext.destination)
}

function startAnimation() {
  if (!analyserNode) return
  analyserNode.getByteFrequencyData(frequencyData)
  visualizerCallbacks.forEach(cb => cb(frequencyData))
  animationFrameId = requestAnimationFrame(startAnimation)
}

function stopAnimation() {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
  animationFrameId = null
  if (frequencyData) {
    const zeroData = new Uint8Array(frequencyData.length)
    visualizerCallbacks.forEach(cb => cb(zeroData))
  }
}

async function toggleAudio() {
  initAudio()
  if (isAudioPlaying) {
    audioInstance.pause()
    isAudioPlaying = false
    stopAnimation()
  } else {
    initAudioContext()
    if (audioContext.state === 'suspended') {
      try { await audioContext.resume() } catch (err) {}
    }
    try {
      await audioInstance.play()
      isAudioPlaying = true
      animationFrameId = requestAnimationFrame(startAnimation)
    } catch (err) {
      isAudioPlaying = false
    }
  }
  playStateCallbacks.forEach(cb => cb(isAudioPlaying))
  return isAudioPlaying
}

function subscribeVisualizer(cb) {
  visualizerCallbacks.add(cb)
  return () => visualizerCallbacks.delete(cb)
}

function subscribePlayState(cb) {
  playStateCallbacks.add(cb)
  cb(isAudioPlaying)
  return () => playStateCallbacks.delete(cb)
}

function getAudioPlaying() {
  return isAudioPlaying
}

/* ─── CURSOR ─────────────────────────────────────────── */
function Cursor() {
  const ringRef = useRef(null)
  const dotRef  = useRef(null)
  useEffect(() => {
    let cx = 0, cy = 0, rx = 0, ry = 0
    const onMove = (e) => {
      cx = e.clientX; cy = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${cx}px,${cy}px,0)`
      }
    }
    const loop = () => {
      rx += (cx - rx) * 0.15; ry += (cy - ry) * 0.15
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px,${ry}px,0)`
      }
      requestAnimationFrame(loop)
    }
    const over = (e) => {
      if (e.target.closest('a,button,[data-hover]')) {
        ringRef.current?.classList.add('cursor-hover')
      }
    }
    const out  = (e) => {
      if (e.target.closest('a,button,[data-hover]')) {
        ringRef.current?.classList.remove('cursor-hover')
      }
    }
    window.addEventListener('mousemove', onMove)
    document.body.addEventListener('mouseover', over)
    document.body.addEventListener('mouseout', out)
    loop()
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.body.removeEventListener('mouseover', over)
      document.body.removeEventListener('mouseout', out)
    }
  }, [])
  return (<>
    <div ref={ringRef} className="cursor-ring" />
    <div ref={dotRef}  className="cursor-dot"  />
  </>)
}

/* ─── SQUIGGLES ──────────────────────────────────────── */
const Mr = 40
const ng = 0
const rg = 10
const ig = 16
const sg = 72

function extractRanges(data, start, end, count) {
  const result = new Float32Array(count + 1)
  const rangeSize = end - start
  for (let i = 0; i <= count; i++) {
    const ratio = i / count
    const idx = Math.floor(start + ratio * (rangeSize - 1))
    result[i] = (data[idx] || 0) / 255
  }
  return result
}

function SquiggleSide({ side = "left" }) {
  const e = useRef(null)
  const n = useRef(null)
  const r = useRef(false)
  const i = useRef(new Float32Array(Mr + 1))
  const s = useRef(new Float32Array(Mr + 1))
  const o = useRef(null)
  const l = useRef(0)
  const a = useRef(0)
  
  const u = side === "left" ? { left: 2 } : { right: 2 }
  const c = side === "left" ? 1 : -1
  
  useEffect(() => {
    const f = subscribeVisualizer(_ => {
      const h = extractRanges(_, ig, sg, Mr)
      const g = extractRanges(_, ng, rg, Mr)
      const x = i.current
      const T = s.current
      for (let E = 0; E <= Mr; E++) {
        x[E] = x[E] * 0.82 + h[E] * 0.18
        T[E] = T[E] * 0.88 + g[E] * 0.12
      }
    })
    const d = subscribePlayState(_ => {
      r.current = _
    })
    
    const p = 40
    const y = 36
    const m = (_, h, g, x, T, E) => {
      const k = 1000 / Mr
      const C = new Array(Mr + 1)
      for (let P = 0; P <= Mr; P++) {
        const j = P * k
        const D = Math.sin(P * 0.5 + l.current * x + h) * T
        const V = _[P] * y * g * E
        let F = D + V
        if (F > y) F = y
        if (F < -y) F = -y
        const B = p + c * F
        C[P] = { x: B, y: j }
      }
      let N = `M ${C[0].x.toFixed(2)} ${C[0].y.toFixed(2)}`
      for (let P = 0; P < Mr; P++) {
        const j = C[P - 1] || C[P]
        const D = C[P]
        const V = C[P + 1]
        const F = C[P + 2] || C[P + 1]
        const B = D.x + (V.x - j.x) / 6
        const z = D.y + (V.y - j.y) / 6
        const I = V.x - (F.x - D.x) / 6
        const M = V.y - (F.y - D.y) / 6
        N += ` C ${B.toFixed(2)} ${z.toFixed(2)}, ${I.toFixed(2)} ${M.toFixed(2)}, ${V.x.toFixed(2)} ${V.y.toFixed(2)}`
      }
      return N
    }
    
    const S = () => {
      l.current += 0.016
      const _ = r.current ? 1 : 0
      const h = _ > a.current ? 0.07 : 0.025
      a.current += (_ - a.current) * h
      const g = a.current
      
      if (!r.current) {
        const E = i.current
        const k = s.current
        for (let C = 0; C <= Mr; C++) {
          E[C] *= 0.94
          k[C] *= 0.94
        }
      }
      
      const x = 1.2 + (2.6 - 1.2) * g
      const T = 3.5 + (4 - 3.5) * g
      
      if (e.current) {
        e.current.setAttribute("d", m(i.current, 0, 1, x, T, g))
      }
      if (n.current) {
        n.current.setAttribute("d", m(s.current, 1.3, 0.85 * 1.1, x, T, g))
      }
      o.current = requestAnimationFrame(S)
    }
    
    o.current = requestAnimationFrame(S)
    return () => {
      f()
      d()
      if (o.current) cancelAnimationFrame(o.current)
    }
  }, [c])
  
  return (
    <div className="edge-squiggle" style={u} aria-hidden="true">
      <svg viewBox="0 0 80 1000" preserveAspectRatio="none">
        <path
          ref={e}
          d="M 40 0 L 40 1000"
          fill="none"
          stroke="#555555"
          strokeWidth="1.0"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <path
          ref={n}
          d="M 40 0 L 40 1000"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="1"
        />
      </svg>
    </div>
  )
}

function Squiggles() {
  return (
    <>
      <SquiggleSide side="left" />
      <SquiggleSide side="right" />
    </>
  )
}


/* ─── PRELOADER ──────────────────────────────────────── */
function Preloader({ onDone }) {
  const numRef  = useRef(null)
  const barRef  = useRef(null)
  const kbRef   = useRef(null)
  useEffect(() => {
    const dur = 2200, total = 412, start = performance.now()
    const ease = p => 1 - Math.pow(1-p, 3)
    const tick = (now) => {
      const p = Math.min(1, (now-start)/dur), ep = ease(p)
      if(numRef.current) numRef.current.textContent = String(Math.round(ep*100)).padStart(3,'0')
      if(barRef.current) barRef.current.style.width = (ep*100)+'%'
      if(kbRef.current)  kbRef.current.textContent  = Math.round(ep*total)+' KB'
      if(p < 1) { requestAnimationFrame(tick) } else { setTimeout(onDone, 300) }
    }
    requestAnimationFrame(tick)
  }, [onDone])
  return (
    <div id="preloader">
      <div ref={numRef} className="font-display text-[18vw] leading-none text-paper select-none">000</div>
      <div className="mt-6 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] uppercase text-paper/60">
        <span>RUVAIFA ● 2026</span>
        <span className="block w-[180px] h-px bg-paper/20 overflow-hidden relative">
          <span ref={barRef} className="absolute inset-y-0 left-0 bg-paper origin-left" style={{width:'0%'}} />
        </span>
        <span ref={kbRef}>0 KB</span>
      </div>
      <div className="mt-3 font-mono text-[10px] tracking-[0.22em] uppercase text-paper/40">LEARNING ● SHIPPING</div>
    </div>
  )
}

/* ─── CLOCK ──────────────────────────────────────────── */
function Clock() {
  const [ist, setIst]   = useState('')
  const [loc, setLoc]   = useState('')
  const [zone, setZone] = useState('LOCAL')
  useEffect(() => {
    const update = () => {
      const now = new Date()
      setIst(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(now))
      const lz = Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'
      setZone(lz.split('/').pop().replace(/_/g,' ').toUpperCase())
      setLoc(new Intl.DateTimeFormat('en-US',{timeZone:lz,hour:'2-digit',minute:'2-digit',hour12:false}).format(now))
    }
    update(); const id = setInterval(update,15000); return ()=>clearInterval(id)
  }, [])
  return (
    <div className="font-mono text-[10px] tracking-[0.22em] uppercase flex items-center gap-4 text-paper/75">
      <span className="flex items-center gap-2"><span className="opacity-50">IST</span><span className="tabular-nums">{ist}</span></span>
      <span className="opacity-30">●</span>
      <span className="flex items-center gap-2"><span className="opacity-50">{zone}</span><span className="tabular-nums">{loc}</span></span>
    </div>
  )
}

/* ─── GLOBE ──────────────────────────────────────────── */
const Cy = [-60, -30, 0, 30, 60]
const Ny = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150]
const R = 78, CX = 100, CY = 100

// Coordinate maps (lon/lat in radians)
const PARALLELS = Cy.map(lat => {
  const radLat = (lat * Math.PI) / 180
  const pts = []
  for (let x = 0; x <= 64; x++) {
    const lon = -Math.PI + (x / 64) * Math.PI * 2
    pts.push([lon, radLat])
  }
  return pts
})

const MERIDIANS = Ny.map(lon => {
  const radLon = (lon * Math.PI) / 180
  const pts = []
  for (let x = 0; x <= 40; x++) {
    const lat = -Math.PI / 2 + (x / 40) * Math.PI
    pts.push([radLon, lat])
  }
  return pts
})

// High-resolution Continent Polygons decoded from the original TopoJSON atlas
const CONTINENT_POLYGONS = getCountryRings()

// Orthographic 3D Projection math
function project3D(lon, lat, rotY, rotX) {
  const cosLat = Math.cos(lat), sinLat = Math.sin(lat)
  const cosLon = Math.cos(lon), sinLon = Math.sin(lon)
  
  const a = cosLat * sinLon
  const u = sinLat
  const c = cosLat * cosLon
  
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY)
  const p = a * cosY + c * sinY
  const y = -a * sinY + c * cosY
  
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX)
  const py = u * cosX - y * sinX
  const pz = u * sinX + y * cosX
  
  return [CX + R * p, CY - R * py, pz]
}

// Projection wrappers for SVG path drawing
function drawGridPath(points, rotY, rotX) {
  let d = "", active = false
  for (let s = 0; s < points.length; s++) {
    const [lon, lat] = points[s]
    const [x, y, z] = project3D(lon, lat, rotY, rotX)
    if (z >= 0) {
      d += (active ? "L" : "M") + x.toFixed(2) + "," + y.toFixed(2) + " "
      active = true
    } else {
      active = false
    }
  }
  return d
}

function drawContinentPath(poly, rotY, rotX) {
  let d = "", active = false
  for (let s = 0; s < poly.length; s++) {
    const lon = (poly[s][0] * Math.PI) / 180
    const lat = (poly[s][1] * Math.PI) / 180
    const [x, y, z] = project3D(lon, lat, rotY, rotX)
    if (z >= 0) {
      d += (active ? "L" : "M") + x.toFixed(2) + "," + y.toFixed(2) + " "
      active = true
    } else {
      active = false
    }
  }
  return d
}

function Globe() {
  const containerRef = useRef(null)
  const latPathsRef = useRef([])
  const lonPathsRef = useRef([])
  const continentsPathRef = useRef(null)
  const pinRef = useRef(null)
  
  const hoverRef = useRef(false)
  const rotYRef = useRef(0)
  
  // Constant tilt (around X axis) of 0.28 radians (about 16 degrees)
  const rotX = 0.28
  
  // Bhopal: 23.25° N, 77.41° E
  const pinLat = (23.25 * Math.PI) / 180
  const pinLon = (77.41 * Math.PI) / 180
  
  useEffect(() => {
    let tickId
    
    const tick = () => {
      // Steady rotation Y
      rotYRef.current += hoverRef.current ? 0.009 : 0.004
      const rY = rotYRef.current
      
      // Update parallel grids
      PARALLELS.forEach((pts, idx) => {
        const el = latPathsRef.current[idx]
        if (el) el.setAttribute("d", drawGridPath(pts, rY, rotX))
      })
      
      // Update meridian grids
      MERIDIANS.forEach((pts, idx) => {
        const el = lonPathsRef.current[idx]
        if (el) el.setAttribute("d", drawGridPath(pts, rY, rotX))
      })
      
      // Update continents shape path
      if (continentsPathRef.current) {
        let d = ""
        CONTINENT_POLYGONS.forEach(poly => {
          d += drawContinentPath(poly, rY, rotX)
        })
        continentsPathRef.current.setAttribute("d", d)
      }
      
      // Update pin position for Bhopal
      const [px, py, pz] = project3D(pinLon, pinLat, rY, rotX)
      if (pinRef.current) {
        if (pz >= 0) {
          pinRef.current.setAttribute("transform", `translate(${px},${py})`)
          pinRef.current.setAttribute("opacity", String(Math.min(1, 0.55 + (pz / R) * 0.45)))
          pinRef.current.style.display = "block"
        } else {
          pinRef.current.style.display = "none"
        }
      }
      
      tickId = requestAnimationFrame(tick)
    }
    
    // Magnetic Parallax shifting of the entire container (matching original matthewnpark.com)
    const container = containerRef.current
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      
      const dx = (e.clientX - cx) * 0.22
      const dy = (e.clientY - cy) * 0.22
      
      gsap.to(container, {
        x: dx,
        y: dy,
        duration: 0.6,
        ease: "power2.out",
        overwrite: "auto"
      })
    }
    
    const onPointerLeave = () => {
      gsap.to(container, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        overwrite: "auto"
      })
    }
    
    if (container) {
      container.addEventListener("pointermove", onPointerMove)
      container.addEventListener("pointerleave", onPointerLeave)
    }
    
    tickId = requestAnimationFrame(tick)
    
    return () => {
      cancelAnimationFrame(tickId)
      if (container) {
        container.removeEventListener("pointermove", onPointerMove)
        container.removeEventListener("pointerleave", onPointerLeave)
      }
    }
  }, [])
  
  return (
    <div ref={containerRef} className="relative select-none w-full max-w-[200px] aspect-[1/1] cursor-pointer"
      style={{ willChange: 'transform' }}
      onMouseEnter={() => { hoverRef.current = true }}
      onMouseLeave={() => { hoverRef.current = false }}>
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <defs>
          <radialGradient id="globe-shade" cx="38%" cy="32%" r="0.85">
            <stop offset="0%" stopColor="rgba(15,14,12,0)" />
            <stop offset="65%" stopColor="rgba(15,14,12,0.05)" />
            <stop offset="100%" stopColor="rgba(15,14,12,0.16)" />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx="100" cy="100" r="78" />
          </clipPath>
        </defs>
        
        {/* Outer sphere outline & shading */}
        <circle cx="100" cy="100" r="78" fill="url(#globe-shade)" className="globe-outer-circle" strokeWidth="0.9" />
        
        {/* Pinned grid and continents group */}
        <g clipPath="url(#globe-clip)">
          {/* Latitudes */}
          {PARALLELS.map((_, i) => (
            <path key={`lat-${i}`} ref={el => latPathsRef.current[i] = el} fill="none" className="globe-path-lat" strokeWidth="0.5" />
          ))}
          {/* Longitudes */}
          {MERIDIANS.map((_, i) => (
            <path key={`lon-${i}`} ref={el => lonPathsRef.current[i] = el} fill="none" className="globe-path-lon" strokeWidth="0.5" />
          ))}
          {/* Continent Paths */}
          <path ref={continentsPathRef} className="globe-continents-path" fillRule="evenodd" strokeWidth="0.45" strokeLinejoin="round" />
        </g>
        
        {/* Bhopal Pulse Pin */}
        <g ref={pinRef} transform="translate(100,100)" style={{ transition: 'opacity 0.25s ease' }}>
          <circle cx="0" cy="0" r="7" fill="var(--primary)" opacity="0.18">
            <animate attributeName="r" values="3;10;3" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.55;0;0.55" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="2.6" fill="var(--primary)" stroke="var(--paper)" strokeWidth="0.6" />
        </g>
      </svg>
    </div>
  )
}

/* ─── TERMINAL ───────────────────────────────────────── */
function Terminal() {
  const [lines, setLines] = useState([{t:'out',s:'ruvaifa.sh booted. type "?" to start.'}])
  const [input, setInput] = useState('')
  const [formIdx, setFormIdx] = useState(-1)
  const [formData, setFormData] = useState({})
  const outRef = useRef(null)
  const QUESTIONS = [
    {key:'name',q:"what's your name?"},
    {key:'do',  q:"what do you do — or what are you building?"},
    {key:'email',q:"what's your email so i can write back?"},
    {key:'message',q:"last one — what's the actual message?"},
  ]
  const addLines = (arr, t='out') => setLines(l=>[...l,...arr.map(s=>({t,s}))])
  useEffect(()=>{ if(outRef.current) outRef.current.scrollTop=outRef.current.scrollHeight },[lines])
  const run = (cmd) => {
    const c = cmd.trim()
    addLines([`> ${c}`],'in')
    if(formIdx>=0){ handleForm(c); return }
    switch(c.toLowerCase()){
      case '?': case 'help': addLines(TERM_DATA.help); break
      case 'story':    addLines(TERM_DATA.story); break
      case 'building': addLines(TERM_DATA.building); break
      case 'research': addLines(TERM_DATA.research); break
      case 'contact':  addLines(TERM_DATA.contact); break
      case 'clear':    setLines([]); break
      case 'message':
        setFormIdx(0); setFormData({})
        addLines(['■ Message sequence started. type "cancel" to exit.', `Q: ${QUESTIONS[0].q}`]); break
      case '': break
      default: addLines([`command not found: ${c}. type "?" for help.`],'err')
    }
  }
  const handleForm = (input) => {
    if(input.toLowerCase()==='cancel'){ setFormIdx(-1); setFormData({}); addLines(['cancelled. no hard feelings.']); return }
    const q = QUESTIONS[formIdx]
    if(q.key==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)){ addLines(['invalid email, try again.'],'err'); return }
    const nd = {...formData,[q.key]:input}
    setFormData(nd)
    if(formIdx<QUESTIONS.length-1){
      const ni=formIdx+1
      let prefix = ''
      if (ni === 1) prefix = `hey ${input}. `
      else if (ni === 2) prefix = 'nice. '
      else if (ni === 3) prefix = 'got it. '
      addLines([`${prefix}${QUESTIONS[ni].q}`])
      setFormIdx(ni)
    } else {
      setFormIdx(-1); addLines(['sending...'])
      setTimeout(()=>{
        addLines([`sent. i'll read it and reply within 24 hours, ${nd.name}.`])
        const s=encodeURIComponent(`Portfolio Message from ${nd.name}`)
        const b=encodeURIComponent(`Name: ${nd.name}\nVenture: ${nd.do}\nEmail: ${nd.email}\n\n${nd.message}`)
        window.open(`mailto:ruvaifa99@gmail.com?subject=${s}&body=${b}`,'_blank')
      },900)
    }
  }
  const submit = (e) => { e.preventDefault(); if(input) { run(input); setInput('') } }
  useEffect(() => {
    const handleCmd = (e) => {
      const cmd = e.detail
      if (cmd) run(cmd)
    }
    window.addEventListener('__terminal_cmd__', handleCmd)
    return () => window.removeEventListener('__terminal_cmd__', handleCmd)
  }, [formIdx, formData])
  return (
    <div className="terminal-log flex flex-col min-h-[360px] p-6 font-mono text-[13px] leading-relaxed relative overflow-hidden">
      <div className="flex items-center gap-2 mb-4 border-b border-paper/10 pb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-primary"/>
        <span className="w-2.5 h-2.5 rounded-full bg-[#F2C94C]"/>
        <span className="w-2.5 h-2.5 rounded-full bg-signal"/>
        <span className="text-[10px] text-paper/30 ml-2">ruvaifa.sh</span>
      </div>
      <div ref={outRef} className="flex-1 overflow-y-auto space-y-1.5 pr-2" style={{maxHeight:260}}>
        {lines.map((l,i)=>(
          <div key={i} className={`whitespace-pre-wrap ${l.t==='err'?'terminal-err':l.t==='in'?'text-paper/60':'text-paper/85'}`}>{l.s}</div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 mt-4 pt-3 border-t border-paper/10">
        <span className="text-primary font-bold">&gt;</span>
        <input value={input} onChange={e=>setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none border-none text-white font-mono text-[13px] caret-primary"
          placeholder="Ask anything..." autoComplete="off" spellCheck={false}/>
      </form>
    </div>
  )
}

/* ─── SONG ───────────────────────────────────────────── */
function f6() {
  const t = new Date(), e = new Date(t)
  e.setHours(0, 0, 0, 0)
  e.setDate(e.getDate() - e.getDay())
  let r = (Math.floor(e.getTime() / 864e5) * 9301 + 49297) % 233280
  return r = r / 233280, 28 + Math.floor(r * 59)
}

const ry = { title: "Through My System", artist: "it's murph, Arlo, Emi Grace", plays: f6() }

const q4 = t => {
  const e = t.replace(/\s+/g, "").split("")
  for (let r = e.length - 1; r > 0; r--) {
    const i = Math.floor(Math.random() * (r + 1));
    [e[r], e[i]] = [e[i], e[r]]
  }
  let n = 0
  return t.split("").map(r => r === " " ? " " : e[n++]).join("")
}

function Song() {
  const t = useRef(null)
  const e = useRef(null)
  const [n, r] = useState(ry)
  const [i, s] = useState(false)
  const [o, l] = useState(false)
  
  useEffect(() => {
    if (t.current) t.current.textContent = q4(n.title)
    s(false)
  }, [n.title])
  
  useEffect(() => {
    let c = false
    fetch("/api/song")
      .then(f => f.json())
      .then(f => {
        if (!c && f && f.ok && f.title && f.artist) {
          const d = typeof f.plays == "number" && f.plays > 0 ? f.plays : f6()
          r({ title: f.title, artist: f.artist, plays: d })
        }
      })
      .catch(() => {})
    return () => { c = true }
  }, [])
  
  const a = c => {
    var S, _
    if (e.current) e.current.kill()
    
    const f = c.replace(/\s+/g, "").split("")
    const d = c.length
    const p = Array.from({ length: d }, () => Math.random() * 0.65)
    const y = 0.3
    const m = { p: 0 }
    
    e.current = gsap.to(m, {
      p: 1,
      duration: 1.5,
      ease: "power2.inOut",
      onUpdate: () => {
        const h = m.p
        const g = c.split("").map((x, T) => x === " " ? " " : h >= p[T] + y ? x : f[Math.floor(Math.random() * f.length)]).join("")
        if (t.current) t.current.textContent = g
      },
      onComplete: () => {
        if (t.current) t.current.textContent = c
      }
    })
  }
  
  const u = () => {
    if (!o) l(true)
    if (i) {
      a(q4(n.title))
      s(false)
    } else {
      a(n.title)
      s(true)
    }
  }
  
  return (
    <section id="songs" className="relative gutter pt-[18vh] pb-[6vh]">
      <div className="mb-12 text-center">
        <div className="section-label text-paper/55 mb-3">// SONG OF THE WEEK</div>
        <p className="mx-auto max-w-[560px] font-mono text-[12px] text-paper/65 leading-[1.55]">
          // click the underlined title to unscramble. same letters, different order. refreshes every sunday at midnight.
        </p>
      </div>
      <article className="border-t border-paper/15 pt-8 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.24em] uppercase text-paper/45 mb-4">
          <span className="tabular-nums">01</span>
          <span>·</span>
          <span>CURRENT LOOP</span>
        </div>
        <button
          type="button"
          onClick={u}
          data-hover
          aria-label="Click to unscramble title"
          className="block text-center w-full group"
          style={{ background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
        >
          <div
            ref={t}
            className="font-display text-[clamp(36px,6.4vw,116px)] leading-[1] text-paper select-none mx-auto"
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textDecoration: "underline",
              textDecorationColor: "var(--primary)",
              textDecorationThickness: "0.06em",
              textUnderlineOffset: "0.12em"
            }}
          />
        </button>
        <div
          className="mt-5 font-mono text-[13px] text-paper/65"
          style={{
            opacity: o ? 1 : 0,
            transform: o ? "translateY(0)" : "translateY(6px)",
            transition: "opacity 700ms ease 200ms, transform 700ms ease 200ms"
          }}
        >
          by <span className="italic-fraunces text-[17px] text-paper/95">{n.artist}</span>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <span
            aria-hidden
            style={{
              display: "inline-block",
              width: 28,
              height: 1,
              background: "var(--primary)",
              opacity: i ? 0.55 : 1,
              transition: "opacity 300ms ease"
            }}
          />
          <span
            className="font-mono uppercase tracking-[0.28em]"
            style={{
              fontSize: 12,
              color: "var(--paper)",
              opacity: i ? 0.55 : 1,
              transition: "opacity 300ms ease"
            }}
          >
            {i ? "click to shuffle" : "click title"}
          </span>
        </div>
        <div className="mt-12 flex flex-col items-center font-mono text-[11px] tracking-[0.18em] uppercase text-paper/70">
          <div className="text-paper/45 mb-3">// PLAYS THIS WEEK</div>
          <div
            className="font-display text-paper text-center"
            style={{
              fontSize: "clamp(120px, 13vw, 196px)",
              lineHeight: 0.9,
              opacity: o ? 1 : 0,
              transform: o ? "translateY(0)" : "translateY(8px)",
              transition: "opacity 700ms ease 300ms, transform 700ms ease 300ms"
            }}
          >
            {n.plays}
          </div>
        </div>
      </article>
    </section>
  )
}

/* ─── COUNTERWEIGHT ────────────────────────────────── */
function Counterweight() {
  const containerRef = useRef(null)
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = containerRef.current.querySelectorAll('.cw-word')
      gsap.from(words, {
        opacity: 0.15,
        duration: 1,
        stagger: 0.04,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'top 20%',
          scrub: true
        }
      })
    }, containerRef)
    
    return () => ctx.revert()
  }, [])
  
  const text = 'BE CAUTIOUS OF WHAT YOU LISTEN AND CONSUME, FOR IT WILL SHAPE YOUR MIND, FUTURE, AND YOU. ENVIRONMENT IS EVERYTHING, BECAUSE THEN YOU WENT FROM ASKING "WHY?" TO "WHY NOT?"';
  
  return (
    <section id="counterweight" ref={containerRef} className="section-dark relative gutter py-[22vh]">
      <p className="max-w-[1200px] mx-auto font-display text-[clamp(40px,6.5vw,110px)] leading-[0.95] tracking-[-0.02em]">
        {text.split(' ').map((word, idx) => (
          <span key={idx} className="cw-word inline-block mr-[0.18em]">{word}</span>
        ))}
      </p>
    </section>
  )
}

/* ─── AUDIO CONTROL ─────────────────────────────────── */
function AudioControl() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPrompt, setShowPrompt] = useState(true)
  const [isTransitioningOut, setIsTransitioningOut] = useState(false)
  
  useEffect(() => {
    const unsub = subscribePlayState((playing) => {
      setIsPlaying(playing)
      if (playing) {
        setIsTransitioningOut(true)
        setTimeout(() => setShowPrompt(false), 450)
      }
    })
    return unsub
  }, [])
  
  const handleTurnOn = async () => {
    setIsTransitioningOut(true)
    if (!getAudioPlaying()) {
      await toggleAudio()
    }
    setTimeout(() => setShowPrompt(false), 450)
  }
  
  const handleSkip = () => {
    setIsTransitioningOut(true)
    setTimeout(() => setShowPrompt(false), 450)
  }
  
  const handlePlayPause = async () => {
    await toggleAudio()
  }
  
  return (
    <>
      {showPrompt && (
        <div
          className="audio-prompt"
          style={{
            opacity: isTransitioningOut ? 0 : 1,
            transform: isTransitioningOut ? 'translateY(8px) scale(0.96)' : 'translateY(0) scale(1)',
            transition: 'opacity 400ms ease, transform 400ms ease',
          }}
        >
          <div className="eq">
            <i style={{ height: 6 }} />
            <i style={{ height: 10 }} />
            <i style={{ height: 8 }} />
          </div>
          <div className="copy">
            <b>AUDIO IS HALF THE PORTFOLIO</b>
          </div>
          <div className="actions">
            <button className="on" onClick={handleTurnOn}>
              TURN ON
            </button>
            <button onClick={handleSkip}>SKIP</button>
          </div>
        </div>
      )}
      
      <button
        onClick={handlePlayPause}
        aria-label={isPlaying ? 'Pause sound' : 'Play sound'}
        className="fixed bottom-6 right-7 z-[60]"
        style={{ width: 52, height: 52 }}
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: isPlaying ? 'var(--primary)' : 'var(--ink)',
            border: '1px solid var(--ink)',
            transition: 'background 0.25s ease, transform 0.08s linear',
            boxShadow: isPlaying ? '0 0 16px rgba(230,62,33,0.5)' : 'none',
          }}
        />
        <span className="absolute inset-0 rounded-full grid place-items-center" style={{ color: 'var(--paper)' }}>
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" />
              <rect x="14" y="5" width="4" height="14" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="7,5 19,12 7,19" />
            </svg>
          )}
        </span>
      </button>
    </>
  )
}

/* ─── MAIN APP ───────────────────────────────────────── */
export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [copyText, setCopyText] = useState('COPY')
  const [lens, setLens] = useState(() => new URLSearchParams(window.location.search).get('for') === 'product' ? 'product' : 'tech')
  const L = LENS[lens]
  const loopPathRef  = useRef(null)
  const loopTracerRef = useRef(null)
  const aboutRef     = useRef(null)
  const cardRef      = useRef(null)
  const textRef      = useRef(null)
  const aboutTextContainerRef = useRef(null)
  const aboutTextWrapperRef = useRef(null)
  const badgesRef    = useRef([])
  const loopRef      = useRef(null)

  /* Lenis smooth scroll */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({
      duration: 2.1,
      easing: (r) => (r === 1 ? 1 : 1 - Math.pow(2, -12 * r)),
      smoothWheel: true,
      wheelMultiplier: 1.15,
      lerp: 0.08,
      syncTouch: true,
      touchMultiplier: 1.4
    });
    
    function raf(time) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    
    const rafId = requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
    
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    }
  }, []);

  /* After preloader → animate hero */
  useEffect(() => {
    if(!loaded) return
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set('.h-line', { yPercent: 105 })
      gsap.set('.h-bio > *', { y: 16, opacity: 0 })
      gsap.set('.h-scroll', { opacity: 0 })

      const tl = gsap.timeline({ defaults:{ease:'expo.out'} })
      tl.to('.h-line', {yPercent:0, duration:1.2, stagger:0.08})
        .to('.h-bio > *', {y:0, opacity:1, duration:0.8, stagger:0.07}, '-=0.6')
        .to('.h-scroll', {opacity:1, duration:0.6}, '-=0.3')
    })
    return () => ctx.revert()
  }, [loaded])

  /* Tiles */
  useEffect(() => {
    if(!loaded) return
    const ctx = gsap.context(() => {
      gsap.from('.tile', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: { each: 0.06, grid: 'auto', from: 'start' },
        scrollTrigger: { trigger: '#work', start: 'top 70%' }
      })
      gsap.from('.works-head > *', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.05,
        scrollTrigger: { trigger: '#work', start: 'top 80%' }
      })
    })
    return () => ctx.revert()
  }, [loaded])

  /* About pinned + badges */
  useEffect(() => {
    if (!loaded || !aboutRef.current) return;
    const ctx = gsap.context(() => {
      const reveals = textRef.current?.querySelectorAll('.nb-reveal');
      const letters = textRef.current?.querySelectorAll('.nb-letter');
      const badges = badgesRef.current?.filter(Boolean);
      
      gsap.set(reveals, { y: 44, opacity: 0 });
      gsap.set(letters, { yPercent: 110, opacity: 0 });
      gsap.set(badges, { x: 0, y: 0, scale: 0, opacity: 0, rotation: 0 });
      
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.8}`,
          pin: true,
          anticipatePin: 0.5,
          invalidateOnRefresh: true,
          scrub: 0.6
        }
      });
      
      if (cardRef.current) {
        tl.fromTo(cardRef.current, { scale: 0.96 }, { scale: 1, duration: 0.12 }, 0.02);
      }
      if (letters?.length) {
        tl.to(letters, { yPercent: 0, opacity: 1, ease: 'power3.out', duration: 0.22, stagger: 0.04 }, 0.06);
      }
      if (reveals?.length) {
        tl.to(reveals, { y: 0, opacity: 1, ease: 'power3.out', duration: 0.22, stagger: 0.04 }, 0.14);
      }
      
      const containerHeight = aboutTextContainerRef.current?.offsetHeight || 0;
      const wrapperHeight = aboutTextWrapperRef.current?.offsetHeight || 0;
      const scrollDiff = Math.max(0, wrapperHeight - containerHeight);
      
      if (scrollDiff > 0 && aboutTextWrapperRef.current) {
        tl.to(aboutTextWrapperRef.current, {
          y: -scrollDiff,
          duration: 0.40,
          ease: 'none'
        }, 0.55);
      }
      
      badges?.forEach((b, i) => {
        const dataX = parseFloat(b.dataset.x || 0);
        const dataY = parseFloat(b.dataset.y || 0);
        const dataRot = parseFloat(b.dataset.rot || 0);
        tl.to(b, {
          x: dataX,
          y: dataY,
          rotation: dataRot,
          scale: 1,
          opacity: 1,
          ease: 'back.out(1.5)',
          duration: 0.4
        }, 0.46 + i * 0.05);
      });
    }, aboutRef);
    
    return () => ctx.revert();
  }, [loaded]);

  /* Loop path */
  useEffect(() => {
    if (!loaded || !loopPathRef.current || !loopRef.current) return
    const ctx = gsap.context(() => {
      const path = loopPathRef.current
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      gsap.set('.loop-node', { scale: 0, opacity: 0, transformOrigin: '50% 50%' })
      gsap.set('.loop-title', { y: 16, opacity: 0 })
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: loopRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 1.2}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true
        }
      })
      
      tl.to('.loop-title', { y: 0, opacity: 1, duration: 0.1, ease: 'power2.out' }, 0)
        .to(path, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        
      const nodes = [
        { id: 'notice', t: 0.1 },
        { id: 'build', t: 0.3 },
        { id: 'research', t: 0.55 },
        { id: 'ship', t: 0.78 },
        { id: 'loop2', t: 0.95 }
      ]
      nodes.forEach(n => {
        tl.to(`.loop-node[data-id="${n.id}"]`, { scale: 1, opacity: 1, duration: 0.06, ease: 'back.out(2)' }, n.t)
      })
      
      const obj = { p: 0 }
      tl.to(obj, {
        p: 1,
        ease: 'none',
        duration: 1,
        onUpdate: () => {
          if (!loopTracerRef.current) return
          const pt = path.getPointAtLength(obj.p * len)
          loopTracerRef.current.setAttribute('cx', pt.x)
          loopTracerRef.current.setAttribute('cy', pt.y)
        }
      }, 0)
    })
    return () => ctx.revert()
  }, [loaded])

  /* Refresh ScrollTrigger after layout stabilizes */
  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    return () => clearTimeout(timer);
  }, [loaded]);

  /* Scroll reveal */
  useEffect(() => {
    if (!loaded) return
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [loaded])

  /* Contact animation */
  useEffect(() => {
    if (!loaded) return
    const ctx = gsap.context(() => {
      gsap.from('.c-line', {
        yPercent: 105,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '#contact', start: 'top 75%' }
      })
      gsap.from('.c-meta > *', {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.05,
        scrollTrigger: { trigger: '#contact', start: 'top 70%' }
      })
    })
    return () => ctx.revert()
  }, [loaded])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('ruvaifa99@gmail.com') } catch(e){}
    setCopyText('COPIED!'); setTimeout(()=>setCopyText('COPY'),1800)
  }

  return (
    <>
      {!loaded && <Preloader onDone={()=>setLoaded(true)} />}
      {loaded && <>
        <Cursor />
        <Squiggles />

        {/* FIXED HEADER */}
        <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
          <div className="gutter flex items-center justify-between py-5 text-paper">
            <a href="#top" className="font-display text-[20px] leading-none tracking-tighter" data-hover>MR</a>
            <Clock />
          </div>
        </header>

        <main className="w-full">

          {/* ── HERO ── */}
          <section id="top" className="relative min-h-[100svh] gutter pt-28 pb-12">
            <div className="mt-12 flex items-start justify-between gap-6">
              <div className="flex-1 shrink-0 min-w-0">
                <div className="overflow-hidden">
                  <div className="h-line font-display text-[clamp(48px,14.5vw,290px)] leading-[0.92] pr-6">MOHAMMAD</div>
                </div>
                <div className="overflow-hidden -mt-[0.08em]">
                  <div className="h-line font-display text-[clamp(48px,14.5vw,290px)] leading-[0.92] text-primary uppercase pr-6">RUVAIFA</div>
                </div>
              </div>
              <div className="flex flex-col items-end shrink-0 min-w-0">
                <div className="overflow-hidden">
                  <div className="h-line font-display text-[clamp(48px,14.5vw,290px)] leading-[0.92]">20</div>
                </div>
                <div className="overflow-hidden -mt-[0.08em]">
                  <div className="h-line font-display text-[clamp(48px,14.5vw,290px)] leading-[0.92] text-primary">Y/O</div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap items-end justify-between gap-10">
              <div className="h-bio max-w-[620px] font-mono text-[13px] leading-[1.6] text-paper/85 space-y-4">
                <div>
                  <div role="group" aria-label="View portfolio as" className="inline-flex items-stretch border border-paper/40 font-mono text-[12px] tracking-[0.18em] uppercase">
                    <span className="flex items-center gap-2 px-4 text-paper/60 border-r border-paper/40">
                      <span className="text-signal animate-pulse">●</span>VIEW AS
                    </span>
                    {Object.entries(LENS).map(([k, v]) => (
                      <button key={k} type="button" data-hover aria-pressed={lens === k} onClick={() => setLens(k)}
                        className={`px-5 py-3 transition-colors ${lens === k ? 'bg-primary text-paper' : 'text-paper/80 hover:bg-paper/10 hover:text-paper'}`}>
                        {v.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 font-mono text-[11px] text-paper/45">// hiring for engineering or product? switch — the résumé switches too.</div>
                </div>
                {L.bio.map((lines, i) => (
                  <p key={lens + i}>
                    {lines.map((l, j) => <span key={j}>{l}{j < lines.length - 1 && <br/>}</span>)}
                  </p>
                ))}
                <p>
                  I'm from Lucknow. I'm doing a BS in EECS at IISER Bhopal.<br/>
                  I have a published paper, multiple hackathon podiums,<br/>
                  and I still can't explain any of it.
                </p>
                <p>
                  I'm curious to a fault, sometimes extroverted,<br/>
                  and I've never once regretted staying up to ship something.
                </p>
                
                <div className="flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-paper/60 pt-2">
                  {L.chips.map(s=>(
                    <span key={s} className="border border-paper/20 px-2 py-1">{s}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 flex-wrap">
                  <a href={L.cv} target="_blank" rel="noreferrer" data-hover className="font-mono text-[11px] tracking-[0.14em] uppercase border border-primary bg-primary text-paper hover:bg-transparent px-4 py-2 transition-colors">Résumé ↓</a>
                  <a href="mailto:ruvaifa99@gmail.com" data-hover className="font-mono text-[11px] tracking-[0.14em] uppercase border border-paper/30 hover:border-paper px-4 py-2 transition-colors">Email</a>
                  <a href="https://github.com/Ruvaifa" target="_blank" rel="noreferrer" data-hover className="font-mono text-[11px] tracking-[0.14em] uppercase border border-paper/30 hover:border-paper px-4 py-2 transition-colors">GitHub</a>
                  <a href="https://www.linkedin.com/in/ruvaifa-mohammad-a5648a300" target="_blank" rel="noreferrer" data-hover className="font-mono text-[11px] tracking-[0.14em] uppercase border border-paper/30 hover:border-paper px-4 py-2 transition-colors">LinkedIn</a>
                  <a href="https://crukx.dev" target="_blank" rel="noreferrer" data-hover className="font-mono text-[11px] tracking-[0.14em] uppercase border border-paper/30 hover:border-paper px-4 py-2 transition-colors">crukx.dev</a>
                </div>
              </div>
              <div className="h-scroll font-mono text-[10px] tracking-[0.22em] uppercase text-paper/40 flex items-center gap-3">
                <span className="w-12 h-px bg-paper/30"/>
                <span>SCROLL · (TRUST)</span>
              </div>
            </div>
          </section>

          {/* ── ABOUT ── */}
          <section id="about" ref={aboutRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center gutter">
            <div className="relative w-full max-w-[1240px]" id="about-container">
              {/* Floating badges */}
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                {BADGES.map((b, i) => (
                  <div
                    key={b.label}
                    ref={(el) => (badgesRef.current[i] = el)}
                    className="absolute flex items-center gap-2 rounded-full px-4 py-2 will-change-transform"
                    style={{
                      background: 'var(--ink)',
                      color: 'var(--paper)',
                      border: '1px solid rgba(226,208,168,0.3)',
                      boxShadow: '4px 6px 0 0 rgba(0,0,0,0.5)',
                    }}
                    data-x={b.dx}
                    data-y={b.dy}
                    data-rot={b.rot}
                  >
                    <span className="text-[18px] leading-none">{b.emoji}</span>
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase font-medium">{b.label}</span>
                  </div>
                ))}
              </div>

              {/* About Card */}
              <div
                ref={cardRef}
                className="nb-card relative z-10 rounded-[18px] overflow-hidden will-change-transform"
                style={{ background: 'var(--paper)', color: 'var(--ink)' }}
              >
                <div className="pointer-events-none absolute inset-3 rounded-[12px]" style={{ border: '1px solid rgba(15,14,12,0.18)' }} />
                
                <div className="grid md:grid-cols-[42%_58%]">
                  {/* Left Column (Photo) */}
                  <div className="relative p-6 md:p-8 flex">
                    <div
                      className="relative w-full overflow-hidden rounded-[8px]"
                      style={{
                        border: '1px solid rgba(15,14,12,0.55)',
                        boxShadow: '6px 6px 0 0 rgba(15,14,12,0.85)'
                      }}
                    >
                      <img
                        src="/ruvaifa.png"
                        alt="Mohammad Ruvaifa"
                        className="w-full h-full object-cover"
                        style={{ aspectRatio: '4/5', filter: 'contrast(1.05) grayscale(1)' }}
                      />
                      <span
                        className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-6 rotate-[-3deg]"
                        style={{
                          background: 'rgba(230,62,33,0.18)',
                          border: '1px solid rgba(230,62,33,0.4)'
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Right Column (Text Content) */}
                  <div className="relative p-6 md:p-8 flex flex-col justify-between md:border-l border-ink/15">
                    <div ref={textRef} className="space-y-6">
                      <div className="chapter-num">// chapter 01</div>
                      <h3 className="font-display text-[clamp(40px,6vw,82px)] leading-[0.85] uppercase tracking-tight">
                        {"ABOUT ME".split("").map((char, idx) => (
                          <span key={idx} className="nb-letter inline-block">{char === ' ' ? '\u00A0' : char}</span>
                        ))}
                      </h3>
                      <div ref={aboutTextContainerRef} className="relative overflow-hidden h-[340px] md:h-[420px]">
                        <div ref={aboutTextWrapperRef} className="space-y-4">
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I'm Mohammad Ruvaifa — an undergrad at IISER Bhopal who apparently didn't get the memo that you're supposed to graduate before building companies.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I co-founded Crukx, a B2B AI infrastructure startup, as COO. We ran 100+ customer discovery calls, pivoted three times — LLM hallucination detection, a release gate for AI agents, then model compression with verified behavioral equivalence (62% less memory, 2.4x throughput) — raised $25K in angel funding, ranked #45 of 866 on Product Hunt, and onboarded 28 beta testers including NVIDIA and Microsoft engineers. We've since closed it. I did a lot of those calls while preparing for exams. I don't recommend it, but I'd do it again.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            At ParkQ I was the sole backend engineer — I built the real-time location and chat backend in Go and PostgreSQL from scratch. 2,000 concurrent users in load tests, 10K+ location writes per second, zero lost updates, Docker on AWS. When something breaks at 2am, there's nobody else to call. That taught me more about systems than any course has.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            Most recently, at Ayviam, I worked both sides of the table: architecting a 3-phase recommendation engine for a new short-video platform (and the KPIs and A/B plan to measure it), then handing the studio's CTOs 7 go-to-market strategies, a Meta Ads plan and an SEO/GEO playbook. I like building the thing, and I like figuring out who it's for.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I also did a research internship at UiT, The Arctic University of Norway, published a paper in Elsevier's ARRAY Journal (R²=0.87, if you care about that sort of thing), and won a merit scholarship. The core finding was that boring, careful data preprocessing beats flashy architecture every time. I think about that outside of ML too.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            At IISER-B's Sixth Sense Lab, I wrote control software for an indigenous electro-lithography system — micron-scale chip patterning, SMU feedback loops, drivers written from raw serial bytecode, and a protocol fix that made patterning 15x faster. It was the first time I wrote code that touched physical matter. That felt different.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I run the EECS Club at IISER Bhopal and have mentored 26,000+ students on YouTube via BeingIITian with friends. I'm not sure when I sleep. I've been asked.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I've placed at hackathons across IIT Guwahati, Atlassian/Williams Racing, VibeHack 2.0 — not because I'm the smartest person in the room, but because I stay until the thing works.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            Outside of shipping things, I read — usually classic novels, though somewhere between Crukx and ParkQ I lost the thread of whatever I was halfway through. I keep meaning to go back.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I play Valorant. I play badminton. I do both considerably worse when I haven't slept, which is often.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            My favourite thing about IISER Bhopal is that the campus is large enough that a late night walk with friends can quietly become several kilometres before anyone notices. We notice around 2am when we have to walk back. I don't regret any of those walks.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            I like meeting people. I like visiting places. I am, probably to a concerning degree, energised by new conversations rather than drained by them. If you've read this far, you probably are too. That's a good sign for both of us.
                          </p>
                          <p className="nb-reveal font-mono text-[clamp(13px,1.1vw,15px)] leading-[1.6] text-ink/75">
                            If that's interesting to you — my email is at the bottom.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between border-t border-ink/10 pt-4 mt-8 md:mt-0">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-muted">LOCATED: INDIA</span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-muted">STATUS: BUILDING</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── EXPERIENCE & PROJECTS CARDS ── */}
          <section id="work" className="relative gutter py-[10vh]">
            {/* Experience Row */}
            <div className="works-head flex flex-wrap items-end justify-between gap-6 mb-6">
              <div className="section-label"><span className="mono-dot text-primary">●</span>EXPERIENCE</div>
              <div className="section-label"><span>08 ROLES</span></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-paper/10 border border-paper/10 mb-16">
              {EXPERIENCE.map(p=>(
                <a key={p.id} href={p.href} target={p.href.startsWith('http')?'_blank':undefined} rel="noreferrer"
                  className="tile group" style={p.style||{}} data-hover>
                  <span className="tile-idx">{p.id}</span>
                  <span className="tile-title text-[clamp(22px,2.5vw,42px)] leading-none">{p.name}</span>
                  <div className="tile-meta"><span>{p.sub1}</span><span>{p.sub2}</span></div>
                </a>
              ))}
            </div>

            {/* Projects Row */}
            <div className="works-head flex flex-wrap items-end justify-between gap-6 mb-6">
              <div className="section-label"><span className="mono-dot text-primary">●</span>PROJECTS & HACKATHONS</div>
              <div className="section-label"><span>08 SHIPPED</span></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-paper/10 border border-paper/10">
              {PROJECTS.map(p=>(
                <a key={p.id} href={p.href} target={p.href.startsWith('http')?'_blank':undefined} rel="noreferrer"
                  className="tile group" style={p.style||{}} data-hover>
                  <span className="tile-idx">{p.id}</span>
                  <span className="tile-title text-[clamp(22px,2.5vw,42px)] leading-none">{p.name}</span>
                  <div className="tile-meta"><span>{p.sub1}</span><span>{p.sub2}</span></div>
                </a>
              ))}
            </div>
          </section>

          {/* ── SONG ── */}
          <Song />

          {/* ── RESEARCH ── */}
          <section id="research" className="relative gutter py-[10vh]">
            <div className="section-label mb-8">// RESEARCH & PUBLICATIONS</div>
            <div className="reveal d1 p-8 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-6 items-start border border-paper/15 bg-paper/5 hover:border-primary/50 transition-all duration-300 rounded-[6px]">
              <div className="px-4 py-3 bg-paper/10 border border-paper/10 text-center rounded-[4px] shrink-0">
                <div className="font-mono text-[8px] tracking-[0.15em] uppercase text-paper/40 mb-1">Published</div>
                <div className="font-display text-[24px] text-primary leading-none">ARRAY</div>
                <div className="font-mono text-[8px] text-paper/40 mt-2">Elsevier ● 2026</div>
              </div>
              <div>
                <div className="font-mono text-[11px] text-paper/40 mb-2">Mohammad Ruvaifa, Pragyan Banerjee, Anowarul Habib ● DOI: 10.1016/j.array.2026.100919</div>
                <h4 className="font-mono text-[16px] text-white font-semibold leading-snug mb-3">
                  Evaluating the impact of data preprocessing on deep neural architectures for RUL estimation of turbofan engines
                </h4>
                <p className="font-mono text-[13px] leading-[1.6] text-paper/70 mb-4">
                  Systematic evaluation of 8 deep learning architectures (LSTM, CNN-LSTM, Transformer, attention hybrids) on NASA C-MAPSS.
                  Introduced quantitative sensor screening via variance, monotonicity & SNR.{' '}
                  <strong className="text-primary font-medium">Key finding: a well-preprocessed vanilla LSTM (R²=0.87, RMSE=14.62) outperformed every complex architecture.</strong>
                </p>
                <a href="https://doi.org/10.1016/j.array.2026.100919" target="_blank" rel="noreferrer" data-hover
                  className="font-mono text-[11px] text-primary tracking-[0.08em] uppercase hover:underline inline-flex items-center gap-1">
                  Read Paper ↗
                </a>
              </div>
            </div>
          </section>

          {/* ── WINS ── */}
          <section id="wins" className="relative gutter py-[10vh]">
            <div className="section-label mb-8">// WINS & RECOGNITION</div>
            <div className="space-y-1 divide-y divide-paper/10 border-y border-paper/10">
              {WINS.map(w=>(
                <div key={w.name} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:pl-2 transition-all duration-300">
                  <div className="flex items-baseline gap-4">
                    <div className="font-display text-[18px] text-primary italic font-normal">{w.place}</div>
                    <div className="font-mono text-[13px] text-white">{w.name}</div>
                  </div>
                  <div className="font-mono text-[10px] text-paper/40">{w.meta}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ── TERMINAL ── */}
          <section id="terminal-sec" className="relative gutter py-[12vh]">
            <div className="mb-8">
              <div className="section-label mb-3">// INTERACTIVE SHELL</div>
              <p className="max-w-[460px] font-mono text-[11px] text-paper/50">Query the local system. Type commands or click the helper buttons.</p>
            </div>
            <div className="mx-auto max-w-[920px]">
              <Terminal />
              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-paper/55">
                <span>TRY:</span>
                {['?','story','building','research','message','contact'].map(cmd=>(
                  <button key={cmd} type="button" data-hover
                    className="px-3 py-1 border border-paper/20 text-paper/75 hover:text-white hover:border-paper transition-colors duration-300"
                    onClick={() => window.dispatchEvent(new CustomEvent('__terminal_cmd__', { detail: cmd }))}>
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ── COUNTERWEIGHT ── */}
          <Counterweight />

          {/* ── THE LOOP ── */}
          <section id="loop" ref={loopRef} className="relative bg-paper w-full h-screen overflow-hidden flex flex-col items-center justify-center">
            <div className="loop-title font-mono text-[11px] tracking-[0.32em] uppercase mb-6" style={{color:'rgba(15,14,12,0.55)'}}>
              THE LOOP ● HOW I ACTUALLY BUILD
            </div>
            <div className="relative w-[94%] max-w-[1400px] aspect-[16/7]">
              <svg viewBox="0 0 1600 700" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                <path ref={loopPathRef} d="M 180 360 C 320 360,380 250,540 250 S 760 460,900 460 S 1140 220,1280 220 S 1500 360,1520 360"
                  fill="none" stroke="var(--ink)" strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round"/>
                {[
                  {id:'notice',x:220,y:360,l1:'NOTICE',l2:'A GAP',fill:'var(--paper)',stroke:'var(--ink)',tc:'var(--ink)'},
                  {id:'build', x:540,y:250,l1:'TALK',  l2:'FIRST',fill:'var(--paper)',stroke:'var(--ink)',tc:'var(--ink)'},
                  {id:'research',x:900,y:460,l1:'BUILD', l2:'FAST', fill:'var(--primary)',stroke:'var(--primary)',tc:'var(--paper)'},
                  {id:'ship',  x:1280,y:220,l1:'SURVIVE',l2:'PROD', fill:'var(--paper)',stroke:'var(--ink)',tc:'var(--ink)'},
                  {id:'loop2', x:1500,y:350,l1:'LOOP',  l2:'AGAIN',fill:'rgba(80,70,55,0.18)',stroke:'rgba(15,14,12,0.45)',tc:'rgba(15,14,12,0.55)'},
                ].map(n=>(
                  <g key={n.id} className="loop-node" data-id={n.id} transform={`translate(${n.x} ${n.y})`}>
                    <circle r="46" fill={n.fill} stroke={n.stroke} strokeWidth="1.4"/>
                    <text x="0" y="-3" textAnchor="middle" fontFamily="monospace" fontSize="11" letterSpacing="1.2" fill={n.tc} fontWeight="500">{n.l1}</text>
                    <text x="0" y="11" textAnchor="middle" fontFamily="monospace" fontSize="11" letterSpacing="1.2" fill={n.tc} fontWeight="500">{n.l2}</text>
                  </g>
                ))}
                <circle ref={loopTracerRef} cx="180" cy="360" r="7" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1"/>
              </svg>
            </div>
          </section>

          {/* ── CONTACT ── */}
          <section id="contact" className="section-dark relative gutter pt-[18vh] pb-[10vh]">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-8">
                <div className="font-mono text-[11px] tracking-[0.28em] uppercase text-ink/55 mb-6">EXCITED TO HEAR FROM YOU · Q? / 2026</div>
                <div className="overflow-hidden pb-[0.1em]">
                  <div className="c-line font-display text-[clamp(54px,9vw,150px)] leading-[0.9]">LET'S</div>
                </div>
                <div className="overflow-hidden pb-[0.1em]">
                  <div className="c-line font-display text-[clamp(54px,9vw,150px)] leading-[0.9]">MAKE</div>
                </div>
                <div style={{ overflow: 'hidden', paddingBottom: '0.35em', marginBottom: '-0.15em' }}>
                  <div className="c-line font-display text-[clamp(54px,9vw,150px)]" style={{ lineHeight: 1.25, paddingBottom: '0.25em' }}>
                    <span style={{ color: 'var(--primary)' }}>SOMETHING</span>{' '}
                    <span className="italic-fraunces normal-case font-normal inline-block ml-3 md:ml-6" style={{ transform: 'translateY(-0.06em)' }}>happen.</span>
                  </div>
                </div>
                <div className="mt-12 flex flex-col sm:flex-row gap-6 sm:items-center">
                  <button
                    onClick={copyEmail}
                    data-hover
                    className="magnetic mt-10 inline-flex items-center gap-3 text-ink border border-ink/40 hover:border-ink px-6 py-4 rounded-full font-mono text-[12px] tracking-[0.22em] uppercase"
                  >
                    <span style={{ color: 'var(--signal)' }}>●</span>
                    {copyText === 'COPIED!' ? 'COPIED TO CLIPBOARD' : 'RUVAIFA99@GMAIL.COM'}
                    <span aria-hidden="true">{copyText === 'COPIED!' ? '✓' : '↗'}</span>
                  </button>
                </div>
              </div>
              
              <div className="col-span-12 md:col-span-4 c-meta flex flex-col gap-8 md:pl-8 md:border-l border-ink/20 self-stretch md:pt-4">
                <div>
                  <div className="section-label text-ink/55 mb-2">LOCATION</div>
                  <div className="font-display text-[28px] leading-none">BHOPAL, INDIA</div>
                  <div className="font-mono text-[11px] text-ink/60 mt-1">23.25°N · 77.41°E</div>
                  <div className="mt-4" style={{ maxWidth: 200 }}>
                    <Globe />
                  </div>
                  <div className="mt-8">
                    <div className="section-label text-ink/55 mb-3">CHANNELS</div>
                    <ul className="font-mono text-[13px] tracking-[0.1em] uppercase space-y-1.5">
                      <li>
                        <a href="https://github.com/Ruvaifa" target="_blank" rel="noreferrer" data-hover className="hover:text-primary">
                          Github ↗
                        </a>
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/in/ruvaifa-mohammad-a5648a300" target="_blank" rel="noreferrer" data-hover className="hover:text-primary">
                          Linkedin ↗
                        </a>
                      </li>
                      <li>
                        <a href="https://x.com/ruvaifa99" target="_blank" rel="noreferrer" data-hover className="hover:text-primary">
                          X (Twitter) ↗
                        </a>
                      </li>
                      <li>
                        <a href="/resume/Ruvaifa_CV_SDE.pdf" target="_blank" rel="noreferrer" data-hover className="hover:text-primary">
                          Résumé · SWE ↗
                        </a>
                      </li>
                      <li>
                        <a href="/resume/Ruvaifa_CV_Product.pdf" target="_blank" rel="noreferrer" data-hover className="hover:text-primary">
                          Résumé · Product ↗
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div>
                  <div className="section-label text-ink/55 mb-2">Currently open to</div>
                  <p className="font-mono text-[13px] leading-relaxed text-ink/85">
                    ● {L.openTo}
                  </p>
                </div>
                <div className="border-t border-ink/10 pt-4">
                  <div className="section-label text-ink/55 mb-2">Response Time</div>
                  <p className="font-mono text-[13px] text-ink/85">I respond to emails in 24 hours. Let's arrange a call!</p>
                </div>
              </div>
            </div>
          </section>

          {/* ── FOOTER ── */}
          <footer className="border-t border-ink/10 py-8 gutter flex flex-col sm:flex-row justify-between items-center bg-paper text-ink">
            <div className="font-mono text-[9px] tracking-[0.08em] text-muted">© 2026 MOHAMMAD RUVAIFA</div>
            <div className="font-mono text-[9px] tracking-[0.08em] text-muted mt-2 sm:mt-0 uppercase flex flex-col sm:flex-row sm:items-center gap-1.5 text-center sm:text-right">
              <span>IISER Bhopal ● ruvaifa.site ● github.com/Ruvaifa</span>
              <span className="opacity-60 sm:before:content-['●'] sm:before:mr-1.5 normal-case">Inspiration: <a href="https://matthewnpark.com/" target="_blank" rel="noreferrer" data-hover className="underline hover:text-primary transition-colors">matthewnpark.com</a></span>
            </div>
          </footer>

        </main>
        
        {/* AUDIO PLAYER */}
        <AudioControl />
      </>}
    </>
  )
}
