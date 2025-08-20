<template>
  <div :class="['message', message.sender]">
    <div class="message-header">
      <span class="sender">{{ message.sender === '用户' ? '用户' : 'AI' }}</span>
      <span class="timestamp">{{ formatTime(message.timestamp) }}</span>
    </div>

    <div class="message-content">
      {{ message.content }}
    </div>

    <div v-if="message.sender === 'AI'" class="message-actions">
      <button @click="playAudio">播放</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { useVoiceStore } from '@/stores/voice'

const props = defineProps({
  message: Object
})

const voiceStore = useVoiceStore()

const formatTime = (date) => {
  return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
}

const playAudio = () => {
  voiceStore.speakText(props.message.content)
}
</script>

<style scoped>
.message {
  max-width: 80%;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 15px;
  position: relative;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.user {
  background: #e3f2fd;
  align-self: flex-end;
  margin-left: auto;
  border-bottom-right-radius: 4px;
}

.ai {
  background: #f5f5f5;
  align-self: flex-start;
  border-bottom-left-radius: 4px;
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.85rem;
  color: #666;
}

.sender {
  font-weight: bold;
}

.message-content {
  line-height: 1.5;
}

.message-actions {
  margin-top: 10px;
  display: flex;
  gap: 8px;
}

.message-actions button {
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid #ddd;
  border-radius: 15px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
}

.message-actions button:hover {
  background: #fff;
  border-color: #3498db;
}
</style>