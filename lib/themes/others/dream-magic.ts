import type { Theme } from '@/lib/types'

export const dreamMagic: Theme = {
    id: 'dream-magic',
    name: 'Dream Magic',
    description: '',
    lightPreviewUrl: '/dream-magic.png',
    darkPreviewUrl: '/dream-magic.png',
    css: `
/* ==========
   梦幻魔法 主题配色
   灵感来源：动画 Summer Camp Island
   ========== */

@import url("https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&display=swap");
@import url("http://cdn.bootcdn.net/ajax/libs/lxgw-wenkai-screen-webfont/1.7.0/style.min.css");
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Fira+Code:wght@400;500&display=swap");

/* === 动画 === */
@keyframes dreamy-breathing {

  0%,
  100% {
    opacity: 0.5;
    box-shadow: 0 0 2px rgba(var(--dreamy-pink-rgb), 0.4);
  }

  50% {
    opacity: 1;
    box-shadow: 0 0 6px rgba(var(--dreamy-pink-rgb), 0.8);
  }
}

@keyframes pulse {

  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }

  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-20px);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

/* 闪烁动画 */
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }

  100% {
    background-position: 1000px 0;
  }
}

body[theme-mode="light"] {
  --dreamy-pink: rgba(255, 145, 164, 0.85);
  --dreamy-pink-bright: rgba(255, 120, 145, 0.9);
  --dreamy-pink-purple: #b88bdb;
  --dreamy-pink-secondary: #ffd166;
  --dreamy-pink-secondary-rgb: 255, 209, 102;
  --dreamy-pink-rgb: 255, 145, 164;
  --dreamy-pink-purple-rgb: 184, 139, 219;

  --color-background: transparent;
  --color-background-soft: rgba(230, 245, 255, 0.7);
  --color-background-mute: rgba(245, 250, 255, 0.6);

  --navbar-background: transparent;
  --chat-background: transparent;

  --chat-background-user: rgba(178, 236, 219, 0.6);

  --chat-background-assistant: rgba(220, 208, 255, 0.6);

  --chat-customize-collapse-background: rgba(255, 220, 230, 0.5);

  --color-background-opacity: rgba(255, 245, 250, 0.4);
  --color-background-rgb: 255, 250, 252;

  --antd-arrow-background-color: rgba(255, 230, 240, 0.4);
  /* 文字颜色  */
  --chat-text-user: #4a5568;
  --color-text-1: #2d3748;
  --color-text-2: #718096;
  /* 代码头部颜色 */
  --chat-customize-codeHeader: #718096;
  /* 黑白色 */
  --color-white: rgba(255, 252, 250, 0.9);
  --color-black: #2d3748;
  /* 阴影效果 */
  --chat-customize-box-shadow: 0 2px 8px rgba(255, 145, 164, 0.15);
  --chat-customize-box-shadow2: 0 4px 12px rgba(184, 139, 219, 0.12);
  --chat-customize-box-shadow3: inset 0 1px 2px rgba(255, 145, 164, 0.1),
    0 0 0 1px rgba(255, 200, 220, 0.5);
  --chat-customize-box-shadow4: inset 0 1px 2px rgba(184, 139, 219, 0.1),
    0 0 0 1px rgba(220, 208, 255, 0.5);
  /* RGB 值 */
  --color-black-rgb: 45, 55, 72;
  --color-white-rgb: 255, 252, 250;
  /* 分割线颜色 */
  --color-line-subtle: rgba(255, 145, 164, 0.3);
  /* 缓动函数 */
  --easing-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --easing-decelerate: cubic-bezier(0, 0, 0.2, 1);
  --easing-accelerate: cubic-bezier(0.4, 0, 1, 1);

  background-image: linear-gradient(135deg,
      rgba(255, 245, 250, 0.9) 0%,
      rgba(230, 245, 255, 0.9) 50%,
      rgba(245, 235, 255, 0.9) 100%);
}

body[theme-mode="dark"] {
  --dreamy-pink: rgba(255, 120, 180, 0.75);
  --dreamy-pink-bright: rgba(255, 140, 200, 0.85);
  --dreamy-pink-purple: #c9a0dc;
  --dreamy-pink-secondary: #ffda7a;
  --dreamy-pink-secondary-rgb: 255, 218, 122;
  --dreamy-pink-rgb: 255, 120, 180;
  --dreamy-pink-purple-rgb: 201, 160, 220;
  /* 背景色 */
  --color-background: transparent;
  --color-background-soft: rgba(45, 35, 65, 0.7);
  --color-background-mute: rgba(55, 45, 75, 0.6);

  --navbar-background: transparent;
  --chat-background: transparent;

  --chat-background-user: rgba(80, 150, 130, 0.4);

  --chat-background-assistant: rgba(100, 80, 140, 0.4);

  --chat-customize-collapse-background: rgba(120, 80, 120, 0.4);

  --color-background-opacity: rgba(40, 35, 60, 0.6);
  --color-background-rgb: 30, 25, 45;

  --antd-arrow-background-color: rgba(60, 50, 80, 0.5);

  --chat-text-user: #e8d5f0;
  --color-text-1: rgba(240, 220, 255, 0.95);
  --color-text-2: rgb(200, 180, 220);

  --chat-customize-codeHeader: #b8a0c8;
  /* 黑白色 */
  --color-black: #1a1525;
  --color-white: #f5e8ff;
  /* 阴影效果 */
  --chat-customize-box-shadow: 0 2px 12px rgba(255, 120, 180, 0.2);
  --chat-customize-box-shadow2: 0 4px 16px rgba(201, 160, 220, 0.15);
  --chat-customize-box-shadow3: inset 0 0 0 1px rgba(255, 120, 180, 0.3);
  --chat-customize-box-shadow4: inset 0 0 0 1px rgba(201, 160, 220, 0.4);
  /* RGB 值 */
  --color-black-rgb: 26, 21, 37;
  --color-white-rgb: 245, 232, 255;
  /* 分割线颜色 */
  --color-line-subtle: rgba(255, 120, 180, 0.4);
  /* 缓动函数 */
  --easing-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --easing-decelerate: cubic-bezier(0, 0, 0.2, 1);
  --easing-accelerate: cubic-bezier(0.4, 0, 1, 1);

  background-image: linear-gradient(135deg,
      rgba(30, 25, 50, 0.95) 0%,
      rgba(45, 35, 70, 0.95) 50%,
      rgba(50, 30, 60, 0.95) 100%);
}

.bubble:not(.multi-select-mode) .message-assistant .message-content-container {
  border: 2px solid var(--chat-background-assistant);
  border-radius: 12px;
  padding: 10px 16px;
}

.bubble:not(.multi-select-mode) .message-assistant .MessageFooter {
  margin: 5px 0;
}

/* 菜单样式 */
li[class^="MenuItem-"] {
  position: relative;
  transition: all 0.3s var(--easing-standard);
}

li[class^="MenuItem-"]::after {
  content: "";
  position: absolute;
  height: 2px;
  width: 100%;
  background: var(--dreamy-pink);
  box-shadow: none;
  transition: transform 400ms var(--easing-standard);
  pointer-events: none;
  left: 0;
  bottom: 0;
  transform-origin: left;
  transform: scaleX(0) translateZ(0);
  will-change: transform;
  z-index: 2;
}

li[class^="MenuItem-"]:hover {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background: var(--color-background-soft) !important;
  color: var(--color-text-1);
  position: relative;
}

li[class^="MenuItem-"]:hover::after {
  transform: scaleX(1) translateZ(0);
}

li[class^="MenuItem-"].active,
#content-container [class^="ListItemContainer-"].active {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background: var(--color-background-mute) !important;
  color: var(--color-text-1);
  border-left: 2px solid var(--dreamy-pink) !important;
}

li[class^="MenuItem-"].active::after,
#content-container [class^="ListItemContainer-"].active::after {
  transform: scaleX(1) translateZ(0) !important;
}

/* 话题列表*/
div[class*="TopicListItem-"]:hover:not(.active) {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background: var(--color-background-soft) !important;
  color: var(--color-text-1);
  position: relative;
  transition: all 0.3s var(--easing-standard);
}

div[class*="TopicListItem-"]:hover:not(.active)::after {
  transform: scaleX(1) translateZ(0);
}

div[class*="TopicListItem-"].active {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background: var(--color-background-mute) !important;
  color: var(--color-text-1);
  border-left: 2px solid var(--dreamy-pink) !important;
}
  
div[class*="TopicListItem-"].active::after {
  transform: scaleX(1) translateZ(0) !important;
}

.assistants-tab div[role="button"] .ant-dropdown-trigger {
  position: relative;
  transition: all 0.3s var(--easing-standard);
}

.assistants-tab div[role="button"] .ant-dropdown-trigger:hover {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background-color: var(--color-background-soft) !important;
  color: var(--color-text-1);
  position: relative;
}

.assistants-tab div[role="button"] .ant-dropdown-trigger.active {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background-color: var(--color-background-mute) !important;
  color: var(--color-text-1);
  border-left: 2px solid var(--dreamy-pink) !important;
}

/* 下拉触发器 */
.ant-dropdown-trigger:not(.inputbar-container):not([class*="InputBarContainer-"]):not([class*="ScrollBarContainer-"]):not([class*="ScrollContainer-"])::after {
  content: "";
  position: absolute;
  height: 2px;
  width: 100%;
  background: var(--dreamy-pink);
  box-shadow: none;
  transition: transform 400ms var(--easing-standard);
  pointer-events: none;
  left: 0;
  bottom: 0;
  transform-origin: left;
  transform: scaleX(0) translateZ(0);
  will-change: transform;
}

.ant-dropdown-trigger.active:not(.inputbar-container):not([class*="InputBarContainer-"]):not([class*="ScrollBarContainer-"]):not([class*="ScrollContainer-"])::after {
  transform: scaleX(1) translateZ(0) !important;
}

.ant-dropdown-trigger:not(.inputbar-container):not([class*="InputBarContainer-"]):not([class*="ScrollBarContainer-"]):not([class*="ScrollContainer-"]):hover::after {
  transform: scaleX(1) translateZ(0);
  transition-duration: 800ms;
}

/* 分段控制器 */
.ant-segmented-group .ant-segmented-item-label {
  transition: all 0.3s ease;
}

.ant-segmented-group .ant-segmented-item-label .anticon,
.ant-segmented-group .ant-segmented-item-label .iconfont {
  position: relative;
  transition: all 0.3s ease;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
}

.ant-segmented-group .ant-segmented-item-label[aria-selected="true"] {
  border: 1px solid rgba(var(--dreamy-pink-rgb), 0.3);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1),
    inset 0 -1px 0 rgba(0, 0, 0, 0.1),
    0 0 8px rgba(var(--dreamy-pink-rgb), 0.2);
  background: linear-gradient(135deg,
      rgba(var(--dreamy-pink-rgb), 0.08) 0%,
      rgba(var(--dreamy-pink-rgb), 0.03) 50%,
      rgba(var(--dreamy-pink-rgb), 0.08) 100%);
  border-radius: inherit;
}

.ant-segmented-group .ant-segmented-item-label:hover:not([aria-selected="true"]) {
  box-shadow: var(--chat-customize-box-shadow4) !important;
  background: var(--color-background-soft) !important;
  color: var(--color-text-1);
  position: relative;
  border-radius: inherit;
}

/* 搜索模态框 */
.ant-modal.ant-modal-root:has(input[type="search"]) li[class^="MenuItem-"],
.ant-modal.ant-modal-root:has(input[placeholder*="搜索"]) li[class^="MenuItem-"],
.ant-modal .ant-modal-content .ant-input-search~div li[class^="MenuItem-"],
.ant-modal-search .ant-modal-content li[class^="MenuItem-"] {
  background-color: transparent !important;
  border-bottom: 1px solid rgba(var(--dreamy-pink-rgb), 0.1) !important;
  margin-bottom: 4px;
  padding: 10px !important;
  transition: all 0.2s ease-in-out;
  border-radius: 4px !important;
}

.ant-modal.ant-modal-root:has(input[type="search"]) li[class^="MenuItem-"]:hover,
.ant-modal.ant-modal-root:has(input[placeholder*="搜索"]) li[class^="MenuItem-"]:hover,
.ant-modal .ant-modal-content .ant-input-search~div li[class^="MenuItem-"]:hover,
.ant-modal-search .ant-modal-content li[class^="MenuItem-"]:hover {
  background-color: rgba(var(--dreamy-pink-rgb), 0.08) !important;
  transform: translateX(5px);
  border-left: 2px solid var(--dreamy-pink) !important;
}

body[theme-mode="light"] .ant-modal.ant-modal-root:has(input[type="search"]) li[class^="MenuItem-"],
body[theme-mode="light"] .ant-modal.ant-modal-root:has(input[placeholder*="搜索"]) li[class^="MenuItem-"],
body[theme-mode="light"] .ant-modal .ant-modal-content .ant-input-search~div li[class^="MenuItem-"],
body[theme-mode="light"] .ant-modal-search .ant-modal-content li[class^="MenuItem-"] {
  color: rgba(30, 60, 90, 0.9) !important;
}

/* 代码块头部网格背景动画 */
.markdown pre [class^="CodeHeader-"]::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(rgba(var(--dreamy-pink-rgb), 0.07) 1px,
      transparent 1px),
    linear-gradient(90deg,
      rgba(var(--dreamy-pink-rgb), 0.07) 1px,
      transparent 1px);
  background-size: 15px 15px;
  opacity: 0.7;
  pointer-events: none;
  z-index: 1;
}

body[theme-mode="light"] .markdown pre [class^="CodeHeader-"] .iconfont {
  color: rgb(59, 78, 105);
}

.active .menu {
  background-color: transparent !important;
  border-radius: var(--list-item-border-radius);
  transition: all 0.3s var(--easing-standard);
}

.active .menu:hover {
  color: var(--dreamy-pink) !important;
}

.ant-modal .ant-modal-content {
  box-shadow: 0 0 15px rgba(var(--dreamy-pink-rgb), 0.15) !important;
  transition: all 0.3s var(--easing-standard);
}

/* 标题样式 */
.markdown h2,
.bubble .message-content-container h2 {
  font-family: "Nunito", "Noto Sans SC", "LXGW WenKai Screen", sans-serif !important;
  font-size: 1.5em;
  font-weight: 700;
  color: var(--color-text-1);
  border-left: 4px solid rgba(var(--dreamy-pink-rgb), 0.7);
  border-top: 2px solid rgba(var(--dreamy-pink-rgb), 0.4);
  padding-top: 0.4em;
  padding-left: 0.8em;
  border-radius: 4px;
  background: linear-gradient(120deg,
      rgba(var(--dreamy-pink-purple-rgb), 0.08),
      rgba(var(--dreamy-pink-purple-rgb), 0.02)) !important;
  transition: all 0.3s var(--easing-standard);
  animation: fadeIn 0.5s ease-out;
}

.markdown h3,
.bubble .message-content-container h3 {
  font-family: "Nunito", "Noto Sans SC", "LXGW WenKai Screen", sans-serif !important;
  font-size: 1.2em;
  font-weight: 600;
  color: var(--color-text-2);
  padding-left: 1.8em;
  border-radius: 4px;
  background: linear-gradient(120deg,
      rgba(var(--dreamy-pink-secondary-rgb), 0.06),
      rgba(var(--dreamy-pink-secondary-rgb), 0.01)) !important;
  transition: all 0.3s var(--easing-standard);
  animation: fadeIn 0.6s ease-out;
}

/* 链接样式 */
a {
  color: var(--dreamy-pink-bright);
  transition: color 0.3s ease, transform 0.2s ease;
  display: inline-block;
}

a:hover {
  color: var(--dreamy-pink-purple);
  transform: translateY(-1px);
}

/* 按钮样式 */
button,
#app-sidebar [class^="Icon-"],
div[class^="NavbarIcon-"],
.message-action-button,
.ant-btn.ant-btn-circle.ant-btn {
  transition: all 0.3s ease;
}

button:hover,
#app-sidebar [class^="Icon-"]:hover,
div[class^="NavbarIcon-"]:hover,
.message-action-button:hover,
.ant-btn.ant-btn-circle.ant-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(var(--dreamy-pink-rgb), 0.3);
}

button:active,
#app-sidebar [class^="Icon-"]:active,
div[class^="NavbarIcon-"]:active,
.message-action-button:active,
.ant-btn.ant-btn-circle.ant-btn:active {
  transform: translateY(0);
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(var(--color-background-rgb), 0.3);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg,
      rgba(var(--dreamy-pink-rgb), 0.6),
      rgba(var(--dreamy-pink-purple-rgb), 0.6));
  border-radius: 10px;
  transition: all 0.3s ease;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg,
      rgba(var(--dreamy-pink-rgb), 0.8),
      rgba(var(--dreamy-pink-purple-rgb), 0.8));
}

/* 输入框 */

#inputbar.inputbar-container {
    background: var(--color-background-mute);
    box-shadow: 0 4px 8px rgba(var(--dreamy-pink-rgb), 0.3);

}

input,
textarea,
.editing-message {
  transition: all 0.3s var(--easing-standard);
}

input:focus,
textarea:focus,
.editing-message:focus {
  box-shadow: 0 0 0 2px rgba(var(--dreamy-pink-rgb), 0.3);
  border-color: var(--dreamy-pink) !important;
  border-radius: 8px;
}

/* 卡片动画 */
.ant-card {
  transition: all 0.3s var(--easing-standard);
}

.ant-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(var(--dreamy-pink-rgb), 0.15);
}

/* 代码编辑器配色 - 暗色模式 */
body[theme-mode="dark"] .cm-line {
  background: transparent !important;
  color: var(--color-text-1) !important;
}

body[theme-mode="dark"] .cm-content span {
  background-color: transparent !important;
}

body[theme-mode="dark"] .cm-content .ͼph {
  color: #ff9ed4 !important;
}

body[theme-mode="dark"] .cm-content .ͼpq {
  color: #b2ecdb !important;
}

body[theme-mode="dark"] .cm-content .ͼpd {
  color: var(--dreamy-pink-purple) !important;
}

body[theme-mode="dark"] .cm-content .ͼp9 {
  color: #a8d8ff !important;
}

body[theme-mode="dark"] .cm-content .ͼpf {
  color: #ffd166 !important;
}

body[theme-mode="dark"] .cm-content .ͼpg,
body[theme-mode="dark"] .cm-content .ͼpi {
  color: #c8b8d8 !important;
}

body[theme-mode="dark"] .cm-content .ͼpc {
  color: #9a8aaa !important;
  font-style: italic !important;
}

body[theme-mode="dark"] .cm-content .ͼpj,
body[theme-mode="dark"] .cm-content .ͼpk {
  color: #ffb3ba !important;
}

body[theme-mode="dark"] .cm-content .ͼpl,
body[theme-mode="dark"] .cm-content .ͼpm {
  color: rgba(178, 236, 219, 0.9) !important;
}

body[theme-mode="dark"] .cm-content .ͼpn,
body[theme-mode="dark"] .cm-content .ͼpo {
  color: #a8d8ea !important;
}

body[theme-mode="dark"] .cm-gutters {
  background: rgba(30, 25, 45, 0.8) !important;
  border-right: 1px solid rgba(var(--dreamy-pink-rgb), 0.3) !important;
}

body[theme-mode="dark"] .cm-lineNumbers .cm-gutterElement {
  color: rgba(200, 180, 220, 0.5) !important;
}

body[theme-mode="dark"] .cm-cursor {
  border-left-color: var(--dreamy-pink-bright) !important;
  animation: pulse 1.5s ease-in-out infinite;
}

body[theme-mode="dark"] .cm-selectionBackground {
  background: rgba(var(--dreamy-pink-rgb), 0.3) !important;
}

body[theme-mode="dark"] .cm-activeLine {
  background: rgba(var(--dreamy-pink-rgb), 0.05) !important;
}

/* 代码编辑器配色 - 亮色模式 */
body[theme-mode="light"] .cm-line {
  background: transparent !important;
  color: var(--color-text-1) !important;
}

body[theme-mode="light"] .cm-content span {
  background-color: transparent !important;
}

body[theme-mode="light"] .cm-content .ͼph {
  color: #e91e63 !important;
}

body[theme-mode="light"] .cm-content .ͼpq {
  color: #26a69a !important;
}

body[theme-mode="light"] .cm-content .ͼpd {
  color: #7e57c2 !important;
}

body[theme-mode="light"] .cm-content .ͼp9 {
  color: #1976d2 !important;
}

body[theme-mode="light"] .cm-content .ͼpf {
  color: #f57c00 !important;
}

body[theme-mode="light"] .cm-content .ͼpg,
body[theme-mode="light"] .cm-content .ͼpi {
  color: #616161 !important;
}

body[theme-mode="light"] .cm-content .ͼpc {
  color: #9e9e9e !important;
  font-style: italic !important;
}

body[theme-mode="light"] .cm-content .ͼpj,
body[theme-mode="light"] .cm-content .ͼpk {
  color: #ec407a !important;
}

body[theme-mode="light"] .cm-content .ͼpl,
body[theme-mode="light"] .cm-content .ͼpm {
  color: #00897b !important;
}

body[theme-mode="light"] .cm-content .ͼpn,
body[theme-mode="light"] .cm-content .ͼpo {
  color: #5c6bc0 !important;
}

body[theme-mode="light"] .cm-gutters {
  background: rgba(255, 250, 252, 0.8) !important;
  border-right: 1px solid rgba(var(--dreamy-pink-rgb), 0.3) !important;
}

body[theme-mode="light"] .cm-lineNumbers .cm-gutterElement {
  color: rgba(113, 128, 150, 0.6) !important;
}

body[theme-mode="light"] .cm-cursor {
  border-left-color: var(--dreamy-pink-bright) !important;
  animation: pulse 1.5s ease-in-out infinite;
}

body[theme-mode="light"] .cm-selectionBackground {
  background: rgba(var(--dreamy-pink-rgb), 0.2) !important;
}

body[theme-mode="light"] .cm-activeLine {
  background: rgba(var(--dreamy-pink-rgb), 0.03) !important;
}

/* Markdown 表格 */
.markdown table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  margin: 16px 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--chat-customize-box-shadow);
  animation: fadeIn 0.5s ease-out;
}

.markdown th {
  background: linear-gradient(135deg,
      rgba(var(--dreamy-pink-rgb), 0.15),
      rgba(var(--dreamy-pink-purple-rgb), 0.15)) !important;
  color: var(--color-text-1);
  padding: 12px 16px !important;
  border-bottom: 2px solid var(--dreamy-pink) !important;
  border-left: 1px solid rgba(var(--dreamy-pink-rgb), 0.2);
  position: relative;
  text-align: center;
  vertical-align: middle;
  font-family: "Nunito", "Noto Sans SC", "LXGW WenKai Screen", sans-serif !important;
  font-weight: 700 !important;
  z-index: 1;
}

.markdown td {
  padding: 12px 16px !important;
  border-bottom: 1px solid rgba(var(--dreamy-pink-rgb), 0.2) !important;
  border-left: 1px solid rgba(var(--dreamy-pink-rgb), 0.2);
  transition: background-color 0.2s var(--easing-standard);
  color: var(--color-text-1);
  font-family: "LXGW WenKai Screen", sans-serif !important;
  text-align: center;
  vertical-align: middle;
  z-index: 1;
}

.markdown tr:hover td {
  background: rgba(var(--dreamy-pink-rgb), 0.05) !important;
}

.markdown th:first-child,
.markdown td:first-child {
  border-left: none;
  padding-left: 16px !important;
}

.markdown th:last-child,
.markdown td:last-child {
  padding-right: 16px !important;
}

.markdown tr:last-child td {
  border-bottom: none !important;
  padding-bottom: 12px !important;
}

/* Ant Design 表格样式 */
.ant-table-tbody>tr>td {
  transition: background-color 0.2s var(--easing-standard);
}

.ant-table-tbody>tr:hover>td {
  background: rgba(var(--dreamy-pink-rgb), 0.05) !important;
}

/* 代码块容器 */
.markdown pre {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--chat-customize-box-shadow);
  margin: 16px 0;
  animation: fadeIn 0.5s ease-out;
}

.markdown pre [class^="CodeHeader-"] {
  background: linear-gradient(135deg,
      rgba(var(--dreamy-pink-rgb), 0.1),
      rgba(var(--dreamy-pink-purple-rgb), 0.1)) !important;
  border-bottom: 1px solid rgba(var(--dreamy-pink-rgb), 0.3);
  padding: 8px 16px;
  position: relative;
  overflow: hidden;
}

.markdown pre [class^="CodeHeader-"]::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(rgba(var(--dreamy-pink-rgb), 0.07) 1px,
      transparent 1px),
    linear-gradient(90deg,
      rgba(var(--dreamy-pink-rgb), 0.07) 1px,
      transparent 1px);
  background-size: 15px 15px;
  opacity: 0.7;
  pointer-events: none;
  z-index: 1;
}

.markdown code:not(pre code) {
  background: rgba(var(--dreamy-pink-rgb), 0.1) !important;
  color: var(--dreamy-pink-bright) !important;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: "JetBrains Mono", "Fira Code", monospace !important;
  font-size: 0.9em;
  border: 1px solid rgba(var(--dreamy-pink-rgb), 0.2);
}

/* 引用块 */
.markdown blockquote {
  border-left: 4px solid var(--dreamy-pink);
  background: linear-gradient(90deg,
      rgba(var(--dreamy-pink-rgb), 0.08),
      rgba(var(--dreamy-pink-rgb), 0.02)) !important;
  padding: 12px 16px;
  margin: 16px 0;
  border-radius: 0 8px 8px 0;
  box-shadow: var(--chat-customize-box-shadow);
  animation: slideIn 0.5s ease-out;
}

/* 列表样式 */
/* 无序列表 */
.markdown ul li::marker {
  color: var(--dreamy-pink);
}

/* 有序列表 */
.markdown ol li::marker {
  color: var(--dreamy-pink-purple);
  font-weight: 600;
}

/* 列表项 */
.markdown li {
  margin: 8px 0;
  transition: transform 0.2s ease;
}

.markdown li:hover {
  transform: translateX(4px);
}

/* 分割线 */
.markdown hr {
  border: none;
  height: 2px;
  background: linear-gradient(90deg,
      transparent,
      var(--dreamy-pink),
      transparent);
  margin: 24px 0;
  animation: shimmer 2s infinite;
}

/* 加粗文本 */
.markdown strong,
.markdown b {
  font-weight: bold !important;
  color: var(--color-text-1);
  font-family: "Nunito", "Noto Sans SC", "LXGW WenKai Screen", sans-serif !important;
  letter-spacing: 0.03em !important;
  background-color: transparent !important;
  border-bottom: 2px solid rgba(var(--dreamy-pink-rgb), 0.3);
  padding-bottom: 1px;
  transition: border-color 0.3s ease;
}

.markdown strong:hover,
.markdown b:hover {
  border-bottom-color: var(--dreamy-pink);
}

/* 斜体文本 */
.markdown em,
.markdown i {
  font-style: italic;
  color: var(--color-text-2);
  font-family: "LXGW WenKai Screen", sans-serif !important;
  letter-spacing: 0.03em !important;
  background-color: transparent !important;
  border-bottom: 1px dotted rgba(var(--dreamy-pink-purple-rgb), 0.4);
  padding-bottom: 1px;
  transition: border-color 0.3s ease;
}

.markdown em:hover,
.markdown i:hover {
  border-bottom-color: var(--dreamy-pink-purple);
}

/* 图片样式 */
.markdown img {
  border-radius: 8px;
  box-shadow: var(--chat-customize-box-shadow);
  transition: all 0.3s var(--easing-standard);
  animation: fadeIn 0.6s ease-out;
}

.markdown img:hover {
  transform: scale(1.02);
  box-shadow: var(--chat-customize-box-shadow2);
}

/* 折叠面板 */
.ant-collapse {
  background: transparent !important;
  border: none !important;
}

.ant-collapse-item {
  border: 1px solid rgba(var(--dreamy-pink-rgb), 0.2) !important;
  border-radius: 8px !important;
  margin-bottom: 8px;
  overflow: hidden;
  transition: all 0.3s var(--easing-standard);
  animation: fadeIn 0.5s ease-out;
}

.ant-collapse-item:hover {
  border-color: var(--dreamy-pink) !important;
  box-shadow: var(--chat-customize-box-shadow);
}

.ant-collapse-header {
  background: var(--chat-customize-collapse-background) !important;
  transition: all 0.3s var(--easing-standard);
}

.ant-collapse-content {
  background: var(--color-background-soft) !important;
  border-top: 1px solid rgba(var(--dreamy-pink-rgb), 0.2) !important;
}

/* 标签页 */
.ant-tabs-tab {
  transition: all 0.3s var(--easing-standard);
}

.ant-tabs-tab:hover {
  color: var(--dreamy-pink) !important;
}

.ant-tabs-tab-active {
  color: var(--dreamy-pink-bright) !important;
}

.ant-tabs-ink-bar {
  background: linear-gradient(90deg,
      var(--dreamy-pink),
      var(--dreamy-pink-purple)) !important;
  height: 3px !important;
}

/* 徽章 */
.ant-badge-count {
  background: linear-gradient(135deg,
      var(--dreamy-pink),
      var(--dreamy-pink-purple)) !important;
  box-shadow: 0 2px 8px rgba(var(--dreamy-pink-rgb), 0.4);
  animation: pulse 2s ease-in-out infinite;
}

.ant-tooltip-inner {
  background: rgba(var(--color-background-rgb), 0.95) !important;
  color: var(--color-text-1) !important;
  border: 1px solid rgba(var(--dreamy-pink-rgb), 0.3);
  box-shadow: var(--chat-customize-box-shadow2);
  backdrop-filter: blur(10px);
}

.ant-tooltip-arrow-content {
  background: rgba(var(--color-background-rgb), 0.95) !important;
}

.ant-spin-dot-item {
  background-color: var(--dreamy-pink) !important;
}

.ant-notification-notice {
  background: rgba(var(--color-background-rgb), 0.95) !important;
  border: 1px solid rgba(var(--dreamy-pink-rgb), 0.3);
  box-shadow: var(--chat-customize-box-shadow2);
  backdrop-filter: blur(10px);
  animation: slideIn 0.4s ease-out;
}

/* 进度条 */
.ant-progress-bg {
  background: linear-gradient(90deg,
      var(--dreamy-pink),
      var(--dreamy-pink-purple)) !important;
}

.ant-switch-checked {
  background: linear-gradient(135deg,
      var(--dreamy-pink),
      var(--dreamy-pink-purple)) !important;
}

.ant-slider-track {
  background: linear-gradient(90deg,
      var(--dreamy-pink),
      var(--dreamy-pink-purple)) !important;
}

.ant-slider-handle {
  border-color: var(--dreamy-pink) !important;
  box-shadow: 0 0 0 2px rgba(var(--dreamy-pink-rgb), 0.2);
}

.ant-slider-handle:hover,
.ant-slider-handle:focus {
  box-shadow: 0 0 0 4px rgba(var(--dreamy-pink-rgb), 0.3) !important;
}

.ant-checkbox-checked .ant-checkbox-inner {
  background-color: var(--dreamy-pink) !important;
  border-color: var(--dreamy-pink) !important;
}

.ant-radio-checked .ant-radio-inner {
  border-color: var(--dreamy-pink) !important;
}

.ant-radio-inner::after {
  background-color: var(--dreamy-pink) !important;
}

.ant-select-focused .ant-select-selector {
  border-color: var(--dreamy-pink) !important;
  box-shadow: 0 0 0 2px rgba(var(--dreamy-pink-rgb), 0.2) !important;
}

.ant-picker-focused {
  border-color: var(--dreamy-pink) !important;
  box-shadow: 0 0 0 2px rgba(var(--dreamy-pink-rgb), 0.2) !important;
}

.ant-picker-cell-in-view.ant-picker-cell-selected .ant-picker-cell-inner {
  background: var(--dreamy-pink) !important;
}

@media (max-width: 768px) {

  .markdown h2,
  .bubble .message-content-container h2 {
    font-size: 1.3em;
  }

  .markdown h3,
  .bubble .message-content-container h3 {
    font-size: 1.1em;
  }
}

@media print {
  body {
    background: white !important;
  }

  .markdown * {
    color: black !important;
    background: white !important;
  }
}