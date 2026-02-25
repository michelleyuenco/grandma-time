export class SubscribeToChannelsUseCase {
  constructor(channelRepository) {
    this.channelRepository = channelRepository
  }

  execute(callback) {
    return this.channelRepository.subscribe(callback)
  }
}
