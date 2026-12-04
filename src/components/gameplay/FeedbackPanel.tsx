import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CircleCheck, CircleX, Flag } from 'lucide-react'
import type { AnswerRecord } from '../../types/game'
import type { Packet } from '../../types/packet'

interface Props {
  packet: Packet
  answer: AnswerRecord
  isLast: boolean
  onNext: () => void
}

const outcomeText: Record<AnswerRecord['outcome'], string> = {
  correct: 'Good call.',
  'blocked-legitimate': 'You blocked legitimate traffic. Real users or systems lost access.',
  'allowed-malicious': 'You allowed malicious traffic into the network.',
}

export function FeedbackPanel({ packet, answer, isLast, onNext }: Props) {
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    nextRef.current?.focus()
  }, [])

  const ok = answer.isCorrect
  const sign = (n: number) => (n > 0 ? `+${n}` : String(n))

  return (
    <motion.section
      aria-label="Decision feedback"
      className={`panel relative overflow-hidden p-4 sm:p-5 ${
        ok ? 'border-defend/60 bg-defend/[0.05]' : 'border-threat/60 bg-threat/[0.06]'
      }`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${ok ? 'bg-defend' : 'bg-threat'}`} />
      <div role="status" aria-live="polite">
        <h2 className={`flex items-center gap-2 text-xl font-bold ${ok ? 'text-defend' : 'text-threat'}`}>
          {ok ? <CircleCheck className="h-6 w-6" aria-hidden="true" /> : <CircleX className="h-6 w-6" aria-hidden="true" />}
          {ok ? 'Correct' : 'Incorrect'}
        </h2>
        <p className="mt-1 text-sm text-soft">{outcomeText[answer.outcome]}</p>

        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          {[
            ['Your decision', answer.decision],
            ['Expected', answer.expected],
            ['Score', sign(answer.scoreDelta)],
            ['Network health', answer.healthDelta === 0 ? 'No change' : `${answer.healthDelta}%`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-line bg-navy-deep/70 p-2.5">
              <dt className="label">{label}</dt>
              <dd className="mt-0.5 font-mono">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-mist">{packet.explanation}</p>
        <p className="mt-3 rounded-lg border border-defend/30 bg-defend/5 p-3 text-sm">
          <span className="label mr-2 text-defend">Concept learned</span>
          {packet.securityConcept}
        </p>
      </div>

      <button ref={nextRef} type="button" className="btn-primary mt-5 w-full sm:w-auto sm:min-w-48" onClick={onNext}>
        {isLast ? (
          <>
            <Flag className="h-4 w-4" aria-hidden="true" /> Finish Mission
          </>
        ) : (
          <>
            Next Packet <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </motion.section>
  )
}
