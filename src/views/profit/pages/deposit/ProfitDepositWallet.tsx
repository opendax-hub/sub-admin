import React, { useState } from 'react';
import { useGetDepositWallet } from '@/hooks/profit/deposit/useGetDepositWallet';
import { Alert, Button, Table } from 'antd';
import { DepositWithdrawModal } from './components/DepositWithdrawModal';
import { CURRENCY_ICONS } from '@/constants/currency-icons';

const ProfitAccounts = () => {
  const { data } = useGetDepositWallet();
  const [isWithdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [currency, setCurrency] = useState('');

  const accounts = (data || []).map((account) => {
    return {
      ...account,
      currencyId: (
        <div>
          <img
            className='inline-block'
            // @ts-ignore
            src={CURRENCY_ICONS[account?.currencyId?.toLowerCase()]?.icon_url}
            alt='icon'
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
          message='Deposit Wallet'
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
          <DepositWithdrawModal
            currency={currency}
            isOpen={isWithdrawModalOpen}
            close={() => setWithdrawModalOpen(false)}
          />
        )}
      </React.Fragment>
    </div>
  );
};

export default ProfitAccounts;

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
