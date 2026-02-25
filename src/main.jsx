import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { DependenciesProvider } from './presentation/hooks'
import { createDependencies } from './infrastructure/di/createDependencies'

const dependencies = createDependencies()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DependenciesProvider dependencies={dependencies}>
      <App />
    </DependenciesProvider>
  </StrictMode>,
)
