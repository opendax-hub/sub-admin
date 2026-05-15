import { Button, Input, Space, Table, Tag, notification, Tooltip, DatePicker, Select, Card, Row, Col, Statistic } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { useFetchDepositEmailJobs, useFetchDepositEmailJobsStats, useRetryFailedDepositEmailJobs } from 'hooks/wallet/deposit-email-jobs';
import { toLower } from 'lodash';
import React, { useState } from 'react';
import { BsSearch } from 'react-icons/bs';
import moment from 'moment';

const { RangePicker } = DatePicker;
const { Option } = Select;

export interface IDepositEmailJobRow {
  key: number;
  id: number;
  depositId: string;
  memberId: string;
  currencyId: string;
  amount: string;
  address?: string;
  emailStatus: 'pending' | 'sent' | 'failed';
  retryCount: number;
  lastAttemptAt?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

const PAGE = 1;
const SIZE = 10;

const DepositEmailJobsPage = () => {
  // API
  const [filters, setFilters] = useState<GetDepositEmailJobsDto>({
    limit: SIZE,
    offset: 0,
  });
  
  const queryDepositEmailJobs = useFetchDepositEmailJobs(filters);
  const queryStats = useFetchDepositEmailJobsStats();
  const mutationRetry = useRetryFailedDepositEmailJobs();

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
    const depositEmailJobs = queryDepositEmailJobs.data?.data || [];
    return depositEmailJobs.map((item) => ({
      key: item.id,
      id: item.id,
      depositId: item.depositId,
      memberId: item.memberId,
      currencyId: item.currencyId,
      amount: item.amount,
      address: item.address,
      emailStatus: item.emailStatus,
      retryCount: item.retryCount,
      lastAttemptAt: item.lastAttemptAt,
      errorMessage: item.errorMessage,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [queryDepositEmailJobs.data]);

  // Handle filters
  const handleFilterChange = (newFilters: Partial<GetDepositEmailJobsDto>) => {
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
      handleFilterChange({ email_status: status as 'pending' | 'sent' | 'failed' });
    } else {
      const { email_status, ...restFilters } = filters;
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
  const columns: ColumnsType<IDepositEmailJobRow> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Deposit ID',
      dataIndex: 'depositId',
      key: 'depositId',
      width: 120,
    },
    {
      title: 'Member ID',
      dataIndex: 'memberId',
      key: 'memberId',
      width: 120,
    },
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
      width: 100,
      render: (currencyId: string) => (
        <Tag color="blue">{currencyId.toUpperCase()}</Tag>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      render: (amount: string) => (
        <span style={{ fontFamily: 'monospace' }}>{amount}</span>
      ),
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      width: 200,
      render: (address: string) => (
        <Tooltip title={address}>
          <span style={{ fontFamily: 'monospace', fontSize: '12px' }}>
            {address ? `${address.substring(0, 10)}...${address.substring(address.length - 10)}` : '-'}
          </span>
        </Tooltip>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'emailStatus',
      key: 'emailStatus',
      width: 100,
      render: (emailStatus: string) => {
        const color = emailStatus === 'sent' ? 'green' : emailStatus === 'failed' ? 'red' : 'orange';
        return <Tag color={color}>{emailStatus.toUpperCase()}</Tag>;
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
    <div className='wallet-deposit-email-jobs'>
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
              placeholder='Search by deposit ID, member ID...'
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
              placeholder="Currency ID"
              onChange={(e) => handleFilterChange({ currency_id: e.target.value || undefined })}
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
        loading={queryDepositEmailJobs.isLoading || mutationRetry.isLoading}
        dataSource={dataRender
          .filter((job) =>
            toLower(job.depositId).includes(toLower(searchValue)) ||
            toLower(job.memberId).includes(toLower(searchValue)) ||
            toLower(job.currencyId).includes(toLower(searchValue))
          )
          .sort((prev, next) => +next.id - +prev.id)}
        pagination={{
          ...pagination,
          total: queryDepositEmailJobs.data?.total || 0,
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
        scroll={{ x: 1500 }}
      />
    </div>
  );
};

export default DepositEmailJobsPage; 