import { EmailJob } from '@/hooks/email/model';
import { Button, Space, Table, Tag, Tooltip } from 'antd';
import React, { useState, useMemo, useCallback } from 'react';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  SyncOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import AppLink from 'components/appLink';

interface RecentJobsTableProps {
  jobs: EmailJob[];
  loading: boolean;
  pageSize?: number;
}

const RecentJobsTable: React.FC<RecentJobsTableProps> = ({
  jobs,
  loading,
  pageSize = 10,
}) => {
  // For pagination
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Memoize status renderer function
  const renderStatus = useCallback((status: string) => {
    switch (status) {
      case 'pending':
        return (
          <Tag icon={<ClockCircleOutlined spin />} color='blue'>
            PENDING
          </Tag>
        );
      case 'waiting':
        return (
          <Tag icon={<ClockCircleOutlined />} color='cyan'>
            WAITING
          </Tag>
        );
      case 'processing':
        return (
          <Tag icon={<SyncOutlined spin />} color='orange'>
            PROCESSING
          </Tag>
        );
      case 'sent':
        return (
          <Tag icon={<CheckCircleOutlined />} color='green'>
            SENT
          </Tag>
        );
      case 'failed':
        return (
          <Tag icon={<CloseCircleOutlined />} color='red'>
            FAILED
          </Tag>
        );
      default:
        return <Tag color='default'>{status?.toUpperCase() || 'UNKNOWN'}</Tag>;
    }
  }, []);

  // Memoize pagination change handler
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  // Memoize type filter handler
  const handleTypeFilter = useCallback(
    (value: string | number | boolean, record: EmailJob) =>
      record.type === value,
    []
  );

  // Memoize status filter handler
  const handleStatusFilter = useCallback(
    (value: string | number | boolean, record: EmailJob) =>
      record.status === value,
    []
  );

  // Memoize date sorter
  const handleDateSort = useCallback(
    (a: EmailJob, b: EmailJob) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    []
  );

  // Memoize the columns configuration
  const columns = useMemo(
    () => [
      {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
        width: '10%',
        render: (id: string) => (
          <Tooltip title={id}>{id.substring(0, 8)}...</Tooltip>
        ),
      },
      {
        title: 'name',
        dataIndex: 'name',
        key: 'name',
        width: '10%',
      },
      {
        title: 'Type',
        dataIndex: 'type',
        key: 'type',
        width: '10%',
        filters: [
          { text: 'Now', value: 'now' },
          { text: 'Only', value: 'only' },
          { text: 'Schedule', value: 'schedule' },
        ],
        onFilter: handleTypeFilter,
        render: (type: string) => (
          <Tag
            color={
              type === 'now' ? 'green' : type === 'only' ? 'blue' : 'orange'
            }
          >
            {type.toUpperCase()}
          </Tag>
        ),
      },
      {
        title: 'Status',
        key: 'status',
        dataIndex: 'status',
        width: '15%',
        filters: [
          { text: 'Pending', value: 'pending' },
          { text: 'Processing', value: 'processing' },
          { text: 'Sent', value: 'sent' },
          { text: 'Failed', value: 'failed' },
        ],
        onFilter: handleStatusFilter,
        render: renderStatus,
      },
      {
        title: 'Created At',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: '20%',
        sorter: handleDateSort,
        render: (date: string) => new Date(date).toLocaleString(),
      },
      {
        title: 'Action',
        key: 'action',
        width: '15%',
        render: (_: any, record: EmailJob) => (
          <Space size='middle'>
            <AppLink to={`/email/logs/${record.id}`}>
              <Button type='link' size='small'>
                View
              </Button>
            </AppLink>
            {record.status === 'failed' && (
              <Button type='link' danger size='small'>
                Retry
              </Button>
            )}
          </Space>
        ),
      },
    ],
    [renderStatus, handleTypeFilter, handleStatusFilter, handleDateSort]
  );

  // Memoize pagination configuration
  const paginationConfig = useMemo(
    () => ({
      pageSize,
      current: currentPage,
      total: jobs?.length,
      onChange: handlePageChange,
      showSizeChanger: true,
      showTotal: (total: number, range: number[]) =>
        `${range[0]}-${range[1]} of ${total} items`,
    }),
    [pageSize, currentPage, jobs?.length, handlePageChange]
  );

  return (
    <Table
      columns={columns}
      dataSource={jobs}
      rowKey='id'
      loading={loading}
      pagination={paginationConfig}
      scroll={{ x: 1000 }}
    />
  );
};

export default React.memo(RecentJobsTable);
