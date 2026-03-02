import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import SiteBackground from '../components/SiteBackground'

function JoinPartyPage() {
  const [searchParams] = useSearchParams()
  const [partyCode, setPartyCode] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const codeFromUrl = searchParams.get('code')
    if (codeFromUrl) {
      setPartyCode(codeFromUrl.toUpperCase())
    }
  }, [searchParams])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const cleanedCode = partyCode.trim().toUpperCase()
    if (!cleanedCode) {
      return
    }

    navigate(`/party/create?code=${encodeURIComponent(cleanedCode)}`)
  }

  return (
    <div className="app-shell">
      <SiteBackground />
      <AnimatedSection className="section route-page">
        <p className="eyebrow">COOPERATIVE MODE</p>
        <h1>Join Party via Code</h1>
        <p className="lead">
          Enter your invite code to join an in-progress session with drop-in
          support.
        </p>
        <form className="join-form" onSubmit={onSubmit}>
          <label htmlFor="party-code">Party code</label>
          <input
            id="party-code"
            value={partyCode}
            onChange={(event) => setPartyCode(event.target.value.toUpperCase())}
            placeholder="MYTH-7K39"
            required
          />
          <button type="submit">Join Party</button>
        </form>
        <div className="hero-actions">
          <Link to="/party/create" className="btn-link ghost">
            Create New Party
          </Link>
          <Link to="/" className="btn-link ghost">
            Back to Home
          </Link>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default JoinPartyPage
