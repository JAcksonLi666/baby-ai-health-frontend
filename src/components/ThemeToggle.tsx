import React, { useState, useEffect } from 'react';
import { Button, Tooltip } from 'antd';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';

const THEME_KEY = 'app-theme';

type ThemeMode = 'light' | 'dark';

/**
 * 获取初始主题偏好
 * 优先读取 localStorage，其次读取系统偏好
 */
function getInitialTheme(): ThemeMode {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  // 读取系统偏好
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/**
 * ThemeToggle - 暗黑/亮色模式切换按钮
 */
const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme() === 'dark');

  useEffect(() => {
    const theme: ThemeMode = isDark ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, theme);
    // 设置 data-theme 属性供 CSS 变量使用
    document.documentElement.setAttribute('data-theme', theme);
  }, [isDark]);

  // 监听系统主题变化
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      // 仅在用户未手动设置过时跟随系统
      if (!localStorage.getItem(THEME_KEY)) {
        setIsDark(e.matches);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <Tooltip title={isDark ? '切换到亮色模式' : '切换到暗黑模式'}>
      <Button
        type="text"
        icon={isDark ? <SunOutlined /> : <MoonOutlined />}
        onClick={toggleTheme}
        className="theme-toggle-btn"
        aria-label={isDark ? '切换到亮色模式' : '切换到暗黑模式'}
      />
    </Tooltip>
  );
};

export default ThemeToggle;
export { getInitialTheme };
export type { ThemeMode };
