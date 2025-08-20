<script setup lang="ts">
import { ElButton } from 'element-plus';
import {useRouter} from "vue-router";

// 网页路由
const router = useRouter();
const redirect = () => {
  router.push('/main');
};

const exit = () => {
  if (confirm("确定要退出吗？")) {
    // 打开新标签页（空URL会触发浏览器默认新标签页行为，即显示用户首页）
    window.open('https://www.baidu.com', '_blank');
  }
};
</script>

<template>
  <div id="app">
    <div class="background-overlay"></div>

    <div class="content-container">
      <div class="header">
        <h1>欢迎使用AI英语对话平台</h1>
        <p>这是一个基于Vue3开发的纯前端项目，纯粹为了好玩</p>
      </div>

      <div class="button-container">
        <el-button class="enter-button exit-button" @click="exit">退出网页</el-button>
        <el-button class="enter-button" @click="redirect">立即体验</el-button>
      </div>

      <div class="footer">
        <p>©2025 glacier</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
  height: 100vh;
  background: linear-gradient(135deg, #9b59b6, #e74c3c, #f39c12);
  background-size: 400% 400%;
  animation: gradientBG 15s ease infinite;
}

@keyframes gradientBG {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

#app {
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background:
      radial-gradient(
          circle at 50% 50%,
          rgba(14, 30, 66, 0.4) 0%,  /* 中心改为深靛蓝（更暗） */
          rgba(10, 25, 47, 0.6) 40%, /* 中层过渡到近黑色 */
          rgba(2, 6, 23, 0.9) 100%   /* 边缘接近纯黑（增强暗调） */
      ),
        /* 网格纹理改为暗青色，降低透明度避免突兀 */
      linear-gradient(rgba(45, 156, 219, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(45, 156, 219, 0.03) 1px, transparent 1px);
  background-size: 100% 100%, 40px 40px, 40px 40px; /* 网格大小不变 */
  z-index: 0;
}

.content-container {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 40px 20px;
  color: white;
  text-align: center;
}

.header {
  margin-top: 5vh;
  animation: fadeInDown 1s ease;
}

.header h1 {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
  /* 亮蓝→亮青→亮紫（冷色明亮感） */
  background: linear-gradient(to right, #80e5ff, #80ffd4, #c880ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header p {
  font-size: 1.5rem;
  max-width: 700px;
  line-height: 1.6;
  opacity: 0.9;
}

.features {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 40px 0;
  animation: fadeIn 1.5s ease;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 25px;
  width: 220px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-10px);
}

.feature-card i {
  font-size: 2.5rem;
  margin-bottom: 15px;
  color: #ffd700;
}

.feature-card h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
}

.feature-card p {
  font-size: 0.95rem;
  opacity: 0.8;
}

.button-container {
  position: absolute;
  bottom: 28.5%; /* 约4/7的位置 */
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 40px;
  z-index: 10;
  animation: fadeInUp 1s ease;
}

.enter-button {
  padding: 18px 50px;
  font-size: 1.3rem;
  font-weight: 600;
  border-radius: 50px;
  background: linear-gradient(45deg, #ff8c00, #ffd700);
  border: none;
  color: #1a2a6c;
  box-shadow: 0 10px 25px rgba(255, 140, 0, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

/* 立即体验按钮（原有橙黄色系） */
.enter-button:not(.exit-button) {
  background: linear-gradient(45deg, #1e88e5, #64b5f6); /* 深蓝→浅蓝渐变 */
  color: white; /* 白色文字 */
  box-shadow: 0 10px 25px rgba(30, 136, 229, 0.4); /* 蓝色阴影 */

}

.enter-button:not(.exit-button):hover {
  box-shadow: 0 15px 30px rgba(255, 140, 0, 0.6);
}
/* 退出网页按钮（新增蓝色系） */
.exit-button {
  background: linear-gradient(45deg,#f87171, #dc2626);
  color: #1a2a6c; /* 深色文字 */
  box-shadow: 0 10px 25px rgba(255, 140, 0, 0.4);
}

.exit-button:hover {
  box-shadow: 0 15px 30px rgba(30, 136, 229, 0.6); /* 加深蓝色阴影 */
}

.enter-button:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(255, 140, 0, 0.6);
}

.enter-button:active {
  transform: translateY(0);
}

.enter-button::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -60%;
  width: 40px;
  height: 200%;
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(30deg);
  transition: all 0.6s;
}

.enter-button:hover::after {
  left: 120%;
}

.footer {
  position: absolute;
  bottom: 20px;
  width: 100%;
  text-align: center;
  font-size: 0.9rem;
  opacity: 0.7;
  animation: fadeIn 2s ease;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header h1 {
    font-size: 2.5rem;
  }

  .header p {
    font-size: 1.2rem;
    padding: 0 20px;
  }

  .features {
    flex-wrap: wrap;
  }

  .feature-card {
    width: 250px;
  }

  .button-container {
    bottom: 25%;
  }
}
</style>
