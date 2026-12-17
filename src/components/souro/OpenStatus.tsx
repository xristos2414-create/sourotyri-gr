import { useEffect, useState } from 'react'
import { useLang } from '../../lib/i18n'

const OPEN_MINUTES = 13 * 60 + 30
const CLOSE_MINUTES = 23 * 60 + 30
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function athensNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Athens',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const find = (type: string) => parts.find((part) => part.type === type)?.value
  return {
    day: DAY_NAMES.indexOf(find('weekday') ?? ''),
    minutes: Number(find('hour')) * 60 + Number(find('minute')),
  }
}

function statusKey({ day, minutes }: { day: number; minutes: number }) {
  if (day === -1) return null
  if (day === 0 || (day === 6 && minutes >= CLOSE_MINUTES)) return 'closedOpensMonday' as const
  if (minutes < OPEN_MINUTES) return 'closedOpensAt' as const
  if (minutes < CLOSE_MINUTES) return 'openNow' as const
  return 'closedOpensTomorrow' as const
}

export function OpenStatus({ className = '' }: { className?: string }) {
  const { t } = useLang()
  const [now, setNow] = useState<{ day: number; minutes: number } | null>(null)

  useEffect(() => {
    const update = () => setNow(athensNow())
    update()
    const timer = window.setInterval(update, 60000)
    return () => window.clearInterval(timer)
  }, [])

  const key = now ? statusKey(now) : null
  if (!key) return null

  const isOpen = key === 'openNow'
  const label = t[key].replace('{time}', isOpen ? '23:30' : '13:30')

  return (
    <span
      data-testid="open-status"
      data-state={isOpen ? 'open' : 'closed'}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] leading-none tracking-wide sm:text-[13px] ${
        isOpen
          ? 'border-[var(--open-line)] bg-[var(--open-bg)] text-[var(--open)]'
          : 'border-[var(--cream)]/25 text-[var(--cream)]/60'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          isOpen ? 'bg-[var(--open)]' : 'bg-[var(--cream)]/40'
        }`}
      />
      {label}
    </span>
  )
}
