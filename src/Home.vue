<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useMatchmaking } from './useMatchmaking'

const router = useRouter()
const { login, connect, enqueue, cancel, status } = useMatchmaking(router)

async function loginAndConnect() {
  await login()
  connect()
}
</script>

<template>
  <main style="display:grid;gap:12px;max-width:360px;margin:40px auto;">
    <h1>Othello Matchmaking</h1>
    <button @click="loginAndConnect">ログイン&接続</button>

    <div>状態: <b>{{ status }}</b></div>

    <div style="display:flex;gap:8px;">
      <button v-if="status !== 'waiting'" @click="enqueue">対戦開始</button>
      <button v-else @click="cancel">キャンセル</button>
    </div>
  </main>
</template>
