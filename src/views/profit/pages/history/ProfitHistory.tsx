import React, { useCallback } from 'react';
import { Alert, Table, Tag } from 'antd';
import { useGetWithdrawHistory } from '@/hooks/profit/history/useGetWithdrawsHistory';
import { formatDistance } from 'date-fns';
import { CURRENCY_ICONS } from '@/constants/currency-icons';
import { useFetchCurrencies } from '@/hooks/currencies/list/useFetchCurrencies';

const ProfitTradeWallet = () => {
  const { data } = useGetWithdrawHistory();
    const { data: currencies = [] } = useFetchCurrencies();
  
  const getCurrencyIcon = useCallback((currencyId: string) => {
    // @ts-ignore
    return currencies.find((currency) => currency.id === currencyId)?.icon_url || CURRENCY_ICONS[currencyId];
  }, [currencies]);

  const accounts = (data || []).map((history) => {
    return {
      ...history,
      currencyId: (
        <div>
          <img
            className='inline-block'
            width={20}
            src={getCurrencyIcon(history?.currencyId?.toLowerCase())}
            alt={history?.currencyId?.toUpperCase()}
          />
          <span className='ml-2 align-middle'>
            {history?.currencyId?.toUpperCase()}
          </span>
        </div>
      ),
      amount: Intl.NumberFormat('en-US').format(Number(history?.amount) || 0),
    };
  });

  return (
    <div>
      <div className='mb-3'>
        <Alert
          message='Withdraws History'
          description='Deposit & Trade.'
          type='info'
          showIcon
        />
      </div>
      <React.Fragment>
        <Table columns={columns} dataSource={accounts ?? []} />
      </React.Fragment>
    </div>
  );
};

export default ProfitTradeWallet;

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'Member ID',
    dataIndex: 'memberId',
    key: 'memberId',
  },
  {
    title: 'Currency ID',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'Type',
    dataIndex: 'type',
    key: 'type',
    render: (type: 'deposit' | 'trade') => (
      <Tag color={type === 'deposit' ? '#2db7f5' : '#87d068'}>
        {type?.toUpperCase()}
      </Tag>
    ),
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: 'Created At',
    dataIndex: 'createdAt',
    key: 'createdAt',
    render: (createdAt: string) =>
      formatDistance(new Date(createdAt), new Date(), { addSuffix: true }),
  },
];
