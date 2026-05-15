import { useFetchQueueStatus } from '@/hooks/email';
import { useFetchEmailJobs } from '@/hooks/email/list/useFetchEmailJobs';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  MailOutlined,
  ReloadOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { Button, Card, Col, Row, Space, Typography } from 'antd';
import React from 'react';
import { QueueStatsCard, StatsCard } from '../components/QueueStatsCard';
import RecentJobsTable from '../components/RecentJobsTable';
import { APP_BASE_URL } from '@/constants';

const { Title } = Typography;

// --- Main component ---
const EmailDashboard: React.FC = () => {
  const {
    data: queueStatus,
    isLoading: isLoadingQueues,
    refetch: refetchQueues,
  } = useFetchQueueStatus();
  const {
    data: emailJobs,
    isLoading: isLoadingJobs,
    refetch: refetchJobs,
  } = useFetchEmailJobs();

  const calculateTotalStats = () => {
    if (!queueStatus) return { total: 0, active: 0, completed: 0, failed: 0 };

    return {
      total: Object.values(queueStatus).reduce(
        (sum, queue) => sum + queue.count,
        0
      ),
      active: Object.values(queueStatus).reduce(
        (sum, queue) => sum + queue.active,
        0
      ),
      completed: Object.values(queueStatus).reduce(
        (sum, queue) => sum + queue.completed,
        0
      ),
      failed: Object.values(queueStatus).reduce(
        (sum, queue) => sum + queue.failed,
        0
      ),
    };
  };

  const totalStats = calculateTotalStats();
  const recentJobs = emailJobs?.slice(0, 5) || [];

  const refreshAllData = () => {
    refetchQueues();
    refetchJobs();
  };

  return (
    <div className='email-dashboard-container' style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Title level={2}>Email Dashboard</Title>
        <Space>
          <Button
            type='primary'
            icon={<ReloadOutlined />}
            onClick={refreshAllData}
            loading={isLoadingQueues || isLoadingJobs}
          >
            Refresh Data
          </Button>
          <Button
            type='primary'
            icon={<MailOutlined />}
            href={`${APP_BASE_URL}/email/create`}
          >
            Create Job
          </Button>
        </Space>
      </div>

      <Card title='Overall Email Statistics' style={{ marginBottom: 24 }}>
        <Row gutter={16}>
          <Col span={6}>
            <StatsCard
              title='Jobs'
              value={totalStats.total}
              prefix={<MailOutlined />}
            />
          </Col>
          <Col span={6}>
            <StatsCard
              title='Active Jobs'
              value={totalStats.active}
              prefix={<SendOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
          <Col span={6}>
            <StatsCard
              title='Completed Jobs'
              value={totalStats.completed}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Col>
          <Col span={6}>
            <StatsCard
              title='Failed Jobs'
              value={totalStats.failed}
              prefix={<CloseCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Col>
        </Row>
      </Card>

      <Title level={4}>Queue Status</Title>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <QueueStatsCard
            title='Email Now Queue'
            loading={isLoadingQueues}
            stats={{
              active: queueStatus?.emailNow?.active || 0,
              completed: queueStatus?.emailNow?.completed || 0,
              failed: queueStatus?.emailNow?.failed || 0,
              count: queueStatus?.emailNow?.count || 0,
            }}
          />
        </Col>
        <Col span={8}>
          <QueueStatsCard
            title='Email Only Queue'
            loading={isLoadingQueues}
            stats={{
              active: queueStatus?.emailOnly?.active || 0,
              completed: queueStatus?.emailOnly?.completed || 0,
              failed: queueStatus?.emailOnly?.failed || 0,
              count: queueStatus?.emailOnly?.count || 0,
            }}
          />
        </Col>
        <Col span={8}>
          <QueueStatsCard
            title='Email Schedule Queue'
            loading={isLoadingQueues}
            stats={{
              active: queueStatus?.emailSchedule?.active || 0,
              completed: queueStatus?.emailSchedule?.completed || 0,
              failed: queueStatus?.emailSchedule?.failed || 0,
              count: queueStatus?.emailSchedule?.count || 0,
            }}
          />
        </Col>
      </Row>

      <div style={{ marginTop: 24 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <Title level={4}>Recent Email Jobs</Title>
        </div>
        <RecentJobsTable jobs={recentJobs} loading={isLoadingJobs} />
      </div>
    </div>
  );
};

export default EmailDashboard;
