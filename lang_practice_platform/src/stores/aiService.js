/**
 * 提取AI回复中的对话内容
 * @param {string} fullResponse - AI返回的完整响应
 * @returns {string} 提取后的对话内容
 */
export const extractDialogContent = (fullResponse) => {
    const markers = ['</think>', 'Response:', 'Answer:', '回复:'];
    for (const marker of markers) {
        const markerIndex = fullResponse.indexOf(marker);
        if (markerIndex !== -1) {
            let content = fullResponse.substring(markerIndex + marker.length).trim();
            if (content.startsWith(':') || content.startsWith('"')) {
                content = content.substring(1).trim();
            }
            return content;
        }
    }
    return fullResponse;
};

/**
 * 调用AI接口生成回复（核心AI交互逻辑）
 * @param {Object} params - 调用参数
 * @param {string} params.prompt - 完整的对话提示（包含整个对话历史）
 * @param {string} params.level - 用户水平（beginner/intermediate/advanced）
 * @param {string} params.activeTopic - 当前练习主题
 * @returns {Promise<string>} AI处理后的回复内容
 */
export const generateAIReply = async ({ prompt, level, activeTopic }) => {
    try {
        // 调用本地Ollama API
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'deepseek-r1:1.5b',
                prompt: prompt,
                stream: false,
                options: {
                    temperature: 0.7, // 控制回复的创造性
                    max_tokens: 200,  // 限制回复长度
                    num_ctx: 2048     // 上下文长度
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Ollama API错误: ${response.status}`);
        }

        const data = await response.json();
        const fullResponse = data.response.trim();

        // 调用提取内容的方法
        return extractDialogContent(fullResponse);
    } catch (error) {
        console.error('AI调用失败:', error);
        throw error; // 抛出错误让调用方处理
    }
};