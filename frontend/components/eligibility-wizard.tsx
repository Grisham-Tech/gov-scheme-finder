'use client'

import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { SCHEMES, type Scheme } from '@/lib/schemes'

type Answers = {
  profile?: 'Student' | 'Farmer' | 'Entrepreneur' | 'Homemaker' | 'Salaried'
  income?: 'Below ₹2.5L' | '₹2.5L – ₹8L' | 'Above ₹8L'
  category?: 'General' | 'OBC' | 'SC / ST' | 'Minority'
  gender?: 'Female' | 'Male' | 'Other'
}

type Step = {
  key: keyof Answers
  question: string
  helper: string
  options: string[]
}

const STEPS: Step[] = [
  {
    key: 'profile',
    question: 'Which best describes you?',
    helper: 'This helps us match schemes to your situation.',
    options: ['Student', 'Farmer', 'Entrepreneur', 'Homemaker', 'Salaried'],
  },
  {
    key: 'income',
    question: 'What is your annual family income?',
    helper: 'Many schemes have income ceilings.',
    options: ['Below ₹2.5L', '₹2.5L – ₹8L', 'Above ₹8L'],
  },
  {
    key: 'category',
    question: 'Which social category do you belong to?',
    helper: 'Some schemes are reserved for specific categories.',
    options: ['General', 'OBC', 'SC / ST', 'Minority'],
  },
  {
    key: 'gender',
    question: 'What is your gender?',
    helper: 'A few schemes are women-focused.',
    options: ['Female', 'Male', 'Other'],
  },
]

const DOCUMENTS = [
  'Aadhaar card',
  'PAN card',
  'Income certificate',
  'Bank passbook / cancelled cheque',
  'Passport-size photograph',
  'Category certificate (if applicable)',
  'Address proof',
]

function matchSchemes(answers: Answers): Scheme[] {
  const lowIncome = answers.income !== 'Above ₹8L'
  return SCHEMES.filter((s) => {
    if (answers.profile === 'Student' && s.category === 'Education') return true
    if (answers.profile === 'Farmer' && s.category === 'Agriculture') return true
    if (answers.profile === 'Entrepreneur' && s.category === 'Business') return true
    if (
      answers.profile === 'Homemaker' &&
      (s.category === 'Women & Child' || s.category === 'Health')
    )
      return true
    if (answers.profile === 'Salaried' && (s.category === 'Housing' || s.category === 'Health'))
      return true
    if (answers.gender === 'Female' && s.category === 'Women & Child') return true
    if (lowIncome && (s.category === 'Health' || s.category === 'Housing')) return true
    return false
  })
}

export function EligibilityWizard() {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [done, setDone] = useState(false)

  const step = STEPS[stepIndex]
  const progress = done ? 100 : Math.round((stepIndex / STEPS.length) * 100)
  const matches = useMemo(() => (done ? matchSchemes(answers) : []), [done, answers])

  function select(value: string) {
    const next = { ...answers, [step.key]: value }
    setAnswers(next)
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1)
    } else {
      setDone(true)
    }
  }

  function reset() {
    setAnswers({})
    setStepIndex(0)
    setDone(false)
  }

  return (
    <div className="w-full max-w-xl rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-8">
      {/* Progress */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          <Sparkles className="size-3.5 text-primary" />
          Eligibility Wizard
        </span>
        <span className="text-xs font-medium text-muted-foreground">{progress}% complete</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {!done ? (
        <div className="mt-7">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Step {stepIndex + 1} of {STEPS.length}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-card-foreground text-balance">
            {step.question}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">{step.helper}</p>

          <div className="mt-6 grid gap-3">
            {step.options.map((opt) => {
              const active = answers[step.key] === opt
              return (
                <button
                  key={opt}
                  onClick={() => select(opt)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                    active
                      ? 'border-primary bg-primary/5 text-foreground'
                      : 'border-border bg-background text-foreground hover:border-primary/50 hover:bg-secondary/50'
                  }`}
                >
                  {opt}
                  <ArrowRight className="size-4 text-muted-foreground" />
                </button>
              )
            })}
          </div>

          {stepIndex > 0 && (
            <button
              onClick={() => setStepIndex((i) => i - 1)}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back
            </button>
          )}
        </div>
      ) : (
        <div className="mt-7">
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle2 className="size-5" />
            <h2 className="font-serif text-2xl font-semibold text-card-foreground">
              {matches.length > 0 ? "You're a match!" : 'A few next steps'}
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {matches.length > 0
              ? `Based on your answers, you may qualify for ${matches.length} scheme${
                  matches.length === 1 ? '' : 's'
                }.`
              : 'We could not confidently match a scheme, but the checklist below still helps.'}
          </p>

          {matches.length > 0 && (
            <ul className="mt-5 space-y-3">
              {matches.map((s) => (
                <li
                  key={s.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-background p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{s.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{s.ministry}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-accent/25 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                    {s.benefit}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* Document checklist */}
          <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-5">
            <div className="flex items-center gap-2">
              <ClipboardList className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Document checklist</h3>
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="size-3.5 shrink-0 text-primary" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={reset}
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <RotateCcw className="size-4" />
            Start over
          </button>
        </div>
      )}
    </div>
  )
}
