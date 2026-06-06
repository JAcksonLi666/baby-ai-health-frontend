import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Result, Button, Typography } from 'antd';

const { Paragraph, Text } = Typography;

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * ErrorBoundary - React 错误边界组件（类组件）
 * 捕获子组件树渲染过程中的错误，展示友好的错误页面
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // 可在此处将错误上报到日志服务
    console.error('[ErrorBoundary] Caught error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // 如果提供了自定义 fallback，直接渲染
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={{ padding: '48px 24px', textAlign: 'center' }}>
          <Result
            status="error"
            title="页面出错了"
            subTitle="抱歉，页面渲染过程中发生了错误，请尝试重试或刷新页面。"
            extra={[
              <Button type="primary" key="retry" onClick={this.handleRetry}>
                重试
              </Button>,
              <Button key="reload" onClick={this.handleReload}>
                刷新页面
              </Button>,
            ]}
          >
            {this.state.error && (
              <div style={{ textAlign: 'left', maxWidth: 600, margin: '0 auto' }}>
                <Paragraph>
                  <Text
                    strong
                    style={{ fontSize: 14 }}
                  >
                    错误信息：
                  </Text>
                </Paragraph>
                <Paragraph>
                  <pre
                    style={{
                      background: 'var(--color-bg-tertiary, #f1f5f9)',
                      padding: 16,
                      borderRadius: 8,
                      fontSize: 12,
                      overflow: 'auto',
                      maxHeight: 200,
                      color: 'var(--color-error, #ff4d4f)',
                    }}
                  >
                    {this.state.error.toString()}
                  </pre>
                </Paragraph>
                {this.state.errorInfo && (
                  <Paragraph>
                    <Text
                      strong
                      style={{ fontSize: 14 }}
                    >
                      组件堆栈：
                    </Text>
                  </Paragraph>
                )}
                {this.state.errorInfo && (
                  <pre
                    style={{
                      background: 'var(--color-bg-tertiary, #f1f5f9)',
                      padding: 16,
                      borderRadius: 8,
                      fontSize: 12,
                      overflow: 'auto',
                      maxHeight: 200,
                      color: 'var(--color-text-secondary, #64748b)',
                    }}
                  >
                    {this.state.errorInfo.componentStack}
                  </pre>
                )}
              </div>
            )}
          </Result>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
