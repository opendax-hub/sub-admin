import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { Card, Divider, Statistic, Typography } from 'antd';
import React from 'react';

const { Title } = Typography;

// --- Component nhỏ hiển thị 1 thống kê nhỏ ---
interface StatsCardProps {
  title: string;
  value: number;
  prefix: React.ReactNode;
  valueStyle?: React.CSSProperties;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  prefix,
  valueStyle,
}) => (
  <Statistic
    title={title}
    value={value}
    prefix={prefix}
    valueStyle={valueStyle}
  />
);

interface QueueStatsCardProps {
  title: string;
  loading: boolean;
  stats: {
    active: number;
    completed: number;
    failed: number;
    count:number;
  };
}

export const QueueStatsCard: React.FC<QueueStatsCardProps> = ({
  title,
  loading,
  stats,
}) => (
  <Card title={title} loading={loading}>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <StatsCard
        title='Active Jobs'
        value={stats.active}
        prefix={<SendOutlined />}
        valueStyle={{ color: '#1890ff' }}
      />
      <StatsCard
        title='Total Count'
        value={stats.count}
        prefix={<SendOutlined />}
        valueStyle={{ color: '#722ed1' }}
      />
    </div>
    <Divider style={{ margin: '12px 0' }} />
    <StatsCard
      title='Completed Jobs'
      value={stats.completed}
      prefix={<CheckCircleOutlined />}
      valueStyle={{ color: '#52c41a' }}
    />
    <Divider style={{ margin: '12px 0' }} />
    <StatsCard
      title='Failed Jobs'
      value={stats.failed}
      prefix={<CloseCircleOutlined />}
      valueStyle={{ color: stats.failed ? '#ff4d4f' : 'inherit' }}
    />
  </Card>
);
