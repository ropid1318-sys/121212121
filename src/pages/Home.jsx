import Card from '../components/Card.jsx'
import { S } from '../i18n/strings.js'

const kpis = [
  { label: S.home.kpiLh, value: '19.2\uC870', sub: S.home.kpiLhSub },
  { label: S.home.kpiYield, value: '7%+', sub: S.home.kpiYieldSub },
  { label: S.home.kpiBuffer, value: '32%', sub: S.home.kpiBufferSub },
]

const phases = [
  { title: S.home.phaseBefore, desc: S.home.phaseBeforeDesc, active: true },
  { title: S.home.phaseDuring, desc: S.home.phaseDuringDesc, active: false },
  { title: S.home.phaseAfter, desc: S.home.phaseAfterDesc, active: false },
]

const partners = [
  { name: S.home.hw, role: S.home.hwRole, color: 'text-app-orange' },
  { name: S.home.law, role: S.home.lawRole, color: 'text-app-mint' },
  { name: S.home.taxFirm, role: S.home.taxFirmRole, color: 'text-app-blue' },
]

export default function Home() {
  return (
    <div className="min-h-full bg-app-bg pb-4">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-app-header px-4 py-3">
        <h1 className="text-lg font-semibold">
          <span className="text-app-orange">LAND</span>
          <span className="text-white">-FI</span>
        </h1>
        <p className="text-[11px] text-white/50">{S.login.subtitle}</p>
      </header>

      <div className="space-y-4 px-4 pt-4">
        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.home.kpiTitle}</h2>
          <div className="grid grid-cols-3 gap-2">
            {kpis.map((k) => (
              <Card key={k.label} className="!py-3">
                <p className="text-lg font-bold text-white">{k.value}</p>
                <p className="mt-1 text-[10px] leading-tight text-white/50">{k.label}</p>
                <p className="mt-0.5 text-[9px] text-white/25">{k.sub}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.home.phaseTitle}</h2>
          <div className="flex flex-col gap-2">
            {phases.map((p, i) => (
              <Card
                key={p.title}
                className={`flex items-start gap-3 !py-3 ${
                  p.active ? 'ring-1 ring-app-orange/40' : ''
                }`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-app-orange">
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold">{p.title}</p>
                  <p className="mt-0.5 text-xs text-white/50">{p.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.home.partnersTitle}</h2>
          <div className="space-y-2">
            {partners.map((p) => (
              <Card key={p.name} className="!py-3">
                <p className={`text-sm font-bold ${p.color}`}>{p.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/50">{p.role}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.home.landFiTitle}</h2>
          <Card className="!py-3 text-xs leading-relaxed text-white/50">{S.home.landFiRole}</Card>
        </section>

        <section>
          <h2 className="mb-2 text-xs font-medium text-white/50">{S.home.riskTitle}</h2>
          <Card className="space-y-2 !py-3 text-[11px] leading-relaxed text-white/50">
            <p>{S.home.riskLtv}</p>
            <p>{S.home.riskTrust}</p>
            <p>{S.home.riskNotice}</p>
            <p>{S.home.riskReg}</p>
            <p className="border-t border-white/[0.08] pt-2 text-white/40">{S.home.riskFoot}</p>
          </Card>
        </section>
      </div>
    </div>
  )
}
