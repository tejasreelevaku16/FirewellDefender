import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { MISSIONS } from '../data/missions'
import { PACKETS_BY_ID } from '../data/packets'
import { PROGRESS_KEY } from '../utils/storage'

type User = ReturnType<typeof userEvent.setup>

function renderApp(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
}

const nav = () => within(screen.getByRole('navigation', { name: 'Main' }))
const currentPacketId = () => screen.getByTestId('packet-card').getAttribute('data-packet-id')!

/** Plays the open mission. The first `wrong` packets are answered incorrectly. */
async function playMission(user: User, wrong = 0) {
  let index = 0
  for (let guard = 0; guard < 40 && screen.queryByTestId('packet-card'); guard++) {
    const packet = PACKETS_BY_ID[currentPacketId()]
    const right = packet.correctDecision === 'ALLOW'
    const clickAllow = index < wrong ? !right : right
    await user.click(screen.getByRole('button', { name: clickAllow ? /allow packet/i : /block packet/i }))
    await user.click(screen.getByRole('button', { name: /next packet|finish mission/i }))
    index++
  }
}

async function openMissionAndStart(user: User, id: number) {
  await user.click(nav().getByRole('link', { name: /missions/i }))
  await user.click(screen.getByRole('link', { name: new RegExp(`(open|replay) mission ${id}`, 'i') }))
  await user.click(screen.getByRole('button', { name: /start mission/i }))
}

describe('navigation', () => {
  it('shows the dashboard and navigates with every nav link', async () => {
    const user = userEvent.setup()
    renderApp()
    expect(screen.getByText('Welcome, Network Defender')).toBeInTheDocument()
    expect(screen.getByText(/every packet is a decision/i)).toBeInTheDocument()

    await user.click(nav().getByRole('link', { name: /missions/i }))
    expect(screen.getByRole('heading', { name: 'Missions' })).toBeInTheDocument()

    await user.click(nav().getByRole('link', { name: /how to play/i }))
    expect(screen.getByRole('heading', { name: 'How to Play' })).toBeInTheDocument()

    await user.click(nav().getByRole('link', { name: /dashboard/i }))
    expect(screen.getByText('Welcome, Network Defender')).toBeInTheDocument()
  })

  it('dashboard Missions and How to Play buttons work', async () => {
    const user = userEvent.setup()
    renderApp()
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: /missions/i }))
    expect(screen.getByRole('heading', { name: 'Missions' })).toBeInTheDocument()
    await user.click(nav().getByRole('link', { name: /dashboard/i }))
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: /how to play/i }))
    expect(screen.getByRole('heading', { name: 'How to Play' })).toBeInTheDocument()
  })

  it('How to Play explains every required concept', async () => {
    renderApp('/how-to-play')
    for (const q of [/what is a firewall/i, /ip address/i, /what is a port/i, /tcp and udp/i, /legitimate traffic/i, /malicious traffic/i, /allowed or blocked/i]) {
      expect(screen.getByRole('heading', { name: q })).toBeInTheDocument()
    }
  })

  it('unknown routes show a not-found page with a way home', async () => {
    const user = userEvent.setup()
    renderApp('/nope')
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /return to dashboard/i }))
    expect(screen.getByText('Welcome, Network Defender')).toBeInTheDocument()
  })
})

describe('mission selection and locking', () => {
  it('shows five cards with only Mission 1 unlocked', () => {
    renderApp('/missions')
    expect(screen.getAllByRole('article')).toHaveLength(5)
    const states = screen.getAllByRole('article').map((a) => a.getAttribute('data-status'))
    expect(states).toEqual(['unlocked', 'locked', 'locked', 'locked', 'locked'])
    expect(screen.getAllByRole('button', { name: /is locked/i })).toHaveLength(4)
    for (const m of MISSIONS) expect(screen.getByRole('heading', { name: m.title })).toBeInTheDocument()
  })

  it('redirects direct visits to locked missions back to the mission list', () => {
    renderApp('/mission/3/play')
    expect(screen.getByRole('heading', { name: 'Missions' })).toBeInTheDocument()
    expect(screen.queryByTestId('packet-card')).not.toBeInTheDocument()
  })
})

