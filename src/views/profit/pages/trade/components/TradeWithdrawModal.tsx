import React, { useCallback, useMemo, useState } from 'react';
import { Input, Modal, notification } from 'antd';
import { UserOutlined, MoneyCollectOutlined } from '@ant-design/icons';
import { useGetUser } from '@/hooks/profit/charts/useGetUser';
import { useGetTradeWallet } from '@/hooks/profit/trade/useGetTradeWallet';
import { useProfitTradeWithdraw } from '@/hooks/profit/trade/useTradeWithdraw';
const { Search } = Input;

interface TradeWithdrawModalProps {
  isOpen: boolean;
  close: () => void;
  currency: string;
}

export const TradeWithdrawModal: React.FC<TradeWithdrawModalProps> = ({
  isOpen,
  close,
  currency,
}) => {
  const [uid, setUID] = useState(localStorage.getItem('trade-uid') || '');
  const [amount, setAmount] = useState(0);
  const wallets = useGetTradeWallet();
  const user = useGetUser();
  const withdrawProfitTrade = useProfitTradeWithdraw();

  // side effects
  React.useEffect(() => {
    if (withdrawProfitTrade.isLoading) {
      notification.open({
        message: `Processing`,
      });
    }
    notification.destroy();
    if (withdrawProfitTrade.isSuccess) {
      notification.success({
        message: `Withdraw successfully`,
      });
    }
    if (withdrawProfitTrade.error) {
      notification.warning({
        message: `Withdraw is failed`,
      });
    }
  }, [
    withdrawProfitTrade.isLoading,
    withdrawProfitTrade.isSuccess,
    withdrawProfitTrade.error,
  ]);

  const selectedCurrency = useMemo(
    () => wallets.data?.find((cur) => cur.currencyId === currency),
    [currency]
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

    withdrawProfitTrade.mutate(
      {
        currency_id: selectedCurrency?.currencyId || '',
        amount: amount,
        uid: uid,
      },
      {
        onSuccess: () => {
          notification.success({ message: 'Withdraw success' });
          wallets.refetch();
        },
      }
    );
  }, [
    uid,
    amount,
    selectedCurrency,
    user.isSuccess,
    wallets,
    withdrawProfitTrade,
  ]);

  const handleSearch = useCallback(() => {
    user.mutate(uid, {
      onSuccess: () => {
        notification.success({
          message: `Search User Successfully`,
        });
      },
      onError: () => {
        notification.warning({
          message: `User is not exist`,
        });
      }
    });
  }, [user, uid]);

  const handleCancel = useCallback(() => {
    close();
  }, [close]);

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
          style={{ fontSize: '14px' }}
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
