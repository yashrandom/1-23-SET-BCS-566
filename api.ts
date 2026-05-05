export interface Notification {
  id: string; title: string; message: string; priority: 'LOW'|'MEDIUM'|'HIGH'|'URGENT'
  category: string; timestamp: string; isRead: boolean; sender: string
}

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export const api = {
  get: async (params = {}) => {
    const url = new URL(`${API}/notifications`)
    Object.entries(params).forEach(([k,v]) => v && url.searchParams.set(k,v))
    const res = await fetch(url)
    return res.json()
  },
  read: async (id: string) => fetch(`${API}/notifications/${id}/read`, {method:'PATCH'})
}