import {
  FirebaseVisitRepository,
  FirebaseFamilyMemberRepository,
  FirebasePhotoRepository,
  FirebaseChannelRepository,
  FirebaseCategoryRepository,
  LocalHolidayRepository,
} from '../repositories'
import { FirebaseAuthService } from '../services'
import { AuthSessionService } from '../../application/services/AuthSessionService'

export function createDependencies() {
  const visitRepository = new FirebaseVisitRepository()
  const familyMemberRepository = new FirebaseFamilyMemberRepository()
  const photoRepository = new FirebasePhotoRepository()
  const channelRepository = new FirebaseChannelRepository()
  const categoryRepository = new FirebaseCategoryRepository()
  const holidayRepository = new LocalHolidayRepository()
  const authService = new FirebaseAuthService()
  const authSessionService = new AuthSessionService({
    authService,
    familyMemberRepository,
  })

  return {
    visitRepository,
    familyMemberRepository,
    photoRepository,
    channelRepository,
    categoryRepository,
    holidayRepository,
    authSessionService,
  }
}
