import { useAuth } from '../../hooks/useAuth'
import { LoginPage } from './LoginPage'
import { LoadingSpinner } from '../common'
import './AuthGuard.css'

export function AuthGuard({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="auth-guard__loading">
        <LoadingSpinner size="large" />
        <p>Loading...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage />
  }

  return children
}
