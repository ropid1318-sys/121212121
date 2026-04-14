import { useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { S } from '../i18n/strings.js'

const RELIEF = {
  cash: 0.15,
  bond_general: 0.2,
  bond_3y: 0.35,
  bond_5y: 0.45,
}

const CG_RATE = 0.2

export default function Tax() {
  const [recv, setRecv] = useState('cash')
  const [bondKind, setBondKind] = useState('bond_general')
  const [comp, setComp] = useState(1e9)
  const [acq, setAcq] = useState(2e8)
  const [expense, setExpense] = useState(0)
  const [holdYears, setHoldYears] = useState(5)

  const derived = useMemo(() => {
    const taxBase = Math.max(0, comp * 0.85 - comp * 0.4)
    const gain = Math.max(0, comp - acq - expense)
    const longTermFactor = holdYears >= 10 ? 0.85 : holdYears >= 5 ? 0.9 : 1
    const adjustedBase = taxBase * longTermFactor

    const taxFor = (relief) =>
      Math.max(0, adjustedBase * CG_RATE * (1 - relief))

    const cashTax = taxFor(RELIEF.cash)

    const bondRelief =
      bondKind === 'bond_3y'
        ? RELIEF.bond_3y
        : bondKind === 'bond_5y'
          ? RELIEF.bond_5y
          : RELIEF.bond_general

    const bondTax = taxFor(bondRelief)
    const selectedTax = recv === 'cash' ? cashTax : bondTax
    const save = cashTax - selectedTax

    return {
      taxBase,
      gain,
      longTermFactor,
      adjustedBase,
      cashTax,
      bondTax,
      selectedTax,
      save,
      bondRelief,
    }
  }, [comp, acq, expense, holdYears, recv, bondKind])

  return (
    <div className="min-h-full bg-app-bg pb-4">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-app-header px-4 py-3">
        <h1 className="text-lg font-semibold text-white">{S.tax.title}</h1>
      </header>

      <div className="space-y-4 px-4 pt-4">
        <Card>
          <p className="text-xs text-white/50">{'\uC218\uB839 \uC720\uD615'}</p>
          <div className="mt-2 flex rounded-lg border border-white/[0.08] p-0.5">
            <button
              type="button"
              onClick={() => setRecv('cash')}
              className={`flex-1 rounded-md py-2 text-xs font-medium ${
                recv === 'cash' ? 'bg-app-orange text-white' : 'text-white/50'
              }`}
            >
              {S.tax.typeCash}
            </button>
            <button
              type="button"
              onClick={() => setRecv('bond')}
              className={`flex-1 rounded-md py-2 text-xs font-medium ${
                recv === 'bond' ? 'bg-app-orange text-white' : 'text-white/50'
              }`}
            >
              {S.tax.typeBond}
            </button>
          </div>
          {recv === 'bond' ? (
            <div className="mt-3 space-y-2">
              <label className="text-[10px] text-white/40">
                {'\uCC45\uAD8C \uC720\uD615 (\uAC10\uBA74\uC728)'}
              </label>
              <select
                value={bondKind}
                onChange={(e) => setBondKind(e.target.value)}
                className="w-full rounded-lg border border-white/[0.08] bg-app-bg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-app-orange"
              >
                <option value="bond_general">{S.tax.reliefBond}</option>
                <option value="bond_3y">{S.tax.relief3y}</option>
                <option value="bond_5y">{S.tax.relief5y}</option>
              </select>
            </div>
          ) : null}
        </Card>

        <Card className="space-y-3">
          <Field
            label={S.tax.compAmount}
            value={comp}
            onChange={setComp}
            step={1e7}
          />
          <Field label={S.tax.acqCost} value={acq} onChange={setAcq} step={1e7} />
          <Field
            label={S.tax.expense}
            value={expense}
            onChange={setExpense}
            step={1e6}
          />
          <div>
            <label className="text-xs text-white/50">{S.tax.holdYears}</label>
            <input
              type="number"
              min={0}
              value={holdYears}
              onChange={(e) => setHoldYears(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-lg border border-white/[0.08] bg-app-bg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-app-orange"
            />
            <p className="mt-1 text-[10px] text-white/25">
              {'\uC7A5\uAE30\uBCF4\uC720 \uACF5\uC81C: \uC608\uC2DC\uC801 \uACC4\uC218 \uC801\uC6A9'}
            </p>
          </div>
        </Card>

        <Card className="space-y-2 text-sm">
          <Row label={S.tax.taxBase} value={S.fmt.won(Math.round(derived.taxBase))} />
          <p className="text-[10px] text-white/40">{S.tax.taxBaseNote}</p>
          <p className="text-[10px] text-white/40">
            {'\uC591\uB3C4\uC774\uC775(\uC608\uC2DC): '}
            {S.fmt.won(Math.round(derived.gain))}
          </p>
        </Card>

        <Card className="space-y-2">
          <p className="text-xs font-medium text-white/70">{S.tax.reliefTitle}</p>
          <ul className="space-y-1 text-[11px] text-white/50">
            <li>{S.tax.reliefCash}</li>
            <li>{S.tax.reliefBond}</li>
            <li>{S.tax.relief3y}</li>
            <li>{S.tax.relief5y}</li>
          </ul>
        </Card>

        <Card className="space-y-3">
          <p className="text-xs text-white/60">{S.tax.saveNote}</p>
          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="rounded-md bg-white/5 px-2 py-1 text-white/70">
              {'\uD604\uAE08 \uC138\uAE08: '}
              {S.fmt.won(Math.round(derived.cashTax))}
            </span>
            <span className="rounded-md bg-white/5 px-2 py-1 text-white/70">
              {'\uC120\uD0DD \uC720\uD615: '}
              {S.fmt.won(Math.round(derived.selectedTax))}
            </span>
          </div>
          <div className="rounded-lg border border-app-mint/30 bg-app-mint/5 p-3">
            <p className="text-xs text-white/60">{S.tax.saveEffect}</p>
            <p className="mt-1 text-xl font-bold text-app-mint">
              {S.fmt.won(Math.round(derived.save))}
            </p>
            <p className="mt-2 text-[10px] text-white/35">
              {
                '* \uD654\uBA74 \uC608\uC2DC\uC774\uBA70, \uC2E4\uC81C \uC138\uAE08\uC740 \uAC1C\uBCC4 \uC0AC\uC5C5\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.'
              }
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, step }) {
  return (
    <div>
      <label className="text-xs text-white/50">{label}</label>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        step={step}
        value={value || ''}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded-lg border border-white/[0.08] bg-app-bg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-app-orange"
      />
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-white/60">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  )
}
