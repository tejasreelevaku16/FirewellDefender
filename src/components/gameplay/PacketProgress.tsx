import type { AnswerRecord } from '../../types/game'

interface Props {
  total: number
  answers: AnswerRecord[]
  currentIndex: number
}

/** One segment per packet: green when correct, red when wrong, outlined for the packet on screen. */
export function PacketProgress({ total, answers, currentIndex }: Props) {
  return (
    <div
      role="progressbar"
      aria-label="Mission progress"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={answers.length}
      className="flex flex-1 gap-1"
    >
      {Array.from({ length: total }, (_, i) => {
        const answer = answers[i]
        const style = answer
          ? answer.isCorrect
            ? 'bg-defend'
            : 'bg-threat'
          : i === currentIndex
            ? 'bg-soft/50 animate-pulse'
            : 'bg-line'
        return <span key={i} aria-hidden="true" className={`h-2 flex-1 rounded-sm transition-colors duration-300 ${style}`} />
      })}
    </div>
  )
}
