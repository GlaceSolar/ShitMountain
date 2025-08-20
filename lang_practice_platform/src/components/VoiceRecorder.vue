<template>
  <div class="voice-recorder">
    <div class="recorder-status">
      {{ isRecording ? '正在聆听...' : '点击并按住麦克风按钮开始说话' }}
    </div>

    <div class="waveform">
      <div
          v-for="(bar, index) in waveBars"
          :key="index"
          class="wave-bar"
          :style="{ height: bar.height + 'px' }"
      ></div>
    </div>

    <button
        class="rec-button"
        :class="{ recording: isRecording }"
        @mousedown="startRecording"
        @mouseup="stopRecording"
        @touchstart="startRecording"
        @touchend="stopRecording"
        :disabled="!isSpeechSupported"
        ref="recButtonRef"
    >
      <span v-if="isRecording">●</span>
      <span v-else>🎤</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue'
import { useVoiceStore } from '@/stores/voice'

const voiceStore = useVoiceStore()
const waveBars = ref([])

const isRecording = ref(false)
const isSpeechSupported = ref(true)

// 按钮ref和键盘状态标记
const recButtonRef = ref(null)  // 关联按钮DOM
const isSpacePressed = ref(false)   // 标记空格键是否处于按下状态

let audioContext = null
let analyser = null
let animationFrameId = null

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)

  voiceStore.initSpeechRecognition()
  isSpeechSupported.value = voiceStore.isSpeechSupported

  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          audioContext = new (window.AudioContext || window.webkitAudioContext)()
          const source = audioContext.createMediaStreamSource(stream)
          analyser = audioContext.createAnalyser()
          source.connect(analyser)

          analyser.fftSize = 256
          const bufferLength = analyser.frequencyBinCount
          const dataArray = new Uint8Array(bufferLength)

          const updateWaveform = () => {
            if (!isRecording.value) return

            analyser.getByteFrequencyData(dataArray)

            const bars = []
            const barCount = 40
            const step = Math.floor(bufferLength / barCount)

            for (let i = 0; i < barCount; i++) {
              let sum = 0
              for (let j = 0; j < step; j++) {
                sum += dataArray[i * step + j]
              }
              const average = sum / step
              bars.push({
                height: Math.max(5, average / 255 * 60)
              })
            }

            waveBars.value = bars
            animationFrameId = requestAnimationFrame(updateWaveform)
          }

          watch(() => voiceStore.isRecording, (newVal) => {
            isRecording.value = newVal
            if (newVal) {
              // 初始化波形
              waveBars.value = Array(40).fill().map(() => ({ height: 5 }))
              updateWaveform()
            } else if (animationFrameId) {
              cancelAnimationFrame(animationFrameId)
            }
          })
        })
        .catch(err => {
          console.error('获取麦克风权限失败:', err)
        })
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
})

const startRecording = () => {
  if (!isSpeechSupported.value) return
  voiceStore.startRecording()
  isRecording.value = true
}

const stopRecording = () => {
  if (!isSpeechSupported.value) return
  voiceStore.stopRecording()
  isRecording.value = false
}

const handleKeyDown = (e) => {
  // 仅处理空格键，且按钮未禁用
  if (e.key === ' ' || e.keyCode === 32) {
    e.preventDefault() // 阻止空格键默认行为（如页面滚动）
    // 避免重复触发（仅当第一次按下时执行）
    if (!isSpacePressed.value && isSpeechSupported.value) {
      isSpacePressed.value = true
      startRecording() // 触发开始录音
      // 模拟按钮按下的视觉效果（可选）
      if (recButtonRef.value) {
        recButtonRef.value.classList.add('pressed')
      }
    }
  }
}

const handleKeyUp = (e) => {
  // 仅处理空格键
  if (e.key === ' ' || e.keyCode === 32) {
    e.preventDefault()
    if (isSpacePressed.value) {
      isSpacePressed.value = false
      stopRecording() // 触发停止录音
      // 移除按钮按下的视觉效果（可选）
      if (recButtonRef.value) {
        recButtonRef.value.classList.remove('pressed')
      }
    }
  }
}
</script>

<style scoped>
.voice-recorder {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.recorder-status {
  margin-bottom: 15px;
  font-size: 1.1rem;
  color: #2c3e50;
  text-align: center;
  height: 30px;
}

.waveform {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 80px;
  width: 100%;
  gap: 3px;
  margin-bottom: 20px;
}

.wave-bar {
  width: 4px;
  background: #3498db;
  border-radius: 2px;
  transition: height 0.1s;
}

.rec-button {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: #3498db;
  border: none;
  color: white;
  font-size: 1.8rem;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
  transition: all 0.3s;
}

.rec-button.recording {
  background: #e74c3c;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0.7); }
  70% { box-shadow: 0 0 0 15px rgba(231, 76, 60, 0); }
  100% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0); }
}

.rec-button:disabled {
  background: #95a5a6;
  box-shadow: none;
  cursor: not-allowed;
}

.rec-button.pressed {
  transform: scale(0.95); /* 按下时轻微缩小，增强反馈 */
  box-shadow: 0 2px 10px rgba(52, 152, 219, 0.4);
}
</style>