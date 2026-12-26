import type { Question } from '@/lib/content'
import { Line } from './Rich'

/** As asserções I e II, na questão e no resultado. */
export const Assertions = ({ q, className = '' }: { q: Question; className?: string }) =>
  q.assertions ? (
    <div className={`flex flex-col gap-2 ${className}`}>
      <p><strong className="font-semibold">I.</strong> <Line text={q.assertions.first} /></p>
      <p><strong className="font-semibold">II.</strong> <Line text={q.assertions.second} /></p>
    </div>
  ) : null
