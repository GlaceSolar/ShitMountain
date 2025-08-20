import { defineStore } from 'pinia'
import { generateAIReply as aiGenerateReply } from '@/stores/aiService.js'

export const useVoiceStore = defineStore('voice', {
    state: () => ({
        isRecording: false,
        messages: [],
        recognition: null,
        autoPlay: true,
        isSpeechSupported: true,
        pronunciationScore: 0,
        feedbackMessage: '',
        conversationId: null,   // 用于标识当前会话
        conversationStarted: false  // 用于标识对话是否已初始化
    }),
    actions: {
        initSpeechRecognition() {
            if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
                this.recognition = new SpeechRecognition()
                this.recognition.continuous = false
                this.recognition.interimResults = true
                this.recognition.lang = 'en-US'

                this.recognition.onresult = (event) => {
                    const transcript = Array.from(event.results)
                        .map(result => result[0])
                        .map(result => result.transcript)
                        .join('')

                    if (event.results[0].isFinal) {
                        this.addMessage('用户', transcript)
                        this.generateAIReply(transcript)
                    }
                }

                this.recognition.onerror = (event) => {
                    console.error('语音识别错误:', event.error)
                }

                this.recognition.onend = () => {
                    this.isRecording = false
                }
            } else {
                this.isSpeechSupported = false
            }
        },

        startRecording() {
            if (!this.isSpeechSupported) return

            // 如果对话尚未初始化，先初始化
            if (!this.conversationStarted) {
                this.startNewConversation();
            }

            this.isRecording = true
            this.recognition.start()
        },

        stopRecording() {
            if (this.isRecording && this.recognition) {
                this.recognition.stop()
            }
        },

        addMessage(sender, content) {
            this.messages.push({
                sender,
                content,
                timestamp: new Date(),
                conversationId: this.conversationId
            })
        },

        // 开始新对话
        async startNewConversation() {
            // 重置对话状态
            this.messages = [];
            this.conversationStarted = false;
            this.conversationId = Date.now().toString(); // 使用时间戳作为会话ID

            // 生成起始语句
            const starterMessage = this.generateStarterMessage();

            // 添加到消息列表
            this.addMessage('AI', starterMessage);

            // 发送起始语句给AI
            await this.generateAIReply(starterMessage, true);

            this.conversationStarted = true;
        },

        // 生成起始语句
        generateStarterMessage() {
            const starters = [
                "Hello! I'm your English practice partner. What would you like to talk about today?",
                "Hi there! Ready to practice your English? Tell me something about yourself.",
                "Good to see you! Let's start a conversation. What's on your mind?",
                "Welcome! I'm here to help you practice English. What would you like to discuss?",
                "Let's begin! Feel free to start a conversation on any topic you like."
            ];
            return starters[Math.floor(Math.random() * starters.length)];
        },

        // 生成AI回复（修改后）
        async generateAIReply(userMessage, isStarter = false) {
            // 显示加载状态
            if (!isStarter) {
                this.addMessage('AI','思考中...');
            }

            // 构建AI提示词，包含整个对话历史
            let prompt = "你是一个英语对话机器人，接下来我对你说的所有话都是英文，并且你也将要用英文来回答我，我给你发送的话语中会包含上下文，其中包括ai所说的部分和用户所说的部分，你要根据对话内容来分析你应该说的英文回复，记得用标准的英语形式回答。";

            // 添加整个对话历史
            this.messages.forEach(msg => {
                const role = msg.sender === '用户' ? '用户' : 'AI';
                prompt += `${role}: ${msg.content}\n`;
            });

            // 添加当前用户消息
            if (!isStarter) {
                prompt += `Student: ${userMessage}\n`;
            }

            prompt += `AI: `;

            try {
                // 调用AI服务
                const aiResponse = await aiGenerateReply({
                    prompt // 使用完整的对话历史作为提示
                });

                // 移除"思考中..."消息
                if (!isStarter) {
                    this.messages = this.messages.filter(msg => msg.content !== '思考中...');
                }

                // 添加AI回复
                this.addMessage('AI', aiResponse);

                // 自动播放AI回复
                if (this.autoPlay) {
                    this.speakText(aiResponse);
                }

            } catch(error) {
                console.error('AI调用失败', error);

                // 移除"思考中..."消息
                if (!isStarter) {
                    this.messages = this.messages.filter(msg => msg.content !== '思考中...');
                }

                // 添加错误提示
                this.addMessage('AI', '抱歉，AI服务暂时不可用。请检查Ollama是否运行中。');
            }
        },

        speakText(text) {
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(text)
                utterance.lang = 'en-US'
                utterance.rate = 0.9
                utterance.pitch = 1.0

                // 获取语音列表并选择英语语音
                const voices = speechSynthesis.getVoices()
                const englishVoice = voices.find(voice =>
                    voice.lang.includes('en') && voice.name.includes('Google')
                )

                if (englishVoice) {
                    utterance.voice = englishVoice
                }

                speechSynthesis.speak(utterance)
            }
        },
    }
})