describe('gameplay', () => {
  it('Start Game opens the Mission 1 briefing and Start Mission begins play', async () => {
    const user = userEvent.setup()
    renderApp()
    await user.click(screen.getByRole('button', { name: /start game/i }))
    expect(screen.getByRole('heading', { name: 'First Line of Defense' })).toBeInTheDocument()
    expect(screen.getByText(/security concept: ip filtering/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /start mission/i }))
    expect(screen.getByTestId('packet-progress')).toHaveTextContent('1/10')
    expect(screen.getByTestId('health-value')).toHaveTextContent('100%')
  })

  it('shows feedback, updates score and health, and blocks double submission', async () => {
    const user = userEvent.setup()
    renderApp()
    await openMissionAndStart(user, 1)

    const packet = PACKETS_BY_ID[currentPacketId()] // m1-01, legitimate
    expect(packet.correctDecision).toBe('ALLOW')
    await user.click(screen.getByRole('button', { name: /block packet/i })) // wrong

    expect(screen.getByRole('heading', { name: 'Incorrect' })).toBeInTheDocument()
    expect(screen.getByText(packet.explanation)).toBeInTheDocument()
    expect(screen.getByText(packet.securityConcept)).toBeInTheDocument()
    expect(screen.getByTestId('score-value')).toHaveTextContent('-10')
    expect(screen.getByTestId('health-value')).toHaveTextContent('90%')
    expect(screen.getByTestId('incorrect-value')).toHaveTextContent('1')

    // The decision buttons are gone, so the packet cannot be answered twice.
    expect(screen.queryByRole('button', { name: /allow packet/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /block packet/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /next packet/i }))
    expect(screen.getByTestId('packet-progress')).toHaveTextContent('2/10')
    expect(screen.queryByRole('heading', { name: 'Incorrect' })).not.toBeInTheDocument()
  })

  it('rewards a correct decision with +10 and no health loss', async () => {
    const user = userEvent.setup()
    renderApp()
    await openMissionAndStart(user, 1)
    await user.click(screen.getByRole('button', { name: /allow packet/i }))
    expect(screen.getByRole('heading', { name: 'Correct' })).toBeInTheDocument()
    expect(screen.getByTestId('score-value')).toHaveTextContent('10')
    expect(screen.getByTestId('health-value')).toHaveTextContent('100%')
  })
})

describe('full player journey', () => {
  it('completes all five missions, unlocking each in turn, and finishes the game', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /start game/i }))
    await user.click(screen.getByRole('button', { name: /start mission/i }))

    for (const m of MISSIONS) {
      expect(screen.getByRole('heading', { name: m.title })).toBeInTheDocument()
      await playMission(user)
      expect(screen.getByRole('heading', { name: 'Mission Successful' })).toBeInTheDocument()
      expect(screen.getByText(`+${m.rewardXP} XP`)).toBeInTheDocument()

      if (m.id < 5) {
        await user.click(screen.getByRole('link', { name: /next mission/i }))
        expect(screen.getByRole('heading', { name: MISSIONS[m.id].title })).toBeInTheDocument() // briefing of next
        await user.click(screen.getByRole('button', { name: /start mission/i }))
      }
    }

    expect(screen.getByText(/game complete/i, { selector: 'strong' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /next mission/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /return to dashboard/i }))
    expect(screen.getByText('1000 XP')).toBeInTheDocument()
    expect(screen.getByText('5/5')).toBeInTheDocument()
    const badges = within(screen.getByRole('list', { name: 'Badges' })).getAllByRole('listitem')
    expect(badges.every((b) => b.getAttribute('data-earned') === 'true')).toBe(true)
  }, 60_000)
})

describe('failure, retry and replay', () => {
  it('fails a mission with poor decisions, keeps the next mission locked and awards no XP', async () => {
    const user = userEvent.setup()
    renderApp()
    await openMissionAndStart(user, 1)
    await playMission(user, 10)

    expect(screen.getByRole('heading', { name: 'Mission Failed' })).toBeInTheDocument()
    expect(screen.getByText('+0 XP')).toBeInTheDocument()
    expect(screen.getByText('Final score')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /next mission/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /return to dashboard/i }))
    expect(screen.getByText('0 XP')).toBeInTheDocument()
    await user.click(nav().getByRole('link', { name: /missions/i }))
    expect(screen.getAllByRole('article')[1]).toHaveAttribute('data-status', 'locked')
  })

  it('Retry Mission restarts with a clean score, health and packet counter', async () => {
    const user = userEvent.setup()
    renderApp()
    await openMissionAndStart(user, 1)
    await playMission(user, 10)
    await user.click(screen.getByRole('button', { name: /retry mission/i }))

    expect(screen.getByTestId('packet-progress')).toHaveTextContent('1/10')
    expect(screen.getByTestId('score-value')).toHaveTextContent('0')
    expect(screen.getByTestId('health-value')).toHaveTextContent('100%')
    expect(screen.getByTestId('incorrect-value')).toHaveTextContent('0')

    await playMission(user)
    expect(screen.getByRole('heading', { name: 'Mission Successful' })).toBeInTheDocument()
    expect(screen.getByText('+100 XP')).toBeInTheDocument()
  })

  it('replaying a completed mission awards no duplicate XP', async () => {
    const user = userEvent.setup()
    renderApp()
    await openMissionAndStart(user, 1)
    await playMission(user)
    await user.click(screen.getByRole('button', { name: /retry mission/i }))
    await playMission(user)

    expect(screen.getByRole('heading', { name: 'Mission Successful' })).toBeInTheDocument()
    expect(screen.getByText('+0 XP')).toBeInTheDocument()
    expect(screen.getByText(/no xp was awarded for this replay/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /next mission/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /return to dashboard/i }))
    expect(screen.getByText('100 XP')).toBeInTheDocument()
  })
})

