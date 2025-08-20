<script setup>
// 可以在这里添加组件逻辑
</script>

<template>
  <div class="common-layout">
    <el-container class="outer-container">
      <!-- 顶部Header -->
      <el-header class="header">
        <span class="title">AI英语对话</span>
      </el-header>

      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view></router-view>
      </el-main>

      <!-- 底部Footer -->
      <el-footer class="footer">
        <span class="feet">言晨设计</span>
      </el-footer>
    </el-container>
  </div>
</template>

<style scoped>
/* 基础布局设置 */
html, body {
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.common-layout {
  height: 100vh; /* 确保全屏高度 */
  display: flex;
  flex-direction: column;
  width: 100%;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.outer-container {
  display: flex;
  flex-direction: column;
  height: 100%;  /* 继承全屏高度 */
  width: 100%;
}

/* 头部样式优化 */
.header {
  background-image: linear-gradient(to right, #00547d, #007fa4, #00aaa0, #00d072, #a8eb12);
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 24px;
}

.title {
  font-size: 20px;
  font-weight: 600;
  color: white;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
}

/* 主内容区优化 */
.main-content {
  flex: 1;  /* 占满剩余空间 */
  overflow: auto; /* 内容溢出时滚动 */
  padding: 24px;
  width:100%;
  background-color: #f7f9fc;
}

/* 底部样式优化 */
.footer {
  height: 50px;
  background-color: #f1f3f7;
  border-top: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
}

.feet {
  font-size: 14px;
  color: #6c757d;
}
</style>