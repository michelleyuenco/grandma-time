export class UpdateFamilyMemberUseCase {
  constructor(familyMemberRepository) {
    this.familyMemberRepository = familyMemberRepository
  }

  async execute(id, data) {
    return await this.familyMemberRepository.updateMember(id, data)
  }
}
