export class SubscribeToFamilyMembersUseCase {
  constructor(familyMemberRepository) {
    this.familyMemberRepository = familyMemberRepository
  }

  execute(callback) {
    return this.familyMemberRepository.subscribeToMembers(callback)
  }
}
