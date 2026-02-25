import { useState, useEffect, useCallback } from 'react'
import { MEMBER_COLORS } from '../../domain/entities/FamilyMember'
import { SubscribeToFamilyMembersUseCase } from '../../application/usecases/SubscribeToFamilyMembersUseCase'
import { CreateFamilyMemberUseCase } from '../../application/usecases/CreateFamilyMemberUseCase'
import { UpdateFamilyMemberUseCase } from '../../application/usecases/UpdateFamilyMemberUseCase'
import { useDependencies } from './useDependencies'

export function useFamilyMembers() {
  const { familyMemberRepository } = useDependencies()
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const useCase = new SubscribeToFamilyMembersUseCase(familyMemberRepository)
    const unsubscribe = useCase.execute((data) => {
      setMembers(data)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [familyMemberRepository])

  const createMember = useCallback(async (memberData) => {
    const nextColor = MEMBER_COLORS[members.length % MEMBER_COLORS.length]
    const useCase = new CreateFamilyMemberUseCase(familyMemberRepository)
    return await useCase.execute({
      ...memberData,
      color: memberData.color || nextColor,
    })
  }, [members.length, familyMemberRepository])

  const updateMember = useCallback(async (id, data) => {
    const useCase = new UpdateFamilyMemberUseCase(familyMemberRepository)
    return await useCase.execute(id, data)
  }, [familyMemberRepository])

  const getMemberById = useCallback(
    (id) => {
      return members.find((member) => member.id === id) || null
    },
    [members]
  )

  const getMemberByUid = useCallback(
    (uid) => {
      return members.find((member) => member.uid === uid) || null
    },
    [members]
  )

  return {
    members,
    loading,
    error,
    createMember,
    updateMember,
    getMemberById,
    getMemberByUid,
  }
}
