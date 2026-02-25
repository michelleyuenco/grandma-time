import { useState, useEffect, useCallback, createContext, useContext } from 'react'
import { useDependencies } from './useDependencies'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const { authSessionService } = useDependencies()
  const [user, setUser] = useState(null)
  const [familyMember, setFamilyMember] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = authSessionService.subscribe(({ user, familyMember, shouldUpdateMember }) => {
      setUser(user)
      if (shouldUpdateMember) {
        setFamilyMember(familyMember)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [authSessionService])

  const signIn = useCallback(async (email, password) => {
    setError(null)
    try {
      const userResult = await authSessionService.signIn(email, password)
      return userResult
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [authSessionService])

  const signUp = useCallback(async (email, password, name, relationship) => {
    setError(null)
    try {
      const { user: userResult, familyMember: createdMember } = await authSessionService.signUp(
        email,
        password,
        name,
        relationship
      )
      setFamilyMember(createdMember)
      return userResult
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [authSessionService])

  const signInWithGoogle = useCallback(async () => {
    setError(null)
    try {
      const { user: userResult, familyMember: member } = await authSessionService.signInWithGoogle()
      setFamilyMember(member)
      return userResult
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [authSessionService])

  const signOut = useCallback(async () => {
    await authSessionService.signOut()
    setUser(null)
    setFamilyMember(null)
  }, [authSessionService])

  const updateProfile = useCallback(
    async (data) => {
      if (!familyMember) return
      const updatedMember = await authSessionService.updateProfile(familyMember.id, data)
      setFamilyMember(updatedMember)
      return updatedMember
    },
    [authSessionService, familyMember]
  )

  const value = {
    user,
    familyMember,
    loading,
    error,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    updateProfile,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
