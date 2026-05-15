import React, { useCallback, useState } from 'react';
import { Alert, Button, Table } from 'antd';
import { TradeWithdrawModal } from './components/TradeWithdrawModal';
import { useGetTradeWallet } from '@/hooks/profit/trade/useGetTradeWallet';
import { useFetchCurrencies } from '@/hooks/currencies/list/useFetchCurrencies';
import { CURRENCY_ICONS } from '@/constants/currency-icons';

const ProfitTradeWallet = () => {
  const { data } = useGetTradeWallet();
  const { data: currencies = [] } = useFetchCurrencies();
  const [isWithdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [currency, setCurrency] = useState('');

  const getCurrencyIcon = useCallback((currencyId: string) => {
    // @ts-ignore
    return currencies.find((currency) => currency.id === currencyId)?.icon_url || CURRENCY_ICONS[currencyId];
  }, [currencies]);

  const accounts = (data || []).map((account) => {
    return {
      ...account,
      currencyId: (
        <div>
          <img
            className='inline-block'
            width={20}
            src={getCurrencyIcon(account?.currencyId?.toLowerCase())}
            alt={account?.currencyId?.toUpperCase()}
          />
          <span className='ml-2 align-middle'>
            {account?.currencyId?.toUpperCase()}
          </span>
        </div>
      ),
      total: Intl.NumberFormat('en-US').format(Number(account?.total) || 0),
      remaining: Intl.NumberFormat('en-US').format(
        Number(account?.remaining) || 0
      ),
      spent: Intl.NumberFormat('en-US').format(Number(account?.spent) || 0),
      action: (
        <div>
          <Button
            type='primary'
            onClick={() => {
              setWithdrawModalOpen(true);
              setCurrency(account?.currencyId);
            }}
          >
            Withdraw
          </Button>
        </div>
      ),
    };
  });

  return (
    <div>
      <div className='mb-3'>
        <Alert
          message='Trade Wallet'
          description='You can withdraw and send to an user with UID.'
          type='info'
          showIcon
        />
      </div>
      <React.Fragment>
        <Table
          pagination={{ pageSize: 1000 }}
          columns={columns}
          dataSource={accounts ?? []}
        />
        {isWithdrawModalOpen && (
          <TradeWithdrawModal
            currency={currency}
            isOpen={isWithdrawModalOpen}
            close={() => setWithdrawModalOpen(false)}
          />
        )}
      </React.Fragment>
    </div>
  );
};

export default ProfitTradeWallet;

const columns = [
  {
    title: 'Currency ID',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'Total',
    dataIndex: 'total',
    key: 'total',
  },
  {
    title: 'Remaining',
    dataIndex: 'remaining',
    key: 'remaining',
  },
  {
    title: 'Spent',
    dataIndex: 'spent',
    key: 'spent',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];
