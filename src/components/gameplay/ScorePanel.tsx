import { calculateAccuracy } from '../../utils/calculations'

interface Props {
  score: number
  correct: number
  incorrect: number
}

export function ScorePanel({ score, correct, incorrect }: Props) {
  const answered = correct + incorrect
  const items = [
    { label: 'Score', value: String(score), id: 'score-value', tone: score < 0 ? 'text-threat' : 'text-mist' },
    { label: 'Accuracy', value: answered === 0 ? '--' : `${calculateAccuracy(correct, answered)}%`, id: 'accuracy-value', tone: 'text-mist' },
    { label: 'Correct', value: String(correct), id: 'correct-value', tone: 'text-defend' },
    { label: 'Incorrect', value: String(incorrect), id: 'incorrect-value', tone: 'text-threat' },
  ]
  return (
    <dl className="grid grid-cols-2 gap-2">
      {items.map((i) => (
        <div key={i.label} className="min-w-0 rounded-lg border border-line bg-navy-deep/70 p-3">
          <dt className="label">{i.label}</dt>
          <dd data-testid={i.id} className={`mt-1 font-mono text-xl font-semibold ${i.tone}`}>
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
