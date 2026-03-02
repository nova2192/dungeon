import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import SiteBackground from '../components/SiteBackground'

function SoloPage() {
  const navigate = useNavigate()
  const [playerName, setPlayerName] = useState('')

  const startSoloRun = () => {
    const params = new URLSearchParams()

    if (playerName.trim()) {
      params.set('name', playerName.trim())
    }

    const query = params.toString()
    navigate(query ? `/solo/game?${query}` : '/solo/game')
  }

  return (
    <div className="app-shell">
      <SiteBackground />
      <AnimatedSection className="section route-page">
        <p className="eyebrow">SOLO MODE</p>
        <h1>Play Solo Instantly</h1>
        <p className="lead">
          Start a guided AI-led adventure with adaptive difficulty and campaign
          memory.
        </p>
        <div className="join-form">
          <label htmlFor="solo-name">Hero name (optional)</label>
          <input
            id="solo-name"
            value={playerName}
            onChange={(event) => setPlayerName(event.target.value)}
            placeholder="Aelar Stormborn"
          />
        </div>
        <div className="feature-grid">
          <article>
            <h3>Quick Start</h3>
            <p>Launch a session now and build your character in minutes.</p>
          </article>
          <article>
            <h3>Tutorial Mode</h3>
            <p>Learn mechanics as you play with inline AI hints.</p>
          </article>
          <article>
            <h3>Save Progress</h3>
            <p>Return to your campaign at any point.</p>
          </article>
        </div>
        <div className="hero-actions">
          <button onClick={startSoloRun}>Begin Solo Run</button>
          <Link to="/" className="btn-link ghost">
            Back to Home
          </Link>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default SoloPage
