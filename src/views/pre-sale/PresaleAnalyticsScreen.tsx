import React, { FC, useState, useMemo } from 'react';
import { useGetPresaleAnalytics } from '@/hooks/pre-sale/useGetPresaleAnalytics';
import { Card, Progress, Table, Input, Select, Tabs } from 'antd';
import { useParams } from 'react-router-dom';
import { toNumber } from 'lodash';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { FaChartArea, FaHistory } from 'react-icons/fa';

const { Search } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

const toReadableNumber = (value?: number) => {
  return toNumber(value)?.toLocaleString() || '0';
};

const PresaleAnalyticsScreen: FC = () => {
  const { id: projectId } = useParams<{ id: string }>();
  const { data, isLoading } = useGetPresaleAnalytics(toNumber(projectId));

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredTransactions =
    data?.transactions.filter(
      (transaction) =>
        (transaction.transactionId.includes(searchText) ||
          transaction.userId.includes(searchText)) &&
        (statusFilter ? transaction.status === statusFilter : true)
    ) || [];

  const chartData = useMemo(() => {
    const transactionsByDate = data?.transactions
      ?.reverse()
      ?.reduce((acc, transaction) => {
        const date = transaction.transactionTime.split('T')[0];
        if (!acc[date]) acc[date] = { completed: 0, failed: 0 };
        // @ts-ignore
        acc[date][transaction.status] += 1;
        return acc;
      }, {} as Record<string, { completed: number; failed: number }>);

    return {
      labels: Object.keys(transactionsByDate || {}),
      datasets: [
        {
          label: 'Success Transactions',
          data: Object.values(transactionsByDate || {}).map((d) => d.completed),
          borderColor: 'green',
          backgroundColor: 'rgba(0, 255, 0, 0.1)',
          fill: true,
        },
        {
          label: 'Failed Transactions',
          data: Object.values(transactionsByDate || {}).map((d) => d.failed),
          borderColor: 'red',
          backgroundColor: 'rgba(255, 0, 0, 0.1)',
          fill: true,
        },
      ],
    };
  }, [data]);

  const columns = [
    {
      title: 'Transaction ID',
      dataIndex: 'transactionId',
      key: 'transactionId',
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: 'Bonus Received',
      dataIndex: 'bonusReceived',
      key: 'bonusReceived',
    },
    {
      title: 'Total Tokens',
      dataIndex: 'totalTokensReceived',
      key: 'totalTokensReceived',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span style={{ color: status === 'completed' ? 'green' : 'red' }}>
          {status}
        </span>
      ),
    },
    {
      title: 'Error',
      dataIndex: 'error',
      key: 'error',
      render: (error: string) => <span style={{ color: 'red' }}>{error}</span>,
    },
    {
      title: 'Transaction Time',
      dataIndex: 'transactionTime',
      key: 'transactionTime',
    },
  ];

  return (
    <div>
      <h1>Presale Analytics</h1>

      {isLoading && <div>Loading...</div>}

      {!isLoading && (
        <Card>
          <div>
            Number of participants: {data?.analytics?.totalParticipants}
          </div>
          <div>
            Total Sold: {toReadableNumber(data?.analytics?.totalInvested)}
          </div>
          <div>
            Remaining: {toReadableNumber(data?.analytics?.remainingTokens)}
          </div>

          <Progress
            percent={data?.analytics?.totalInvestedPercentage}
            status='active'
          />
        </Card>
      )}

      <Tabs defaultActiveKey='1'>
        <TabPane
          tab={
            <div className='d-flex align-items-center gap-2'>
              <FaHistory /> Transaction History
            </div>
          }
          key='1'
        >
          <Card>
            <h2>Transaction History Table</h2>
            <div style={{ marginBottom: 16, display: 'flex', gap: 10 }}>
              <Search
                placeholder='Search by Transaction ID or User ID'
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 300 }}
              />
              <Select
                placeholder='Filter by Status'
                onChange={setStatusFilter}
                allowClear
                style={{ width: 200 }}
              >
                <Option value='completed'>Completed</Option>
                <Option value='failed'>Failed</Option>
                <Option value='pending'>Pending</Option>
              </Select>
            </div>
            <Table
              columns={columns}
              dataSource={filteredTransactions}
              rowKey='transactionId'
              loading={isLoading}
            />
          </Card>
        </TabPane>
        <TabPane
          tab={
            <div className='d-flex align-items-center gap-2'>
              <FaChartArea /> Transaction Chart
            </div>
          }
          key='2'
        >
          {' '}
          <Card>
            <h2>Transaction Chart</h2>
            <Line data={chartData} />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default PresaleAnalyticsScreen;
