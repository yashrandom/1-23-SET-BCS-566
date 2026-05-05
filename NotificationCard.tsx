'use client'
import { Card, CardContent, Chip, Typography, Avatar, Badge } from '@mui/material'
import { Notification } from '@/services/api'

export const NotificationCard = ({ notification, onRead }: { notification: Notification, onRead?: () => void }) => (
  <Card onClick={onRead} sx={{ cursor: 'pointer', mb: 2 }}>
    <CardContent sx={{ p: 2 }}>
      <div className="flex items-start gap-3">
        <Badge color="primary" variant="dot" invisible={notification.isRead}>
          <Avatar>{notification.category[0]}</Avatar>
        </Badge>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-1">
            <Typography variant="h6">{notification.title}</Typography>
            <Chip label={notification.priority} color="warning" size="small" />
          </div>
          <Typography variant="body2" color="text.secondary">{notification.message}</Typography>
          <Typography variant="caption">{notification.sender} • {notification.timestamp}</Typography>
        </div>
      </div>
    </CardContent>
  </Card>
)