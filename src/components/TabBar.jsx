import { NavLink } from 'react-router-dom'
import { S } from '../i18n/strings.js'

const tabs = [
  { to: '/app/home', label: S.tabs.home },
  { to: '/app/sto', label: S.tabs.sto },
  { to: '/app/bundle', label: S.tabs.bundle },
  { to: '/app/tax', label: S.tabs.tax },
  { to: '/app/assets', label: S.tabs.assets },
]

export default function TabBar() {
  return (
    <nav className="safe-pb fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.08] bg-app-header">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 py-2">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-1 text-[10px] font-medium ${
                isActive ? 'text-app-orange' : 'text-white/50'
              }`
            }
          >
            <span className="truncate">{t.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
