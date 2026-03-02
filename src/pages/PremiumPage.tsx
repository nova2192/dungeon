import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import SiteBackground from '../components/SiteBackground'

function PremiumPage() {
  return (
    <div className="app-shell">
      <SiteBackground />
      <AnimatedSection className="section route-page">
        <p className="eyebrow">PREMIUM SUBSCRIPTION</p>
        <h1>Advanced Adventure Tier</h1>
        <p className="lead">
          Unlock advanced mechanics, expanded classes, and priority AI
          processing.
        </p>
        <div className="feature-grid">
          <article>
            <h3>Advanced Tactical Mode</h3>
            <p>Grid combat, status effects, and resource management.</p>
          </article>
          <article>
            <h3>Custom Campaign Generation</h3>
            <p>Build worlds around your preferred tone and play style.</p>
          </article>
          <article>
            <h3>Cosmetic Themes</h3>
            <p>Visual presets, skins, and AI personality packs.</p>
          </article>
        </div>
        <div className="hero-actions">
          <button>Upgrade to Premium</button>
          <Link to="/" className="btn-link ghost">
            Back to Home
          </Link>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default PremiumPage
