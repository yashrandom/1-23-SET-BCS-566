'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api, Notification } from '@/services/api'

export const useNotifications = (filters = {}) => {
  const qc = useQueryClient()
  
  const { data, isLoading } = useQuery({
    queryKey: ['notifications', filters],
    queryFn: () => api.get(filters)
  })
  
  const markRead = useMutation({
    mutationFn: api.read,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] })
  })
  
  return { notifications: data?.notifications || [], isLoading, markRead: markRead.mutate }
}