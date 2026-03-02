import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import SiteBackground from '../components/SiteBackground'

function HomePage() {
  return (
    <div className="app-shell">
      <SiteBackground />

      <Link to="/solo" className="floating-cta">
        Start Your Adventure
      </Link>

      <motion.header
        className="hero section"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="eyebrow">AI-POWERED TABLETOP RPG PLATFORM</p>
        <h1>MythicForge</h1>
        <p className="lead">
          Immersive fantasy campaigns for solo explorers and co-op parties with
          an AI Dungeon Master that adapts in real time.
        </p>
        <div className="hero-actions">
          <Link to="/solo" className="btn-link">
            Play Solo Instantly
          </Link>
          <Link to="/party/create" className="btn-link ghost">
            Create Party
          </Link>
          <Link to="/party/join" className="btn-link ghost">
            Join via Code
          </Link>
        </div>
      </motion.header>

      <AnimatedSection className="section">
        <h2>What Is MythicForge?</h2>
        <p>
          A low-pressure, beginner-friendly RPG experience that removes social
          friction, simplifies complex rules, and launches adventures in under
          60 seconds.
        </p>
        <div className="feature-grid">
          <article>
            <h3>AI Dungeon Master</h3>
            <p>
              Dynamic narrative generation, adaptive tone, combat orchestration,
              and rule enforcement.
            </p>
          </article>
          <article>
            <h3>Solo Mode</h3>
            <p>
              One-click start, guided character creation, and quick 30-minute
              adventures.
            </p>
          </article>
          <article>
            <h3>Cooperative Mode</h3>
            <p>
              Party codes, invite links, drop-in sessions, and regional
              matchmaking.
            </p>
          </article>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section">
        <h2>AI Dungeon Master Live Showcase</h2>
        <div className="video-grid">
          <article className="video-card">
            <h3>Story Generation</h3>
            <p>
              The AI reacts to player intent and keeps campaign memory coherent
              across sessions.
            </p>
          </article>
          <article className="video-card">
            <h3>Combat Resolution</h3>
            <p>
              Automated dice, adaptive difficulty, and real-time encounter
              balancing.
            </p>
          </article>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section">
        <h2>Character Class Reveal</h2>
        <div className="class-row">
          <article className="class-card">
            <h3>Spellbinder</h3>
            <p>Arcane control, illusions, and battlefield manipulation.</p>
          </article>
          <article className="class-card">
            <h3>Iron Warden</h3>
            <p>Frontline defense, taunts, and heavy tactical positioning.</p>
          </article>
          <article className="class-card">
            <h3>Night Ranger</h3>
            <p>Stealth, tracking, and precision strikes from the shadows.</p>
          </article>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section" id="start">
        <h2>Start in Under 3 Minutes</h2>
        <ol className="journey-list">
          <li>Choose Solo, Create Party, or Join by Code.</li>
          <li>Finish quick onboarding and guided character setup.</li>
          <li>Enter a live campaign with AI and/or human DM support.</li>
        </ol>
        <div className="hero-actions">
          <Link to="/solo" className="btn-link">
            Start Free
          </Link>
          <Link to="/premium" className="btn-link ghost">
            View Premium Features
          </Link>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default HomePage
