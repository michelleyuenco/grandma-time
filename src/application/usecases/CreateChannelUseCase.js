import { Channel } from '../../domain/entities/Channel'

export class CreateChannelUseCase {
  constructor(channelRepository) {
    this.channelRepository = channelRepository
  }

  async execute(channelData) {
    const channel = Channel.create(channelData)
    return await this.channelRepository.create(channel)
  }
}
