//@ts-nocheck

import React, { useCallback, useState } from 'react';
import { Input, Modal, notification } from 'antd';
import { UserOutlined, MoneyCollectOutlined } from '@ant-design/icons';
import { useGetUser } from '@/hooks/profit/charts/useGetUser';
import { useGetDepositWallet } from '@/hooks/profit/deposit/useGetDepositWallet';
import { useProfitDepositWithdraw } from '@/hooks/profit/deposit/useDepositWithdraw';
const { Search } = Input;

interface DepositWithdrawModalProps {
  isOpen: boolean;
  close: () => void;
  currency: string;
}

export const DepositWithdrawModal: React.FC<DepositWithdrawModalProps> = ({
  isOpen,
  close,
  currency,
}) => {
  const [uid, setUID] = useState(localStorage.getItem('deposit-uid') || '');
  const [amount, setAmount] = useState(0);
  const feeAccounts = useGetDepositWallet();
  const user = useGetUser(uid);
  const withdrawProfitDeposit = useProfitDepositWithdraw();

  // side effects
  React.useEffect(() => {
    if (withdrawProfitDeposit.isLoading) {
      notification.open({
        message: `Processing`,
      });
    }
    notification.destroy();
    if (withdrawProfitDeposit.isSuccess) {
      notification.success({
        message: `Withdraw successfully`,
      });
    }
    if (withdrawProfitDeposit.error) {
      notification.warning({
        message: `Withdraw is failed`,
      });
    }
  }, [
    withdrawProfitDeposit.isLoading,
    withdrawProfitDeposit.isSuccess,
    withdrawProfitDeposit.error,
  ]);

  const selectedCurrency = feeAccounts.data?.find(
    (cur) => cur.currencyId === currency
  );

  const handleOk = useCallback(() => {
    if (!user.isSuccess || !uid) {
      return notification.warn({
        message: `Need to enter valid uid`,
      });
    }

    if (Number(amount) > Number(selectedCurrency?.remaining)) {
      return notification.warn({
        message: `Amount is larger than remain.`,
      });
    }

    withdrawProfitDeposit.mutate(
      {
        currency_id: selectedCurrency?.currencyId || '',
        amount: amount,
        uid: uid,
      },
      {
        onSuccess: () => {
          notification.success({ message: 'Withdraw success' });
          feeAccounts.refetch();
        },
      }
    );
  }, [uid, amount, selectedCurrency, user, feeAccounts, withdrawProfitDeposit]);

  const handleSearch = useCallback(() => {
    user.remove();
    user.refetch().finally(() => {
      if (user.isSuccess) {
        notification.success({
          message: `Search User Successfully`,
        });
        localStorage.setItem('deposit-uid', uid?.toUpperCase());
      }
    });
  }, [user]);

  const handleCancel = useCallback(() => {
    close();
  }, [close]);

  React.useEffect(() => {
    user.remove();
  }, []);

  return (
    <div>
      <Modal
        okText='Withdraw'
        title='Withdraw'
        visible={isOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Search
          value={uid}
          onChange={(e) => setUID(e.target.value)}
          onSearch={handleSearch}
          size='large'
          placeholder='Enter UID (ID123456789)'
          prefix={<UserOutlined />}
        />
        {user.data && (
          <div className='card mt-3'>
            <div className='card-header'>{user.data.uid}</div>
            <ul className='list-group list-group-flush'>
              <li className='list-group-item'>Member ID: {user.data.id}</li>
              <li className='list-group-item'>Email: {user.data.email}</li>
              <li className='list-group-item'>
                State:{' '}
                <span
                  className={
                    user.data.state === 'active'
                      ? 'text-success'
                      : 'text-danger'
                  }
                >
                  {user.data.state}
                </span>
              </li>
              <li className='list-group-item'>Role: {user.data.role}</li>
            </ul>
          </div>
        )}
        <Input
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          type='number'
          className='mt-3'
          size='large'
          placeholder='Amount'
          prefix={<MoneyCollectOutlined />}
        />
        <p
          style={{ fontSize: '12px' }}
          className='text-danger font-weight-bold text-right'
        >
          Remaining:{' '}
          {Intl.NumberFormat('en-US').format(
            Number(selectedCurrency?.remaining) || 0
          )}
        </p>
      </Modal>
    </div>
  );
};
