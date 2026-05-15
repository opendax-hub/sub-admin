import { Button, Input, Space, Table, Tag, notification, Tooltip, DatePicker, Select, Card, Row, Col, Statistic } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { useFetchWithdrawEmailJobs, useFetchWithdrawEmailJobsStats, useRetryFailedWithdrawEmailJobs } from 'hooks/wallet/withdraw-email-jobs';
import { toLower } from 'lodash';
import React, { useState } from 'react';
import { BsSearch } from 'react-icons/bs';
import moment from 'moment';

const { RangePicker } = DatePicker;
const { Option } = Select;

export interface IWithdrawEmailJobRow {
  key: number;
  id: number;
  withdrawHistoryId: string;
  memberId: string;
  withdrawCurrency: string;
  withdrawAmount: string;
  feeAmount: string;
  status: 'pending' | 'sent' | 'failed';
  retryCount: number;
  lastAttemptAt?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

const PAGE = 1;
const SIZE = 10;

const WithdrawEmailJobsPage = () => {
  // API
  const [filters, setFilters] = useState<GetWithdrawEmailJobsDto>({
    limit: SIZE,
    offset: 0,
  });
  
  const queryWithdrawEmailJobs = useFetchWithdrawEmailJobs(filters);
  const queryStats = useFetchWithdrawEmailJobsStats();
  const mutationRetry = useRetryFailedWithdrawEmailJobs();

  // init state
  const [pagination, setPagination] = useState({
    current: PAGE,
    pageSize: SIZE,
  });
  const [searchValue, setSearchValue] = useState('');
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('');

  // ! Handle data render
  const dataRender = React.useMemo(() => {
    const withdrawEmailJobs = queryWithdrawEmailJobs.data?.data || [];
    return withdrawEmailJobs.map((item) => ({
      key: item.id,
      id: item.id,
      withdrawHistoryId: item.withdrawHistoryId,
      memberId: item.memberId,
      withdrawCurrency: item.withdrawCurrency,
      withdrawAmount: item.withdrawAmount,
      feeAmount: item.feeAmount,
      status: item.status,
      retryCount: item.retryCount,
      lastAttemptAt: item.lastAttemptAt,
      errorMessage: item.errorMessage,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [queryWithdrawEmailJobs.data]);

  // Handle filters
  const handleFilterChange = (newFilters: Partial<GetWithdrawEmailJobsDto>) => {
    const updatedFilters = { ...filters, ...newFilters, offset: 0 };
    setFilters(updatedFilters);
    setPagination({ ...pagination, current: 1 });
  };

  const handleDateRangeChange = (dates: any) => {
    setDateRange(dates);
    if (dates && dates[0] && dates[1]) {
      handleFilterChange({
        created_from: dates[0].toISOString(),
        created_to: dates[1].toISOString(),
      });
    } else {
      const { created_from, created_to, ...restFilters } = filters;
      setFilters(restFilters);
    }
  };

  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(status);
    if (status) {
      handleFilterChange({ status: status as 'pending' | 'sent' | 'failed' });
    } else {
      const { status, ...restFilters } = filters;
      setFilters(restFilters);
    }
  };

  const handleRetryFailed = () => {
    notification.info({
      message: 'Retrying failed jobs...',
    });
    mutationRetry.mutate(50); // Retry up to 50 failed jobs
  };

  // Table columns
  const columns: ColumnsType<IWithdrawEmailJobRow> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Withdraw History ID',
      dataIndex: 'withdrawHistoryId',
      key: 'withdrawHistoryId',
      width: 150,
    },
    {
      title: 'Member ID',
      dataIndex: 'memberId',
      key: 'memberId',
      width: 120,
    },
    {
      title: 'Currency',
      dataIndex: 'withdrawCurrency',
      key: 'withdrawCurrency',
      width: 100,
      render: (withdrawCurrency: string) => (
        <Tag color="blue">{withdrawCurrency.toUpperCase()}</Tag>
      ),
    },
    {
      title: 'Withdraw Amount',
      dataIndex: 'withdrawAmount',
      key: 'withdrawAmount',
      width: 140,
      render: (withdrawAmount: string) => (
        <span style={{ fontFamily: 'monospace' }}>{withdrawAmount}</span>
      ),
    },
    {
      title: 'Fee Amount',
      dataIndex: 'feeAmount',
      key: 'feeAmount',
      width: 120,
      render: (feeAmount: string) => (
        <span style={{ fontFamily: 'monospace', color: '#ff4d4f' }}>{feeAmount}</span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const color = status === 'sent' ? 'green' : status === 'failed' ? 'red' : 'orange';
        return <Tag color={color}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Retry Count',
      dataIndex: 'retryCount',
      key: 'retryCount',
      width: 100,
      render: (retryCount: number) => (
        <Tag color={retryCount > 0 ? 'orange' : 'default'}>{retryCount}</Tag>
      ),
    },
    {
      title: 'Last Attempt',
      dataIndex: 'lastAttemptAt',
      key: 'lastAttemptAt',
      width: 150,
      render: (lastAttemptAt: string) => (
        lastAttemptAt ? moment(lastAttemptAt).format('YYYY-MM-DD HH:mm') : '-'
      ),
    },
    {
      title: 'Error Message',
      dataIndex: 'errorMessage',
      key: 'errorMessage',
      width: 200,
      render: (errorMessage: string) => (
        errorMessage ? (
          <Tooltip title={errorMessage}>
            <span style={{ color: '#ff4d4f', fontSize: '12px' }}>
              {errorMessage.length > 30 ? `${errorMessage.substring(0, 30)}...` : errorMessage}
            </span>
          </Tooltip>
        ) : '-'
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (createdAt: string) => moment(createdAt).format('YYYY-MM-DD HH:mm'),
    },
  ];

  // Effects for notifications
  React.useEffect(() => {
    if (mutationRetry.isSuccess) {
      notification.success({
        message: 'Retry failed jobs success',
      });
    }
    if (mutationRetry.error) {
      notification.warn({
        message: 'Retry failed jobs failed',
      });
    }
  }, [mutationRetry.isSuccess, mutationRetry.error]);

  return (
    <div className='wallet-withdraw-email-jobs'>
      {/* Summary Stats */}
      <Row gutter={16} style={{ marginBottom: '16px' }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Jobs"
              value={queryStats.data?.total || 0}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Pending"
              value={queryStats.data?.pending || 0}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Sent"
              value={queryStats.data?.sent || 0}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Failed"
              value={queryStats.data?.failed || 0}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card style={{ marginBottom: '16px' }}>
        <Row gutter={16} align="middle">
          <Col span={6}>
            <Input
              placeholder='Search by withdraw history ID, member ID...'
              addonAfter={<BsSearch cursor='pointer' />}
              onChange={(event) => setSearchValue(event.target.value)}
            />
          </Col>
          <Col span={4}>
            <Select
              placeholder="Filter by status"
              allowClear
              value={statusFilter}
              onChange={handleStatusFilterChange}
              style={{ width: '100%' }}
            >
              <Option value="pending">Pending</Option>
              <Option value="sent">Sent</Option>
              <Option value="failed">Failed</Option>
            </Select>
          </Col>
          <Col span={6}>
            <RangePicker
              placeholder={['Created from', 'Created to']}
              value={dateRange}
              onChange={handleDateRangeChange}
              style={{ width: '100%' }}
            />
          </Col>
          <Col span={4}>
            <Input
              placeholder="Member ID"
              onChange={(e) => handleFilterChange({ member_id: e.target.value || undefined })}
            />
          </Col>
          <Col span={4}>
            <Input
              placeholder="Currency"
              onChange={(e) => handleFilterChange({ withdraw_currency: e.target.value || undefined })}
            />
          </Col>
        </Row>
      </Card>

      {/* Actions */}
      <div
        className='d-flex w-100 mb-3'
        style={{
          justifyContent: 'flex-end',
        }}
      >
        <Button 
          type="primary" 
          onClick={handleRetryFailed}
          loading={mutationRetry.isLoading}
        >
          Retry Failed Jobs
        </Button>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        loading={queryWithdrawEmailJobs.isLoading || mutationRetry.isLoading}
        dataSource={dataRender
          .filter((job) =>
            toLower(job.withdrawHistoryId).includes(toLower(searchValue)) ||
            toLower(job.memberId).includes(toLower(searchValue)) ||
            toLower(job.withdrawCurrency).includes(toLower(searchValue))
          )
          .sort((prev, next) => +next.id - +prev.id)}
        pagination={{
          ...pagination,
          total: queryWithdrawEmailJobs.data?.total || 0,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        }}
        onChange={(pagination) => {
          setPagination({
            current: pagination.current || PAGE,
            pageSize: pagination.pageSize || SIZE,
          });
          handleFilterChange({
            limit: pagination.pageSize || SIZE,
            offset: ((pagination.current || PAGE) - 1) * (pagination.pageSize || SIZE),
          });
        }}
        scroll={{ x: 1600 }}
      />
    </div>
  );
};

export default WithdrawEmailJobsPage; 