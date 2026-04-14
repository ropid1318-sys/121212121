export default function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-card border border-white/[0.08] bg-app-card px-4 py-3 ${className}`}
    >
      {children}
    </div>
  )
}
