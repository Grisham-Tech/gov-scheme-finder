'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send, Sparkles, Landmark } from 'lucide-react'

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTIONS = [
  'Scholarships for college students',
  'Schemes for farmers',
  'How do I start a small business loan?',
]

const GREETING: Message = {
  id: 'greeting',
  role: 'assistant',
  content:
    "Hi! I'm your SchemeFinder assistant. Ask me about scholarships, loans, or welfare schemes — or tell me about yourself and I'll suggest what you may qualify for.",
}

function botReply(prompt: string): string {
  const q = prompt.toLowerCase()
  if (q.includes('scholar') || q.includes('student') || q.includes('college'))
    return 'For students, the National Post-Matric Scholarship covers tuition and maintenance for SC/ST/OBC and minority students, while Skill India (PMKVY) offers free certified training. Want the document checklist for either?'
  if (q.includes('farm') || q.includes('kisan') || q.includes('crop'))
    return 'Farmers can benefit from PM-KISAN (₹6,000/year income support) and the Kisan Credit Card for low-interest crop loans at ~4%. Do you own farmland? That affects PM-KISAN eligibility.'
  if (q.includes('business') || q.includes('loan') || q.includes('startup') || q.includes('msme'))
    return 'For enterprises, the MUDRA Yojana offers collateral-free loans up to ₹10L, and the Startup India Seed Fund provides up to ₹50L for early-stage startups. What stage is your business at?'
  if (q.includes('health') || q.includes('hospital') || q.includes('insurance'))
    return 'Ayushman Bharat (PM-JAY) gives ₹5L health cover per family per year, and Janaushadhi Kendras sell generic medicines 50–90% cheaper. Shall I list what documents you need to enrol?'
  if (q.includes('house') || q.includes('home') || q.includes('awas'))
    return 'Pradhan Mantri Awas Yojana offers up to ₹2.67L home-loan interest subsidy for eligible families. Your income bracket decides the subsidy tier — want me to walk you through it?'
  if (q.includes('women') || q.includes('girl') || q.includes('female'))
    return 'Women-focused options include Sukanya Samriddhi Yojana (8.2% tax-free savings for a girl child), Stand-Up India loans, and free LPG under PM Ujjwala. Who is the beneficiary?'
  return 'Great question! I can help with scholarships, farmer support, business loans, health cover, housing, and women & child schemes. Try the Eligibility Wizard for a personalised match, or tell me a bit more about your situation.'
}

export function GeminiSchemeAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([GREETING])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: trimmed }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: 'assistant', content: botReply(trimmed) },
      ])
      setTyping(false)
    }, 700)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <>
      {/* Chat panel */}
      <div
        className={`fixed bottom-24 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm origin-bottom-right transition-all duration-300 ease-out sm:right-6 ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-[32rem] max-h-[70vh] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-sidebar px-4 py-3.5 text-sidebar-foreground">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
                <Landmark className="size-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">SchemeFinder AI</p>
                <p className="flex items-center gap-1 text-xs text-sidebar-foreground/70">
                  <Sparkles className="size-3" /> Powered by Gemini
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-sidebar-foreground/80 transition-colors hover:bg-white/10 hover:text-sidebar-foreground"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'rounded-br-md bg-primary text-primary-foreground'
                      : 'rounded-bl-md bg-muted text-foreground'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                  <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.3s]" />
                  <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.15s]" />
                  <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60" />
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="space-y-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="block w-full rounded-xl border border-border bg-background px-3 py-2 text-left text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary/50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="border-t border-border bg-card p-3">
            <div className="flex items-center gap-2 rounded-2xl border border-border bg-background px-3 py-1.5 focus-within:border-primary/50">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about any scheme…"
                aria-label="Message the assistant"
                className="w-full bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim()}
                aria-label="Send message"
                className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                <Send className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        aria-expanded={open}
        className="fixed bottom-6 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-all hover:scale-105 hover:bg-primary/90 active:scale-95 sm:right-6"
      >
        <MessageCircle
          className={`absolute size-6 transition-all duration-200 ${
            open ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
          }`}
        />
        <X
          className={`absolute size-6 transition-all duration-200 ${
            open ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-90 opacity-0'
          }`}
        />
      </button>
    </>
  )
}
