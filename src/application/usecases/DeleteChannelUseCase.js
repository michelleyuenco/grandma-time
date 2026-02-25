export class DeleteChannelUseCase {
  constructor(channelRepository) {
    this.channelRepository = channelRepository
  }

  async execute(id) {
    await this.channelRepository.delete(id)
  }
}
