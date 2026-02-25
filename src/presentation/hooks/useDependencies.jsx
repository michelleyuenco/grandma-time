import { createContext, useContext } from 'react'

const DependenciesContext = createContext(null)

export function DependenciesProvider({ dependencies, children }) {
  return (
    <DependenciesContext.Provider value={dependencies}>
      {children}
    </DependenciesContext.Provider>
  )
}

export function useDependencies() {
  const context = useContext(DependenciesContext)
  if (!context) {
    throw new Error('useDependencies must be used within a DependenciesProvider')
  }
  return context
}
