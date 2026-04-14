import { useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { LAND_OWNERS, S } from '../i18n/strings.js'

const STEP_ACTIVE = 'bg-app-orange'
const STEP_DONE = 'bg-app-mint'
const STEP_IDLE = 'bg-white/15'

export default function Bundle() {
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(LAND_OWNERS.map((o) => [o.id, true])),
  )
  const [animStep, setAnimStep] = useState(0)

  const { sumEok, sumWon } = useMemo(() => {
    let eok = 0
    for (const o of LAND_OWNERS) {
      if (selected[o.id]) eok += o.amountEok
    }
    return { sumEok: eok, sumWon: eok * 1e8 }
  }, [selected])

  const extraRecv = sumWon * (0.12 - 0.03)

  function toggle(id) {
    setSelected((s) => ({ ...s, [id]: !s[id] }))
  }

  function runBundle() {
    if (animStep) return
    setAnimStep(1)
    setTimeout(() => setAnimStep(2), 1000)
    setTimeout(() => setAnimStep(3), 2000)
    setTimeout(() => setAnimStep(0), 3500)
  }

  const stepClass = (i) => {
    if (animStep > i + 1) return STEP_DONE
    if (animStep === i + 1) return STEP_ACTIVE
    return STEP_IDLE
  }

  return (
    <div className="min-h-full bg-app-bg pb-4">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-app-header px-4 py-3">
        <h1 className="text-lg font-semibold text-white">{S.bundle.title}</h1>
        <p className="text-[11px] text-white/50">Asset Aggregation</p>
      </header>

      <div className="space-y-4 px-4 pt-4">
        <Card className="!bg-gradient-to-br from-app-orange/15 to-transparent">
          <p className="text-sm font-medium leading-relaxed text-white">{S.bundle.banner}</p>
        </Card>

        <Card>
          <div className="flex gap-1">
            {S.bundle.steps.map((label, i) => (
              <div key={label} className="flex-1 text-center">
                <div className={`mx-auto h-1.5 rounded-full ${stepClass(i)} transition-colors`} />
                <p className="mt-1 text-[9px] text-white/50">{label}</p>
              </div>
            ))}
          </div>
          {animStep ? (
            <p className="mt-3 text-center text-xs font-medium text-app-mint">
              {S.bundle.anim[animStep - 1]}
            </p>
          ) : null}
        </Card>

        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.bundle.listTitle}</h2>
          <div className="space-y-2">
            {LAND_OWNERS.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => toggle(o.id)}
                className={`flex w-full items-center gap-3 rounded-card border px-3 py-2.5 text-left transition-colors ${
                  selected[o.id]
                    ? 'border-app-orange/50 bg-app-card'
                    : 'border-white/[0.08] bg-app-bg opacity-60'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[10px] ${
                    selected[o.id]
                      ? 'border-app-orange bg-app-orange text-white'
                      : 'border-white/20 text-transparent'
                  }`}
                >
                  {'\u2713'}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    {o.name} <span className="text-white/40">|</span> {o.lot}
                  </p>
                </div>
                <span className="shrink-0 text-sm text-app-mint">
                  {o.amountEok.toFixed(1)}\uC5B5
                </span>
              </button>
            ))}
          </div>
        </section>

        <Card className="space-y-3">
          <p className="text-xs font-medium text-white/70">{S.bundle.compareTitle}</p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg bg-white/5 p-2">
              <p className="text-white/50">{S.bundle.individualDisc}</p>
              <p className="mt-1 font-semibold text-white">{S.bundle.individualRate}</p>
            </div>
            <div className="rounded-lg bg-app-orange/10 p-2 ring-1 ring-app-orange/30">
              <p className="text-white/50">{S.bundle.bundleDisc}</p>
              <p className="mt-1 font-semibold text-app-orange">{S.bundle.bundleRate}</p>
            </div>
          </div>
          <div className="rounded-lg border border-app-mint/30 bg-app-mint/5 p-3">
            <p className="text-xs text-white/60">{S.bundle.extra}</p>
            <p className="mt-1 text-[10px] text-white/40">{S.bundle.extraFormula}</p>
            <p className="mt-2 text-lg font-bold text-app-mint">
              {S.fmt.won(Math.round(extraRecv))}
            </p>
          </div>
        </Card>

        <button
          type="button"
          onClick={runBundle}
          disabled={animStep !== 0 || sumEok === 0}
          className="w-full rounded-card bg-app-orange py-3.5 text-sm font-bold text-white shadow-lg shadow-app-orange/25 disabled:opacity-40"
        >
          {S.bundle.cta}
        </button>
      </div>
    </div>
  )
}
