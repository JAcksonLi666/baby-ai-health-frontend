import React from 'react';
import { Skeleton, Card, Row, Col } from 'antd';

/**
 * CardSkeleton - 卡片骨架屏
 * 用于模拟 Dashboard 中的统计卡片
 */
export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <Row gutter={[16, 16]}>
    {Array.from({ length: count }).map((_, index) => (
      <Col xs={24} sm={12} md={8} key={index}>
        <Card className="skeleton-card">
          <Skeleton active paragraph={{ rows: 4 }} title={{ width: '40%' }} />
        </Card>
      </Col>
    ))}
  </Row>
);

/**
 * TableSkeleton - 表格骨架屏
 * 用于模拟数据表格加载
 */
export const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({
  rows = 5,
  columns = 4,
}) => (
  <Card>
    <Skeleton active paragraph={false} title={{ width: '30%' }} />
    <div style={{ marginTop: 16 }}>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <Skeleton
          key={rowIndex}
          active
          paragraph={false}
          title={false}
          avatar={false}
        >
          <Row gutter={16} align="middle">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Col key={colIndex} flex={1}>
                <Skeleton.Input
                  active
                  size="small"
                  style={{ width: colIndex === 0 ? '60%' : '40%' }}
                />
              </Col>
            ))}
          </Row>
        </Skeleton>
      ))}
    </div>
  </Card>
);

/**
 * ChartSkeleton - 图表骨架屏
 * 用于模拟图表区域加载
 */
export const ChartSkeleton: React.FC<{ height?: number }> = ({ height = 300 }) => (
  <Card>
    <Skeleton active paragraph={{ rows: 0 }} title={{ width: '30%' }} />
    <div
      style={{
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
      }}
    >
      <Skeleton.Image
        active
        style={{ width: '100%', height: '100%', minHeight: height }}
      />
    </div>
  </Card>
);

/**
 * StatsSkeleton - 统计数据骨架屏
 * 用于模拟统计数字区域
 */
export const StatsSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => (
  <Row gutter={[16, 16]}>
    {Array.from({ length: count }).map((_, index) => (
      <Col xs={12} sm={12} md={6} key={index}>
        <Card className="skeleton-stat-card">
          <Skeleton
            active
            paragraph={{ rows: 0 }}
            title={{ width: '50%', style: { marginBottom: 12 } }}
          />
          <Skeleton.Input active size="large" style={{ width: '60%', marginTop: 8 }} />
        </Card>
      </Col>
    ))}
  </Row>
);

/**
 * DashboardSkeleton - Dashboard 页面完整骨架屏
 */
export const DashboardSkeleton: React.FC = () => (
  <div>
    {/* 顶部标题栏 */}
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
      <Skeleton active paragraph={{ rows: 0 }} title={{ width: 200 }} />
      <Skeleton.Button active size="default" style={{ width: 100 }} />
    </div>

    {/* 统计卡片 */}
    <CardSkeleton count={3} />

    {/* 底部洞察列表 */}
    <Card style={{ marginTop: 16 }}>
      <Skeleton active paragraph={{ rows: 4 }} title={{ width: '30%' }} />
    </Card>
  </div>
);
