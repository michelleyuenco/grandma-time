import { FamilyMember } from '../../domain/entities/FamilyMember'

export class CreateFamilyMemberUseCase {
  constructor(familyMemberRepository) {
    this.familyMemberRepository = familyMemberRepository
  }

  async execute(memberData) {
    const member = FamilyMember.create(memberData)
    return await this.familyMemberRepository.createMember(member)
  }
}
