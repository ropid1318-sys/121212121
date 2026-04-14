import { useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { S } from '../i18n/strings.js'

const MIN_W = 1e8
const MAX_W = 1e10
const BUFFER = 0.33

function formatWon(n) {
  if (n >= 1e8) return `${(n / 1e8).toFixed(1)}\uC5B5 \uC6D0`
  return new Intl.NumberFormat('ko-KR').format(Math.round(n)) + ' \uC6D0'
}

export default function STO() {
  const [compWon, setCompWon] = useState(5e9)
  const [mortgageWon, setMortgageWon] = useState(0)
  const [owner, setOwner] = useState('individual')

  const derived = useMemo(() => {
    const total = compWon
    const mortgage = Math.min(Math.max(mortgageWon, 0), compWon)
    const bufferAmt = compWon * BUFFER
    const limit = Math.max(0, compWon - mortgage - bufferAmt)
    const ltvCap = compWon * 0.7
    return { total, mortgage, bufferAmt, limit, ltvCap }
  }, [compWon, mortgageWon])

  return (
    <div className="min-h-full bg-app-bg pb-4">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-app-header px-4 py-3">
        <h1 className="text-lg font-semibold text-white">{S.sto.title}</h1>
        <p className="text-[11px] text-white/50">{S.sto.range}</p>
      </header>

      <div className="space-y-4 px-4 pt-4">
        <Card>
          <label className="text-xs text-white/50">{S.sto.sliderLabel}</label>
          <input
            type="range"
            min={MIN_W}
            max={MAX_W}
            step={1e7}
            value={compWon}
            onChange={(e) => setCompWon(Number(e.target.value))}
            className="mt-3 w-full accent-app-orange"
          />
          <p className="mt-2 text-center text-sm font-semibold text-app-mint">
            {formatWon(compWon)}
          </p>
        </Card>

        <Card>
          <label className="text-xs text-white/50">{S.sto.mortgage}</label>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={mortgageWon || ''}
            onChange={(e) => setMortgageWon(Number(e.target.value) || 0)}
            className="mt-2 w-full rounded-lg border border-white/[0.08] bg-app-bg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-app-orange"
            placeholder="0"
          />
        </Card>

        <Card>
          <p className="text-xs text-white/50">{S.sto.ownerType}</p>
          <div className="mt-2 flex rounded-lg border border-white/[0.08] p-0.5">
            <button
              type="button"
              onClick={() => setOwner('individual')}
              className={`flex-1 rounded-md py-2 text-xs font-medium ${
                owner === 'individual' ? 'bg-app-orange text-white' : 'text-white/50'
              }`}
            >
              {S.sto.individual}
            </button>
            <button
              type="button"
              onClick={() => setOwner('corporate')}
              className={`flex-1 rounded-md py-2 text-xs font-medium ${
                owner === 'corporate' ? 'bg-app-orange text-white' : 'text-white/50'
              }`}
            >
              {S.sto.corporate}
            </button>
          </div>
          <p className="mt-2 text-[10px] text-white/25">
            {owner === 'corporate'
              ? '\uBC95\uC778 \u00B7 \uC2E4\uBB34 \uAC80\uD1A0 \uD544\uC694'
              : '\uAC1C\uC778 \u00B7 \uC608\uC2DC \uACC4\uC0B0'}
          </p>
        </Card>

        <Card className="space-y-3">
          <Row label={S.sto.totalValue} value={formatWon(derived.total)} />
          <Row
            label={S.sto.mortgageDed}
            value={`-${formatWon(derived.mortgage)}`}
            valueClass="text-red-400"
          />
          <Row
            label={S.sto.buffer}
            value={`-${formatWon(derived.bufferAmt)}`}
            valueClass="text-yellow-400"
          />
          <div className="border-t border-white/[0.08] pt-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm text-white/80">{S.sto.maxLimit}</span>
              <span className="text-lg font-extrabold text-app-orange">
                {formatWon(derived.limit)}
              </span>
            </div>
          </div>
          <p className="text-[10px] text-white/40">{S.sto.formulaNote}</p>
          <p className="text-[10px] text-app-blue/90">{S.sto.ltvNote(formatWon(derived.ltvCap))}</p>
        </Card>
      </div>
    </div>
  )
}

function Row({ label, value, valueClass = 'text-white' }) {
  return (
    <div className="flex items-baseline justify-between gap-2 text-sm">
      <span className="text-white/60">{label}</span>
      <span className={`font-medium ${valueClass}`}>{value}</span>
    </div>
  )
}
