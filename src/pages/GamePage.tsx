import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import SiteBackground from '../components/SiteBackground'

type CombatResult = {
  damageToEnemy: number
  damageToPlayer: number
  playerRoll: number
  enemyRoll: number
}

const MAX_HEALTH = 30
const ENEMY_NAME = 'Ashfang Wraith'

function rollD20() {
  return Math.floor(Math.random() * 20) + 1
}

function resolveRound(): CombatResult {
  const playerRoll = rollD20()
  const enemyRoll = rollD20()

  const damageToEnemy = Math.max(1, Math.floor(playerRoll / 4))
  const damageToPlayer = Math.max(1, Math.floor(enemyRoll / 5))

  return {
    damageToEnemy,
    damageToPlayer,
    playerRoll,
    enemyRoll,
  }
}

function GamePage() {
  const [searchParams] = useSearchParams()
  const playerName = searchParams.get('name')?.trim() || 'Wanderer'

  const [playerHealth, setPlayerHealth] = useState(MAX_HEALTH)
  const [enemyHealth, setEnemyHealth] = useState(MAX_HEALTH)
  const [log, setLog] = useState<string[]>([
    `Encounter started. ${ENEMY_NAME} blocks your path.`,
  ])

  const status = useMemo(() => {
    if (enemyHealth <= 0) {
      return 'victory'
    }

    if (playerHealth <= 0) {
      return 'defeat'
    }

    return 'active'
  }, [enemyHealth, playerHealth])

  const takeTurn = () => {
    if (status !== 'active') {
      return
    }

    const result = resolveRound()

    setEnemyHealth((current) => Math.max(0, current - result.damageToEnemy))
    setPlayerHealth((current) => Math.max(0, current - result.damageToPlayer))
    setLog((current) => [
      `${playerName} rolled ${result.playerRoll} and dealt ${result.damageToEnemy} damage.`,
      `${ENEMY_NAME} rolled ${result.enemyRoll} and dealt ${result.damageToPlayer} damage.`,
      ...current,
    ])
  }

  const resetGame = () => {
    setPlayerHealth(MAX_HEALTH)
    setEnemyHealth(MAX_HEALTH)
    setLog([`A new encounter begins against ${ENEMY_NAME}.`])
  }

  return (
    <div className="app-shell">
      <SiteBackground />
      <AnimatedSection className="section route-page">
        <p className="eyebrow">SOLO SESSION</p>
        <h1>AI Adventure Live</h1>
        <p className="lead">
          {playerName}, your AI-led encounter is underway.
        </p>

        <div className="battle-grid">
          <article className="battle-card">
            <h3>{playerName}</h3>
            <p>Health: {playerHealth}</p>
          </article>
          <article className="battle-card">
            <h3>{ENEMY_NAME}</h3>
            <p>Health: {enemyHealth}</p>
          </article>
        </div>

        <div className="hero-actions">
          <button onClick={takeTurn} disabled={status !== 'active'}>
            Roll Attack
          </button>
          <button className="ghost" onClick={resetGame}>
            Restart Encounter
          </button>
          <Link to="/" className="btn-link ghost">
            Back to Home
          </Link>
        </div>

        {status === 'victory' && (
          <p className="battle-outcome success">Victory. The path to the next chapter is open.</p>
        )}
        {status === 'defeat' && (
          <p className="battle-outcome fail">Defeat. Regroup and restart to try again.</p>
        )}

        <section className="battle-log">
          <h3>Combat Log</h3>
          <ul>
            {log.map((entry, index) => (
              <li key={`${entry}-${index}`}>{entry}</li>
            ))}
          </ul>
        </section>
      </AnimatedSection>
    </div>
  )
}

export default GamePage
