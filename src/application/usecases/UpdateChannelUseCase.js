export class UpdateChannelUseCase {
  constructor(channelRepository) {
    this.channelRepository = channelRepository
  }

  async execute(id, data) {
    return await this.channelRepository.update(id, data)
  }
}
