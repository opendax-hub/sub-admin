import React, { useCallback, useMemo } from 'react';
import { Table, Avatar, Input, Divider, Card } from 'antd';
import { useGetStats } from '@/hooks/profit/deposit/useStats';
import { IProfitStatData } from '@/hooks/profit/models';
import _debounce from 'lodash/debounce';
import stringSimilarity from 'string-similarity';
import { formatDistanceToNow } from 'date-fns';

const { Search } = Input;

const getPercent = (value: number, total: number) => {
  return Number(((value / total) * 100).toFixed(2));
};

const columns = [
  {
    title: 'Icon',
    dataIndex: 'iconUrl',
    key: 'iconUrl',
    render: (_: any, record: IProfitStatData) => (
      <div className='flex gap-3 align-items-center'>
        <Avatar src={record.iconUrl} />
        <strong>{record.currencyId.toUpperCase()}</strong>
      </div>
    ),
  },
  {
    title: 'Total Deposit Amount',
    dataIndex: 'totalDepositAmount',
    key: 'totalDepositAmount',
    render: (_: any, record: IProfitStatData) => (
      <div>
        <strong>{record?.depositStat?.totalDepositAmount || 0}</strong>
      </div>
    ),
  },
  {
    title: 'Total Withdraw Amount',
    dataIndex: 'totalWithdrawAmount',
    key: 'totalWithdrawAmount',
    render: (_: any, record: IProfitStatData) => (
      <div>
        <strong>{record?.withdrawStat?.totalWithdrawAmount || 0}</strong>
      </div>
    ),
  },
  {
    title: 'Change Value',
    dataIndex: 'changeValue',
    key: 'changeValue',
    render: (_: any, record: IProfitStatData) => (
      <div>
        <strong className={record.changeValue.positive ? '' : 'text-danger'}>
          {record?.changeValue?.value}
        </strong>
      </div>
    ),
    filters: [
      {
        text: 'Value < 0',
        value: 'negative',
      },
      {
        text: 'Value > 0',
        value: 'positive',
      },
      {
        text: 'All',
        value: 'all',
      },
    ],
    onFilter: (value: string, record: IProfitStatData) => {
      switch (value) {
        case 'all':
          return true;
        case 'positive':
          return Number(record.changeValue.value) > 0;
        default:
          return Number(record.changeValue.value) < 0;
      }
    },
  },
  {
    title: 'Percentage',
    dataIndex: 'changePercentage',
    key: 'changePercentage',
    render: (_: any, record: IProfitStatData) => (
      <div>
        <strong className={record.changeValue.positive ? '' : 'text-danger'}>
          {record.changeValue.positive === false
            ? `${getPercent(
                Number(record?.changeValue?.value),
                Number(record?.depositStat?.totalDepositAmount)
              )}%`
            : '-'}
        </strong>
      </div>
    ),
  },
];

const ProfitChartsPage = () => {
  const { data, isLoading, isError } = useGetStats();
  const [searchCurrency, setSearchCurrency] = React.useState<string>('');

  const dataSource = useMemo(() => {
    if (!searchCurrency) return data?.stats;

    return data?.stats?.filter(
      (item: IProfitStatData) =>
        stringSimilarity.compareTwoStrings(item.currencyId, searchCurrency) >
        0.5
    );
  }, [data, searchCurrency]);

  const searchCurrencyHandler = useCallback(
    _debounce((e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchCurrency(e.target.value);
    }, 500),
    []
  );

  return (
    <div>
      <div className='flex flex-column'>
        <div className='flex gap-3'>
          <Card>
            <div className='flex gap-3'>
              {data?.logs?.deposit?.lastUpdatedTime && (
                <div>
                  Last Deposit Update:{' '}
                  <strong>
                    {formatDistanceToNow(
                      new Date(data?.logs?.deposit?.lastUpdatedTime)
                    )}
                  </strong>
                </div>
              )}
            </div>
          </Card>
          <Card>
            <div className='flex gap-3'>
              {data?.logs?.withdraw?.lastUpdatedTime && (
                <div>
                  Last Withdraw Update:{' '}
                  <strong>
                    {formatDistanceToNow(
                      new Date(data?.logs?.withdraw?.lastUpdatedTime)
                    )}
                  </strong>
                </div>
              )}
            </div>
          </Card>
        </div>
        <Search
          placeholder='Search Currency'
          onChange={searchCurrencyHandler}
        />
      </div>
      <Divider />
      <Table
        loading={isLoading}
        //@ts-ignore
        columns={columns}
        dataSource={dataSource ?? []}
        rowKey='_id'
        pagination={{ pageSize: 10 }}
      />
      {isError && <strong className='text-danger mt-3'>API ERROR!</strong>}
    </div>
  );
};
export default ProfitChartsPage;
