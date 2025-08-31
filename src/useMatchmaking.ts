import { ref, onUnmounted } from 'vue'
import type { Router } from 'vue-router'

type ServerMsg =
  | { type: 'enqueued'; position?: number }
  | { type: 'canceled' }
  | { type: 'match_found'; matchId: string; opponent: { id: number; name?: string }; side: 'black'|'white' }
  | { type: 'pong' }
  | { type: 'error'; code: string; message: string }

export function useMatchmaking(router: Router) {
  const token = ref<string | null>(localStorage.getItem('token'))
  const ws = ref<WebSocket | null>(null)
  const status = ref<'disconnected'|'idle'|'waiting'>('disconnected')

  async function login() {
    const res = await fetch('http://localhost:8080/api/login', { method: 'POST' })
    const { token: t } = await res.json()
    localStorage.setItem('token', t)
    token.value = t
  }

  function connect() {
    if (!token.value) throw new Error('no token')
    ws.value = new WebSocket(`ws://localhost:8080/ws?token=${token.value}`)
    ws.value.onopen = () => { status.value = 'idle' }
    ws.value.onmessage = (e) => {
      const msg = JSON.parse(e.data) as ServerMsg
      if (msg.type === 'enqueued') status.value = 'waiting'
      if (msg.type === 'canceled') status.value = 'idle'
      if (msg.type === 'match_found') {
        router.push({ name: 'Game', params: { matchId: msg.matchId } })
      }
    }
    ws.value.onclose = () => { status.value = 'disconnected' }
  }

  function enqueue() {
    ws.value?.send(JSON.stringify({ type: 'enqueue', mode: 'othello' }))
  }
  function cancel() {
    ws.value?.send(JSON.stringify({ type: 'cancel' }))
  }

  const hb = setInterval(() => {
    ws.value?.send(JSON.stringify({ type: 'heartbeat' }))
  }, 25_000)

  onUnmounted(() => {
    clearInterval(hb)
    ws.value?.close()
  })

  return { login, connect, enqueue, cancel, status }
}
