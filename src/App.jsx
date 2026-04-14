import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import Assets from './pages/Assets.jsx'
import Bundle from './pages/Bundle.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Splash from './pages/Splash.jsx'
import STO from './pages/STO.jsx'
import Tax from './pages/Tax.jsx'

export default function App() {
  return (
    <div className="mx-auto min-h-full max-w-lg bg-app-bg shadow-2xl shadow-black/50">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="sto" element={<STO />} />
          <Route path="bundle" element={<Bundle />} />
          <Route path="tax" element={<Tax />} />
          <Route path="assets" element={<Assets />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
