import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import SiteBackground from '../components/SiteBackground'

function randomCode() {
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `MYTH-${suffix}`
}

function CreatePartyPage() {
  const [searchParams] = useSearchParams()
  const initialCode = searchParams.get('code')?.toUpperCase() || randomCode()
  const [partyCode, setPartyCode] = useState(initialCode)

  const shareLink = useMemo(() => {
    if (typeof window === 'undefined') {
      return `/party/join?code=${partyCode}`
    }

    return `${window.location.origin}/party/join?code=${partyCode}`
  }, [partyCode])

  return (
    <div className="app-shell">
      <SiteBackground />
      <AnimatedSection className="section route-page">
        <p className="eyebrow">COOPERATIVE MODE</p>
        <h1>Create Party</h1>
        <p className="lead">
          Generate a party code and share link for instant co-op onboarding.
        </p>
        <div className="feature-grid">
          <article>
            <h3>Party Code</h3>
            <p>{partyCode}</p>
          </article>
          <article>
            <h3>Shareable Link</h3>
            <p>{shareLink}</p>
          </article>
          <article>
            <h3>DM Mode</h3>
            <p>Choose AI-assisted or human DM for this lobby.</p>
          </article>
        </div>
        <div className="hero-actions">
          <button className="ghost" onClick={() => setPartyCode(randomCode())}>
            Create New Lobby
          </button>
          <Link to="/party/join" className="btn-link ghost">
            Join Existing Lobby
          </Link>
          <Link to="/" className="btn-link ghost">
            Back to Home
          </Link>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default CreatePartyPage
