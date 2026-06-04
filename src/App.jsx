import React, { useState, useEffect } from 'react';
import {
  Calendar, MapPin, ExternalLink, ChevronRight, Terminal, Cpu,
  ShieldAlert, Zap, Globe, Users, BookOpen, Leaf, Sprout, Wind,
  Droplets, TreePine, Activity, Eye, Play, Sparkles, X, Phone, Trophy,
  RefreshCw, BarChart3, AlertTriangle, CheckCircle, Flame, ArrowUpRight,
  Smile, Heart, Check
} from 'lucide-react';

import siteLogo from './assets/logo.png';
import portfolioImg from './assets/portfolio.jpeg';
import shadowprotocol from './assets/shadowprotocol.jpeg';
import pitchpulse from './assets/pitchpulse.jpeg';
import mememania from './assets/mememania.jpeg';
import circuitrush from './assets/circuitrush.jpeg';
import webinar1 from './assets/webinar1.jpeg';
import webinar2 from './assets/webinar2.jpeg';
import unstopLogo from './assets/unstop-logo.png';
import truScholarLogo from './assets/truscholar-logo.png';
import './App.css';

// ---------------------------------------------------------------------------
// AMBIENT BIOLUMINESCENT GRADIENT BACKGROUND
// ---------------------------------------------------------------------------
function PremiumEcoBackground() {
  const [spores, setSpores] = useState([]);

  useEffect(() => {
    const colors = ['#34d399', '#f59e0b', '#f472b6', '#38bdf8'];

    const newSpores = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${Math.random() * 18 + 12}s`,
      delay: `${Math.random() * 6}s`,
      size: Math.random() * 5 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      glow: Math.random() * 10 + 4
    }));
    setSpores(newSpores);
  }, []);

  return (
    <div className="eco-background-container">
      <div className="bg-gradient-top-right"></div>
      <div className="bg-gradient-bottom-left"></div>
      <div className="bg-gradient-center"></div>
      <div className="bg-eco-grid"></div>

      {spores.map((s) => (
        <div
          key={s.id}
          className="floating-spore"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.glow}px ${s.color}`,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// MAIN APPLICATION COMPONENT
// ---------------------------------------------------------------------------
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const UNSTOP_LINK = "https://unstop.com/college-fests/ieee-prism-26-institute-of-electrical-and-electronics-engineers-ieee-469313";

  return (
    <div className="app-root">
      <PremiumEcoBackground />

      <div className="app-content-layer">
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-inner">
              <div className="logo-group" onClick={() => setActiveTab('home')}>
                <div className="logo-icon-wrapper" style={{ padding: '0', overflow: 'hidden', background: 'transparent', border: 'none', boxShadow: 'none' }}>
                  <img src={siteLogo} alt="PRISM Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div className="logo-text-group">
                  <h1 className="logo-title">P.R.I.S.M.</h1>
                  <p className="logo-subtitle">IEEE VSSUT SB</p>
                </div>
              </div>

              <div className="nav-links-desktop">
                <button onClick={() => setActiveTab('home')} className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}>Home</button>
                <button onClick={() => setActiveTab('events')} className={`nav-link ${activeTab === 'events' ? 'active' : ''}`}>Events</button>
                <button onClick={() => setActiveTab('about')} className={`nav-link ${activeTab === 'about' ? 'active' : ''}`}>About Us</button>

                <a href={UNSTOP_LINK} target="_blank" rel="noopener noreferrer" className="nav-register-btn">
                  Register Portal <ArrowUpRight className="icon-small" />
                </a>
              </div>

              {/* Mobile View Indicators */}
              <div className="nav-links-mobile">
                <button onClick={() => setActiveTab('events')} className="nav-link-mobile">EVENTS</button>
                <button onClick={() => setActiveTab('about')} className="nav-link-mobile">ABOUT</button>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Routing */}
        <main className="main-content">
          {activeTab === 'home' && <HomeTab unstopLink={UNSTOP_LINK} setTab={setActiveTab} onOpenBrief={(evId) => setSelectedEvent(evId)} />}
          {activeTab === 'events' && <EventsTab onOpenBrief={(evId) => setSelectedEvent(evId)} />}
          {activeTab === 'about' && <AboutTab />}
        </main>

        {/* Global Briefing Drawer */}
        {selectedEvent && (
          <BriefingDrawer eventId={selectedEvent} onClose={() => setSelectedEvent(null)} />
        )}

        {/* Architectural Footer */}
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-grid">
              <div className="footer-col-main">
                <div className="footer-brand">
                  <div className="footer-brand-icon">
                    <TreePine className="icon-medium" />
                  </div>
                  <h2 className="footer-brand-title">P.R.I.S.M. '26</h2>
                </div>
                <p className="footer-desc">
                  Protocol for Resource Integrity & Sustainable Monitoring. Empowering technological intelligence with natural structural integrity.
                </p>
              </div>
              <div className="footer-col-social">
                <h3 className="footer-heading">
                  <span className="footer-heading-dot"></span> Connect
                </h3>
                <ul className="footer-social-list">
                  <li><a href="https://www.instagram.com/ieeevssut/" target="_blank" rel="noopener noreferrer" className="footer-social-link"><ExternalLink className="icon-tiny" /> Instagram</a></li>
                  <li><a href="https://www.linkedin.com/company/ieee-vssut-burla-student-branch/" target="_blank" rel="noopener noreferrer" className="footer-social-link"><ExternalLink className="icon-tiny" /> LinkedIn</a></li>
                </ul>
              </div>
              <div className="footer-col-partners">
                <h3 className="footer-heading">
                  <span className="footer-heading-dot"></span> Summit Alliances
                </h3>
                <div className="footer-partner-list">
                  <p className="footer-partner-card">Host Engine: <span>Unstop</span></p>
                  <p className="footer-partner-card">Credentials Partner: <span>TruScholar</span></p>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p className="footer-copyright">© 2026 IEEE VSSUT Student Branch. Architectural design for sustainable telemetry.</p>
              <p className="footer-location">
                <MapPin className="icon-tiny" /> VSSUT Burla, Odisha
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TAB COMPONENT - HOME
// ---------------------------------------------------------------------------
function HomeTab({ unstopLink, setTab, onOpenBrief }) {
  const [plantedSeeds, setPlantedSeeds] = useState([]);

  const handleBannerClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const types = ['sprout', 'flower', 'leaf'];
    const selectedType = types[Math.floor(Math.random() * types.length)];
    const seedId = Date.now() + Math.random();

    const newSeed = {
      id: seedId,
      x,
      y,
      type: selectedType,
      scale: Math.random() * 0.4 + 0.8
    };

    setPlantedSeeds(prev => [...prev, newSeed]);

    setTimeout(() => {
      setPlantedSeeds(prev => prev.filter(s => s.id !== seedId));
    }, 3000);
  };

  const spawnRandomSeed = () => {
    const seedId = Date.now() + Math.random();
    const newSeed = {
      id: seedId,
      x: Math.random() * 80 + 10 + '%',
      y: Math.random() * 60 + 20 + '%',
      type: ['sprout', 'flower', 'leaf'][Math.floor(Math.random() * 3)],
      scale: Math.random() * 0.4 + 0.8,
      isPercentage: true
    };
    setPlantedSeeds(prev => [...prev, newSeed]);
    setTimeout(() => {
      setPlantedSeeds(prev => prev.filter(s => s.id !== seedId));
    }, 3000);
  };

  return (
    <div className="tab-container home-tab">
      {/* Interactive Hero banner representing the "Digital Garden" */}
      <div onClick={handleBannerClick} className="hero-banner" title="Click anywhere inside the banner to plant a seed!">
        <div className="hero-hint">
          <Sparkles className="icon-tiny animate-pulse" /> Click to Plant
        </div>

        {/* Render Planted Seeds */}
        {plantedSeeds.map((s) => (
          <div
            key={s.id}
            className="planted-seed"
            style={{
              left: s.isPercentage ? s.x : `${s.x}px`,
              top: s.isPercentage ? s.y : `${s.y}px`,
              transform: `scale(${s.scale})`
            }}
          >
            <div className="seed-icon-wrapper">
              {s.type === 'sprout' && <Sprout className="seed-icon sprout-icon" />}
              {s.type === 'flower' && <Smile className="seed-icon flower-icon" />}
              {s.type === 'leaf' && <Leaf className="seed-icon leaf-icon" />}
            </div>
          </div>
        ))}

        <div className="hero-content">
          <div className="hero-tag">
            <Sprout className="icon-small" /> Environment Week 2026
          </div>

          <h1 className="hero-title">
            The Ecological <span className="hero-title-highlight">Intelligence.</span>
          </h1>

          <p className="hero-desc">
            An elite structural engineering and telemetry symposium merging high-tech automation with strict <span className="text-highlight">ecological accountability</span>.
          </p>

          <div className="hero-actions">
            <a href={unstopLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Access Unstop Portal <ArrowUpRight className="icon-small" />
            </a>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                spawnRandomSeed();
              }}
              className="btn-secondary"
            >
              Plant a Seed <Sparkles className="icon-small" />
            </button>
          </div>
        </div>
      </div>

      {/* Flags / Cards Grid */}
      <div className="stats-section">
        <div className="stats-grid">
          <StatCard title="Shadow Protocol" desc="Decoupling modified hardware signals & forensic logs." linkId="shadow" onOpen={onOpenBrief} icon={<ShieldAlert className="stat-icon icon-blue" />} themeClass="theme-blue" />
          <StatCard title="Pitch Pulse" desc="Validating high-integrity green venture capital models." linkId="pitch" onOpen={onOpenBrief} icon={<Users className="stat-icon icon-gold" />} themeClass="theme-gold" />
          <StatCard title="Circuit Rush" desc="Power optimization and smart resource bidding indices." linkId="circuit" onOpen={onOpenBrief} icon={<Cpu className="stat-icon icon-green" />} themeClass="theme-green" />
          <StatCard title="Meme Mania" desc="Deconstructing carbon washing claims through satire." linkId="meme" onOpen={onOpenBrief} icon={<Terminal className="stat-icon icon-pink" />} themeClass="theme-pink" />
        </div>
      </div>

      <div className="sponsors-section">
        <div className="section-header">
          <h2 className="section-title">Summit Alliances</h2>
          <p className="section-subtitle">Official sponsors powering P.R.I.S.M. '26</p>
        </div>

        <div className="sponsor-grid">
          <div className="sponsor-card sponsor-card-host" aria-label="Unstop logo">
            <span className="sponsor-tagline">Powered By</span>
            <div className="sponsor-logo-slot">
              <img src={unstopLogo} alt="Unstop Logo" />
            </div>
          </div>
          <div className="sponsor-card sponsor-card-partner" aria-label="TruScholar logo">
            <span className="sponsor-tagline">Official Credential Partner</span>
            <div className="sponsor-logo-slot">
              <img src={truScholarLogo} alt="TruScholar Logo" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Feature Spot Poster */}
      <div className="poster-section">
        {/* <h3 className="poster-section-title">P.R.I.S.M. '26 Showcase Poster Portfolio</h3> */}
        <div className="poster-wrapper">
          <ImageWithFallback src={portfolioImg} alt="IEEE PRISM Main Poster" fallbackText="IEEE PRISM '26 SUMMIT PORTFOLIO" />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TAB COMPONENT - EVENTS
// ---------------------------------------------------------------------------
function EventsTab({ onOpenBrief }) {
  const arenas = [
    {
      id: 'shadow',
      title: 'Shadow Protocol',
      tagline: 'Electronics Forensics Capture The Flag',
      ecoTag: 'Forensic Logic',
      image: shadowprotocol,
      themeColor: 'arena-theme-blue',
      unstop: 'https://unstop.com/hackathons/shadow-protocol-ctf-ieee-prism-2026-veer-surendra-sai-university-of-technology-vssut-odisha-1688642',
      desc: 'Analyze modified hardware signals, decrypt raw electrical telemetry ciphers, and trace environmental violations across 9 intricate layers of forensic data.'
    },
    {
      id: 'pitch',
      title: 'Pitch Pulse',
      tagline: 'Green Venture Capital Ideation Siege',
      ecoTag: 'Eco Ventures',
      image: pitchpulse,
      themeColor: 'arena-theme-gold',
      unstop: 'https://unstop.com/hackathons/pitch-pulse-ieee-prism-2026-veer-surendra-sai-university-of-technology-vssut-odisha-1688462',
      desc: 'Design technically viable, carbon-neutral startups. Pitch your portfolio stack and survive live, tactical cross-examination by venture experts.'
    },
    {
      id: 'circuit',
      title: 'Circuit Rush',
      tagline: 'Energy Optimized Grid Automation',
      ecoTag: 'Smart Grid Topology',
      image: circuitrush,
      themeColor: 'arena-theme-green',
      unstop: 'https://unstop.com/competitions/circuit-rush-ieee-prism-26-institute-of-electrical-and-electronics-engineers-ieee-1688748',
      desc: 'Bid on components live, construct zero-waste monitoring sensors within strict current consumption limits, and present your virtual schematic portfolio.'
    },
    {
      id: 'meme',
      title: 'Meme Mania',
      tagline: 'Climate Satire & Creative Advocacy',
      ecoTag: 'Advocacy Strategy',
      image: mememania,
      themeColor: 'arena-theme-pink',
      unstop: 'https://unstop.com/events/meme-mania-ieee-prism-26-veer-surendra-sai-university-of-technology-vssut-odisha-1688352',
      desc: 'Leverage technical humor and visual design parameters to target corporate greenwashing claims and defend your strategic campaign assets.'
    }
  ];

  const webinars = [
    {
      id: 'webinar1',
      title: 'Next-Generation Biosensor Technologies Using Embedded Systems',
      speaker: 'Dr. Jocelyn Villaverde',
      role: 'Vice Chair, IEEE Philippines Section',
      date: '6th June 2026, 9:30 AM IST',
      image: webinar1,
      link: 'https://unstop.com/workshops-webinars/next-generation-biosensor-technologies-using-embedded-and-intelligent-systems-ieee-prism-26-institute-1690193'
    },
    {
      id: 'webinar2',
      title: 'AI-Powered Autonomous Drone Swarms for Disaster Telemetry',
      speaker: 'Nícolas A. Marques & Beatriz F. Kobayashi',
      role: 'Executive Chair, IEEE UTFPR SB',
      date: '7th June 2026, 10:00 AM IST',
      image: webinar2,
      link: 'https://unstop.com/workshops-webinars/ai-powered-autonomous-drone-swarm-systems-for-environmental-damage-detection-ieee-prism-26-institute--1690196'
    }
  ];

  return (
    <div className="tab-container events-tab">
      <div className="section-header">
        <h2 className="section-title">Tactical Arenas</h2>
        <p className="section-subtitle">Environment Week Competitions</p>
        <p className="section-desc">Select a discipline below to inspect rulebooks and parameters, or initiate registration steps on the portal.</p>
      </div>

      <div className="arenas-grid">
        {arenas.map((ev) => (
          <div key={ev.id} className={`arena-card ${ev.themeColor}`}>
            <div className="arena-image-wrapper">
              <ImageWithFallback src={ev.image} alt={ev.title} fallbackText={`${ev.title} PORTFOLIO`} />
              <div className="arena-image-overlay"></div>
              <div className="arena-badge">{ev.ecoTag}</div>
            </div>

            <div className="arena-content">
              <h3 className="arena-card-title">{ev.title}</h3>
              <p className="arena-tagline">"{ev.tagline}"</p>
              <p className="arena-card-desc">{ev.desc}</p>

              <div className="arena-actions">
                <button onClick={() => onOpenBrief(ev.id)} className="btn-briefing">
                  <Terminal className="icon-small" /> Briefing
                </button>
                <a href={ev.unstop} target="_blank" rel="noopener noreferrer" className="btn-register">
                  Register <ExternalLink className="icon-tiny" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Webinars Area */}
      <div className="webinars-header">
        <h2 className="section-title">Global Dialogues</h2>
        <p className="section-subtitle">Expert Lectures & Telemetry Workshops</p>
      </div>

      <div className="webinars-grid">
        {webinars.map((web) => (
          <div key={web.id} className="webinar-card">
            <div className="webinar-image-wrapper">
              <ImageWithFallback src={web.image} alt={web.title} fallbackText="WEBINAR TOPOLOGY" />
              <div className="webinar-image-overlay"></div>
            </div>

            <div className="webinar-content">
              <span className="webinar-badge-live">Live Global Event</span>
              <h3 className="webinar-title">{web.title}</h3>
              <p className="webinar-speaker">{web.speaker}</p>
              <p className="webinar-role">{web.role}</p>

              <div className="webinar-date-box">
                <Calendar className="icon-small" /> {web.date}
              </div>

              <a href={web.link} target="_blank" rel="noopener noreferrer" className="btn-reserve">
                Reserve Seat <ExternalLink className="icon-tiny" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TAB COMPONENT - ABOUT
// ---------------------------------------------------------------------------
function AboutTab() {
  return (
    <div className="tab-container about-tab">
      <div className="about-header">
        <h2 className="section-title">Our Directives</h2>
        <p className="section-subtitle">Structural Integrity & Sustainable Monitoring</p>
      </div>

      <div className="philosophy-card">
        <h3 className="philosophy-title">
          <TreePine className="icon-medium" /> Core Philosophy
        </h3>

        <div className="philosophy-content">
          <p>
            In an era where rapid technological advancement often comes at a severe ecological cost, P.R.I.S.M. was created to disrupt the traditional tech narrative. We stand at a critical juncture where human innovation must actively serve the earth, rather than deplete it.
          </p>
          <p>
            P.R.I.S.M. serves as a proving ground where brilliant minds nationwide are challenged to merge high-tech engineering—such as Artificial Intelligence, low-power hardware design, and cyber forensics—with uncompromising environmental accountability.
          </p>
          <div className="philosophy-quote">
            <p>
              "The importance of this event lies in shifting the mindset of future engineers: we aren't just innovating for profit or convenience anymore; we are building systems to protect, restore, and continuously monitor the planet."
            </p>
          </div>
        </div>
      </div>

      <h3 className="pillars-main-title">The Four Pillars</h3>

      <div className="pillars-grid">
        <PillarCard title="Technological Innovation" icon={<Cpu className="icon-large icon-blue" />} desc="Designing green tech stacks, optimizing smart-city circuitry, and developing robust digital solutions to combat climate change." />
        <PillarCard title="Ecological Accountability" icon={<Leaf className="icon-large icon-green" />} desc="Ensuring every byte of code and watt of energy serves a sustainable purpose, strictly identifying and dismantling corporate 'Greenwashing.'" />
        <PillarCard title="Digital Resilience" icon={<ShieldAlert className="icon-large icon-gold" />} desc="Securing vulnerable environmental monitoring data and defending systems against cyber-sabotage, tampering, and d-fakes." />
        <PillarCard title="Social Awareness" icon={<Droplets className="icon-large icon-pink" />} desc="Harnessing the power of digital media, visual satire, and viral communication to spark real-world, impactful climate conversations." />
      </div>

      <div className="organizer-card">
        <h4 className="organizer-label">Orchestrated By</h4>
        <p className="organizer-title">IEEE VSSUT Student Branch <br /><span className="highlight-ampersand">&</span> CASS Society</p>
        <p className="organizer-desc">
          Advancing engineering and environmental sciences for humanity. Connect with the best minds nationwide during Environment Week 2026.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// BRIEFING DRAWER OVERLAY
// ---------------------------------------------------------------------------
function BriefingDrawer({ eventId, onClose }) {
  const data = {
    shadow: {
      title: 'Shadow Protocol',
      icon: <ShieldAlert className="icon-large text-blue-main" />,
      tagline: 'Electronics Forensics Capture The Flag',
      overview: 'Conducted live on our in-house CTF portal. Intercept, decrypt, and report Globus Electronics Ltd\'s covert carbon dump schemes.',
      timeline: [
        { phase: 'Registrations', date: '24 May - 2 June 2026', time: 'Closes at 17:00 IST sharp' },
        { phase: 'Commencement', date: '6 June 2026', time: '17:00 IST' }
      ],
      rules: [
        '9 distinct layers of hardware signals, cryptography ciphers, and OSINT files.',
        'Sharing flag hashes or utilizing brute-force engines leads to immediate blacklisting.',
        'Rankings depend on the Reverse Speed Factor index.'
      ],
      coordinators: [
        { name: 'Ashlesh Kumar', phone: '9110684099' },
        { name: 'Shriya Das', phone: '9124519093' }
      ]
    },
    pitch: {
      title: 'Pitch Pulse',
      icon: <Users className="icon-large text-gold-main" />,
      tagline: 'Shark Tank Business Venture Simulation',
      overview: 'Develop a technically viable, carbon-neutral "Green Unicorn" startup portfolio. Defend technical stacking from live judge interrogations.',
      timeline: [
        { phase: 'Round 1 Submission', date: '24 May - 2 June 2026', time: 'Standard PPT submission (strict 8-slide limit)' },
        { phase: 'Deep End Evaluation', date: '4 June 2026', time: '19:00 - 21:00 IST live Google Meet/Discord session' }
      ],
      rules: [
        'Starts with a 5 Crore virtual seed valuation index which fluctuates dynamically.',
        'Greenwashing claims trigger automatic valuation penalties.',
        'The Bankruptcy Rule: if seed capital hits 0 during live questioning, you go insolvent.',
        'PPT submitted during registration is final.'
      ],
      coordinators: [
        { name: 'Chandra Prakash Mishra', phone: '7381541891' },
        { name: 'Priyali Priyadarshini', phone: '8763759481' }
      ]
    },
    circuit: {
      title: 'Circuit Rush',
      icon: <Cpu className="icon-large text-green-main" />,
      tagline: 'Eco-System Calibration & Live Auctions',
      overview: 'Purchase components live via Discord markets, simulate layout connections, and defend circuit decisions on Cirkit Designer.',
      timeline: [
        { phase: 'Discord Auction & Market', date: '5 June 2026', time: '11:30 AM to 01:00 PM IST' },
        { phase: 'Independent Build Window', date: '5 June 2026', time: '01:00 PM to 07:30 PM IST' },
        { phase: 'Live Evaluation Segment', date: '5 June 2026', time: '07:30 PM to 09:00 PM IST' }
      ],
      rules: [
        'Component auction bids are executed strictly via team leaders in the Discord system channels.',
        'Design layout simulation must compile and execute cleanly on Cirkit Designer.',
        'Enforced limit: peak current consumption draw must never exceed 120 mA limit threshold.'
      ],
      coordinators: [
        { name: 'Ashirbad Biswal', phone: '8018052640' },
        { name: 'Anuska P. Mohanty', phone: '8249808452' }
      ]
    },
    meme: {
      title: 'Meme Mania',
      icon: <Terminal className="icon-large text-pink-main" />,
      tagline: 'Strategic Climate Satire Assets',
      overview: 'Deconstruct deceptive corporate advertisements using visual engineering humor, and defend satire layouts live.',
      timeline: [
        { phase: 'Theme Drop & Creation', date: '6 June 2026', time: '11:00 AM IST onwards' },
        { phase: 'Presentation', date: '7 June 2026', time: '12:30 PM IST onwards' }
      ],
      rules: [
        'All templates are permitted. Caption context must be original. Plagiarism is automatic zero.',
        'Strict 45-second briefing constraint to pitch the concept.',
        'Requires live camera presence during defense slots.'
      ],
      coordinators: [
        { name: 'Bittu Biswas', phone: '6370944213' },
        { name: 'Subhasmita Behera', phone: '8249687750' }
      ]
    }
  };

  const ev = data[eventId];

  return (
    <div className="drawer-overlay">
      <div className="drawer-content">
        <button onClick={onClose} className="drawer-close-btn">
          <X className="icon-small" />
        </button>

        <div className="drawer-header">
          <div className="drawer-icon-box">{ev.icon}</div>
          <div className="drawer-title-group">
            <h3 className="drawer-title">{ev.title}</h3>
            <p className="drawer-tagline">{ev.tagline}</p>
          </div>
        </div>

        <div className="drawer-body">
          <div className="drawer-section">
            <h4 className="drawer-section-title">Scope of Operations</h4>
            <p className="drawer-overview-text">{ev.overview}</p>
          </div>

          <div className="drawer-section">
            <h4 className="drawer-section-title">Command Timeline</h4>
            <div className="drawer-timeline">
              {ev.timeline.map((item, i) => (
                <div key={i} className="timeline-item">
                  <span className="timeline-phase">{item.phase}</span>
                  <span className="timeline-date">{item.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="drawer-section">
            <h4 className="drawer-section-title">Protocol Regulations</h4>
            <ul className="drawer-rules-list">
              {ev.rules.map((rule, i) => (
                <li key={i} className="rule-item">
                  <ChevronRight className="rule-icon" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="drawer-section">
            <h4 className="drawer-section-title">Communication Line</h4>
            <div className="drawer-contact-grid">
              {ev.coordinators.map((c, i) => (
                <div key={i} className="contact-card">
                  <span className="contact-name">{c.name}</span>
                  <span className="contact-phone">{c.phone}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// GENERAL UTILITY SUB-COMPONENTS
// ---------------------------------------------------------------------------

function StatCard({ title, desc, icon, linkId, onOpen, themeClass }) {
  return (
    <div onClick={() => onOpen(linkId)} className={`stat-card ${themeClass}`}>
      <div className="stat-icon-wrapper">{icon}</div>
      <h4 className="stat-title">{title}</h4>
      <p className="stat-desc">{desc}</p>
      <span className="stat-link">
        INSPECT BRIEFING <ChevronRight className="icon-tiny" />
      </span>
    </div>
  );
}

function PillarCard({ title, icon, desc }) {
  return (
    <div className="pillar-card">
      <div className="pillar-icon-wrapper">{icon}</div>
      <h4 className="pillar-title">{title}</h4>
      <p className="pillar-desc">{desc}</p>
    </div>
  );
}

function ImageWithFallback({ src, alt, fallbackText }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="image-fallback-container">
        <div className="image-fallback-content">
          <TreePine className="image-fallback-icon animate-bounce" />
          <p className="image-fallback-text">{fallbackText}</p>
          <p className="image-fallback-subtext">{src}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="portfolio-image"
      onError={() => setError(true)}
    />
  );
}