import { useState, useEffect, useCallback } from 'react'
import { SubscribeToChannelsUseCase } from '../../application/usecases/SubscribeToChannelsUseCase'
import { CreateChannelUseCase } from '../../application/usecases/CreateChannelUseCase'
import { UpdateChannelUseCase } from '../../application/usecases/UpdateChannelUseCase'
import { DeleteChannelUseCase } from '../../application/usecases/DeleteChannelUseCase'
import { useDependencies } from './useDependencies'

// Default channel colors
const CHANNEL_COLORS = [
  '#ec4899', // pink (Instagram)
  '#3b82f6', // blue (Blog)
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ef4444', // red
]

export function useChannels() {
  const { channelRepository } = useDependencies()
  const [channels, setChannels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const useCase = new SubscribeToChannelsUseCase(channelRepository)
    const unsubscribe = useCase.execute((data) => {
      setChannels(data)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [channelRepository])

  const createChannel = useCallback(async (channelData) => {
    const nextColor = CHANNEL_COLORS[channels.length % CHANNEL_COLORS.length]
    const useCase = new CreateChannelUseCase(channelRepository)
    const createdChannel = await useCase.execute({
      ...channelData,
      color: channelData.color || nextColor,
    })
    // Optimistically add to local state so it's immediately available for selection
    setChannels((prev) => {
      // Avoid duplicates if subscription already added it
      if (prev.some((c) => c.id === createdChannel.id)) return prev
      return [...prev, createdChannel].sort((a, b) => a.name.localeCompare(b.name))
    })
    return createdChannel
  }, [channels.length, channelRepository])

  const updateChannel = useCallback(async (id, data) => {
    const useCase = new UpdateChannelUseCase(channelRepository)
    return await useCase.execute(id, data)
  }, [channelRepository])

  const deleteChannel = useCallback(async (id) => {
    const useCase = new DeleteChannelUseCase(channelRepository)
    await useCase.execute(id)
  }, [channelRepository])

  const getChannelById = useCallback(
    (id) => {
      return channels.find((channel) => channel.id === id) || null
    },
    [channels]
  )

  return {
    channels,
    loading,
    error,
    createChannel,
    updateChannel,
    deleteChannel,
    getChannelById,
  }
}
