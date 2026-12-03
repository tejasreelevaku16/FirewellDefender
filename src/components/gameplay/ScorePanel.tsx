interface Props {
  score: number
  correct: number
  incorrect: number
}

export function ScorePanel({ score, correct, incorrect }: Props) {
  const items = [
    { label: 'Score', value: score, id: 'score-value', tone: 'text-mist' },
    { label: 'Correct', value: correct, id: 'correct-value', tone: 'text-defend' },
    { label: 'Incorrect', value: incorrect, id: 'incorrect-value', tone: 'text-threat' },
  ]
  return (
    <dl className="grid grid-cols-3 gap-3">
      {items.map((i) => (
        <div key={i.label} className="min-w-0">
          <dt className="label">{i.label}</dt>
          <dd data-testid={i.id} className={`mt-1 font-mono text-xl font-semibold ${i.tone}`}>
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
