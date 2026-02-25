import { FamilyMember, MEMBER_COLORS } from '../../domain/entities/FamilyMember'

export class AuthSessionService {
  constructor({ authService, familyMemberRepository, clock = () => new Date() }) {
    this.authService = authService
    this.familyMemberRepository = familyMemberRepository
    this.clock = clock
    this.isCreatingMember = false
  }

  async signIn(email, password) {
    return await this.authService.signIn(email, password)
  }

  async signUp(email, password, name, relationship) {
    this.isCreatingMember = true
    try {
      const user = await this.authService.signUp(email, password)
      const color = await this.getNextMemberColor()

      const member = FamilyMember.create({
        uid: user.uid,
        name,
        email,
        relationship,
        color,
      })

      const createdMember = await this.familyMemberRepository.createMember(member)
      return { user, familyMember: createdMember }
    } finally {
      this.isCreatingMember = false
    }
  }

  async signInWithGoogle() {
    this.isCreatingMember = true
    try {
      const user = await this.authService.signInWithGoogle()
      const color = await this.getNextMemberColor()

      const memberData = {
        uid: user.uid,
        name: user.displayName || 'Family Member',
        email: user.email,
        relationship: '',
        color,
        createdAt: this.clock().toISOString(),
        updatedAt: this.clock().toISOString(),
      }

      const member = await this.familyMemberRepository.getOrCreateMember(memberData)
      return { user, familyMember: member }
    } finally {
      this.isCreatingMember = false
    }
  }

  async signOut() {
    await this.authService.signOut()
  }

  async updateProfile(memberId, data) {
    return await this.familyMemberRepository.updateMember(memberId, data)
  }

  subscribe(callback) {
    return this.authService.onAuthStateChanged(async (user) => {
      if (!user) {
        callback({ user: null, familyMember: null, shouldUpdateMember: true })
        return
      }

      if (this.isCreatingMember) {
        callback({ user, familyMember: null, shouldUpdateMember: false })
        return
      }

      const member = await this.getOrCreateMemberForUser(user)
      callback({ user, familyMember: member, shouldUpdateMember: true })
    })
  }

  async getOrCreateMemberForUser(user) {
    const color = await this.getNextMemberColor()
    const memberData = {
      uid: user.uid,
      name: user.displayName || user.email?.split('@')[0] || 'Family Member',
      email: user.email || '',
      relationship: '',
      color,
      createdAt: this.clock().toISOString(),
      updatedAt: this.clock().toISOString(),
    }

    return await this.familyMemberRepository.getOrCreateMember(memberData)
  }

  async getNextMemberColor() {
    const members = await this.familyMemberRepository.getAllMembers()
    return MEMBER_COLORS[members.length % MEMBER_COLORS.length]
  }
}
