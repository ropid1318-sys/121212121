import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Splash() {
  const [progress, setProgress] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const start = performance.now()
    const duration = 2800
    let frameId = 0
    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / duration) * 100))
      setProgress(p)
      if (p < 100) frameId = requestAnimationFrame(tick)
      else setTimeout(() => navigate('/login', { replace: true }), 200)
    }
    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [navigate])

  return (
    <div className="flex min-h-full flex-col bg-app-splash px-6 pt-14">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-app-orange">LAND</span>
          <span className="text-white">-FI</span>
        </h1>
        <p className="text-sm text-white/50">MTS Mobile Trading System</p>
      </div>

      <div className="mt-auto flex flex-col items-center pb-16 safe-pb">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-app-orange bg-app-header shadow-[0_0_24px_rgba(255,107,26,0.25)]">
          <span className="text-lg font-bold text-app-orange">LF</span>
        </div>
        <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-app-orange transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-white/25">{progress}%</p>
      </div>
    </div>
  )
}
