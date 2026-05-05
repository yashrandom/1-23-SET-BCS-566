'use client'
import { Container, List } from '@mui/material'
import { useNotifications } from '@/hooks/useNotifications'
import { NotificationCard } from '@/components/NotificationCard'

export default function PriorityInbox() {
  const { notifications, markRead } = useNotifications({ priority: 'HIGH', unread: true })
  
  return (
    <Container sx={{ p: 3 }}>
      <List sx={{ width: '100%' }}>
        {notifications.map(n => (
          <NotificationCard key={n.id} notification={n} onRead={() => markRead(n.id)} />
        ))}
      </List>
    </Container>
  )
}