<script setup lang="ts">
defineProps<{ matchId: string }>()
</script>

<template>
  <main style="max-width:600px;margin:40px auto;">
    <h2>対局開始</h2>
    <p>matchId: {{ matchId }}</p>
    <!-- この後 /ws/game 等で盤面同期を実装予定 -->
  </main>
</template>
