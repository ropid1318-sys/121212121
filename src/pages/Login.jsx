import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '../lib/supabase.js'
import { S } from '../i18n/strings.js'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  async function onSubmit(e) {
    e.preventDefault()
    setMsg('')
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        setMsg(error.message)
        return
      }
    }
    navigate('/app/home', { replace: true })
  }

  function demoSocial(provider) {
    setMsg(S.login.socialNote(provider))
  }

  return (
    <div className="min-h-full bg-app-bg px-5 pt-12 pb-8 safe-pb">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          <span className="text-app-orange">LAND</span>
          <span className="text-white">-FI</span>
        </h1>
        <p className="mt-1 text-sm text-white/50">{S.login.subtitle}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs text-white/50">{S.login.email}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-card border border-white/[0.08] bg-app-card px-4 py-3 text-sm outline-none ring-app-orange focus:ring-1"
            placeholder="name@example.com"
            autoComplete="username"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-white/50">{S.login.password}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-card border border-white/[0.08] bg-app-card px-4 py-3 text-sm outline-none ring-app-orange focus:ring-1"
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>
        {msg ? (
          <p className="text-xs text-app-mint/90">{msg}</p>
        ) : null}
        <button
          type="submit"
          className="w-full rounded-card bg-app-orange py-3.5 text-sm font-semibold text-white shadow-lg shadow-app-orange/20"
        >
          {S.login.submit}
        </button>
      </form>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setMsg(S.login.bioDemo)}
          className="rounded-card border border-white/[0.08] bg-app-card py-3 text-xs font-medium text-white/80"
        >
          {S.login.face}
        </button>
        <button
          type="button"
          onClick={() => setMsg(S.login.bioDemo)}
          className="rounded-card border border-white/[0.08] bg-app-card py-3 text-xs font-medium text-white/80"
        >
          {S.login.fingerprint}
        </button>
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-center text-[10px] text-white/25">{S.login.socialTitle}</p>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => demoSocial(S.login.kakao)}
            className="rounded-card border border-white/[0.08] bg-[#FEE500]/10 py-2.5 text-xs font-medium text-[#FEE500]"
          >
            {S.login.kakao}
          </button>
          <button
            type="button"
            onClick={() => demoSocial(S.login.naver)}
            className="rounded-card border border-white/[0.08] bg-[#03C75A]/15 py-2.5 text-xs font-medium text-[#03C75A]"
          >
            {S.login.naver}
          </button>
          <button
            type="button"
            onClick={() => demoSocial(S.login.cert)}
            className="rounded-card border border-white/[0.08] bg-app-blue/15 py-2.5 text-xs font-medium text-app-blue"
          >
            {S.login.cert}
          </button>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-white/50">
        {S.login.signupPrompt}{' '}
        <Link to="/app/home" className="font-medium text-app-orange">
          {S.login.signupLink}
        </Link>
      </p>
      {!isSupabaseConfigured() ? (
        <p className="mt-4 text-center text-[10px] text-white/25">{S.login.supabaseOff}</p>
      ) : null}
    </div>
  )
}