describe('persistence and reset', () => {
  it('keeps progress across a simulated refresh and never re-awards XP', async () => {
    const user = userEvent.setup()
    const first = renderApp()
    await openMissionAndStart(user, 1)
    await playMission(user)
    expect(JSON.parse(window.localStorage.getItem(PROGRESS_KEY)!).totalXP).toBe(100)
    first.unmount()

    renderApp() // fresh app, same localStorage
    expect(screen.getByText('100 XP')).toBeInTheDocument()
    expect(screen.getByText('1/5')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /start game/i })).toBeInTheDocument()
    expect(screen.getByText(/mission 2: port under attack/i)).toBeInTheDocument()
  })

  it('refreshing mid-mission restarts it without awarding XP', async () => {
    const user = userEvent.setup()
    const first = renderApp()
    await openMissionAndStart(user, 1)
    await user.click(screen.getByRole('button', { name: /allow packet/i }))
    first.unmount()

    renderApp('/mission/1/play')
    expect(screen.getByTestId('packet-progress')).toHaveTextContent('1/10')
    expect(screen.getByTestId('score-value')).toHaveTextContent('0')
    expect(JSON.parse(window.localStorage.getItem(PROGRESS_KEY) ?? '{"totalXP":0}').totalXP).toBe(0)
  })

  it('refreshing the results page keeps the same results and XP', async () => {
    const user = userEvent.setup()
    const first = renderApp()
    await openMissionAndStart(user, 1)
    await playMission(user)
    first.unmount()

    renderApp('/mission/1/results')
    expect(screen.getByRole('heading', { name: 'Mission Successful' })).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem(PROGRESS_KEY)!).totalXP).toBe(100)
  })

  it('Reset Progress asks for confirmation, cancel keeps data, confirm clears it', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ totalXP: 100, completedMissions: [1], unlockedMissions: [1, 2], badges: ['first-defender'], bestScores: { 1: 100 } }),
    )
    renderApp()
    expect(screen.getByText('100 XP')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /reset progress/i }))
    const dialog = screen.getByRole('alertdialog')
    expect(within(dialog).getByText(/cannot be undone/i)).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: /cancel/i }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    expect(screen.getByText('100 XP')).toBeInTheDocument()
    expect(window.localStorage.getItem(PROGRESS_KEY)).not.toBeNull()

    await user.click(screen.getByRole('button', { name: /reset progress/i }))
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: /yes, reset progress/i }))
    expect(screen.getByText('0 XP')).toBeInTheDocument()
    expect(screen.getByText('0/5')).toBeInTheDocument()
    expect(window.localStorage.getItem(PROGRESS_KEY)).toBeNull()
  })
})

describe('responsive rendering (DOM content at each width; real layout is checked in a browser separately)', () => {
  it.each([
    ['mobile', 375],
    ['tablet', 768],
    ['desktop', 1280],
  ])('gameplay controls render and work at %s width (%ipx)', async (_name, width) => {
    window.innerWidth = width
    window.dispatchEvent(new Event('resize'))
    const user = userEvent.setup()
    renderApp()
    await openMissionAndStart(user, 1)
    for (const label of ['Source IP', 'Destination IP', 'Destination port', 'Protocol', 'Traffic description', 'Threat information']) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: /allow packet/i })).toBeEnabled()
    expect(screen.getByRole('button', { name: /block packet/i })).toBeEnabled()
  })
})
