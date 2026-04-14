import Card from '../components/Card.jsx'
import { NOTICES, S } from '../i18n/strings.js'

const PORTFOLIO = [
  { key: 'mmf', pct: 40, ret: 4.2 },
  { key: 'tax', pct: 25, ret: 2.65 },
  { key: 'sto', pct: 25, ret: 7.5 },
  { key: 'bond', pct: 10, ret: 3.5 },
]

const LABEL = {
  mmf: S.assets.mmf,
  tax: S.assets.taxAcct,
  sto: S.assets.sto,
  bond: S.assets.bond,
}

export default function Assets() {
  const total = 450_000_000

  return (
    <div className="min-h-full bg-app-bg pb-4">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-app-header px-4 py-3">
        <h1 className="text-lg font-semibold text-white">{S.assets.title}</h1>
      </header>

      <div className="space-y-4 px-4 pt-4">
        <Card>
          <p className="text-xs text-white/50">{S.assets.total}</p>
          <p className="mt-1 text-2xl font-bold text-white">{S.fmt.won(total)}</p>
          <p className="mt-1 text-[10px] text-white/25">{'\uC608\uC2DC \uAE30\uC900'}</p>
        </Card>

        <Card>
          <p className="mb-3 text-xs font-medium text-white/60">{S.assets.portfolio}</p>
          <div className="flex h-4 w-full overflow-hidden rounded-full bg-white/10">
            {PORTFOLIO.map((p) => (
              <div
                key={p.key}
                style={{ width: `${p.pct}%` }}
                className={
                  p.key === 'mmf'
                    ? 'bg-app-orange'
                    : p.key === 'tax'
                      ? 'bg-app-blue'
                      : p.key === 'sto'
                        ? 'bg-app-mint'
                        : 'bg-white/30'
                }
                title={LABEL[p.key]}
              />
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {PORTFOLIO.map((p) => (
              <div
                key={p.key}
                className="flex items-center justify-between text-xs text-white/80"
              >
                <span>
                  {LABEL[p.key]}: {p.pct}%
                </span>
                <span className="font-medium text-app-mint">+{p.ret}%</span>
              </div>
            ))}
          </div>
        </Card>

        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.assets.notice}</h2>
          <div className="space-y-2">
            {NOTICES.map((n) => (
              <Card key={n.id} className="!py-2.5">
                <p className="text-xs text-white/90">{n.title}</p>
                <p className="mt-1 text-[10px] text-white/35">{n.date}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
