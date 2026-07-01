import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import eventBus from './eventBus/EventBus'
import WsUtil from './util/WsUtil.ts'

// --- 项目启动一次性配置 Demo ---
const initApp = () => {
  console.log('[System] 正在初始化 DND5 客户端...');
  let wsUtil = WsUtil.get();
  wsUtil.setHost('127.0.0.1:3000')
  wsUtil.connect();
  console.log('[System] 全局配置加载完成:');
};

// 在挂载 React 根节点前执行初始化
initApp();
// ----------------------------

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
