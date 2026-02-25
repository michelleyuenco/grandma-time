import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './presentation/hooks'
import { AuthGuard } from './presentation/components/auth'
import { CalendarPage, SettingsPage } from './presentation/pages'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('calendar')

  return (
    <BrowserRouter>
      <AuthProvider>
        <AuthGuard>
          {currentPage === 'calendar' ? (
            <CalendarPage key="calendar" onOpenSettings={() => setCurrentPage('settings')} />
          ) : (
            <SettingsPage key="settings" onBack={() => setCurrentPage('calendar')} />
          )}
        </AuthGuard>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
