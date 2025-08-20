<script setup>
import { computed,onMounted } from 'vue'
import { useVoiceStore } from '@/stores/voice'
import ChatMessage from '@/components/ChatMessage.vue'
import VoiceRecorder from '@/components/VoiceRecorder.vue'

const voiceStore = useVoiceStore()

const messages = computed(() => voiceStore.messages)

const autoPlay = computed({
  get: () => voiceStore.autoPlay,
  set: (value) => voiceStore.autoPlay = value
})

// 页面加载时开始新对话
onMounted(() => {
  voiceStore.startNewConversation();
});

// 手动开始新对话
const startNewConversation = () => {
  voiceStore.startNewConversation();
}
</script>

<template>
  <div class="practice-view">

    <div class="header">
      <h1>和AI用英语交流</h1>
      <p class="subtitle">连接本地部署Deepseek r1</p>
    </div>

<!--  聊天消息组件-->
    <div class="chat-container" v-if="messages.length > 0">
      <div class="messages">
        <ChatMessage
            v-for="(message, index) in messages"
            :key="index"
            :message="message"
        />
      </div>
      <div class="controls">
        <button class="new-conversation-btn" @click="startNewConversation">
          开始新对话
        </button>
      </div>
    </div>


    <VoiceRecorder />

    <br>
    <div class="settings">
      <h3>设置</h3>
      <div class="settings-options">
        <label>
          <input type="checkbox" v-model="autoPlay">
          自动播放AI回复
        </label>
      </div>
    </div>
  </div>
</template>



<style scoped>
.practice-view {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  font-size: 2.2rem;
  color: #2c3e50;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.1rem;
  color: #7f8c8d;
}

.chat-container {
  background: white;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
  max-height: 500px;
  overflow-y: auto;
}

.messages {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.controls {
  display: flex;
  justify-content: space-between; /* 保持原有布局，若只有一个按钮可改为 flex-end */
  align-items: center;
  margin-bottom: 20px;
}

.new-conversation-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
  box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
  margin-left: auto; /* 关键：在 flex 容器中自动推到右侧 */
}

/* 其他样式不变 */
.new-conversation-btn:hover {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(52, 152, 219, 0.4);
}


.settings {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.settings h3 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.settings-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.settings-options label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.settings-options input {
  cursor: pointer;
}
</style>