import { Outlet } from 'react-router-dom'
import TabBar from '../components/TabBar.jsx'

export default function AppLayout() {
  return (
    <div className="flex min-h-full flex-col bg-app-bg pb-16">
      <Outlet />
      <TabBar />
    </div>
  )
}
