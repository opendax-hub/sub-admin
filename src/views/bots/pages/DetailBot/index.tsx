import React, { useCallback, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Badge, Button, Switch, Table, Tag, notification } from 'antd';
import Style from './style';
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useGetBotDetail } from '@/hooks/bot/hooks/bots/useGetBotDetail';
import { BotWallet } from '@/hooks/bot/model/bot';
import { EditModal } from './modals/EditModal';
import {
  EditOutlined,
  SyncOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { useUpdateWalletActive } from '@/hooks/bot/hooks/bots/useUpdateActive';
import { addHours, formatDistance } from 'date-fns';
import { useUpdateBotWallets } from '@/hooks/bot/hooks/bots/useUpdateWallets';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const DetailBot: React.FC = (props) => {
  const navigate = useAppNavigate();
  const { id } = useParams();
  const { data: botDetail, refetch, isLoading } = useGetBotDetail(id ?? '');
  const updateActiveMutation = useUpdateWalletActive();
  const [editableBotWallet, setEditableBotWallet] = React.useState<BotWallet>();

  useEffect(() => {
    refetch();
  }, [id, refetch]);

  const bWallets = useMemo(
    () =>
      botDetail?.wallets?.map((wallet: BotWallet) => {
        return {
          ...wallet,
          currencyId: (
            <div className='flex items-center gap-3'>
              <img
                width={30}
                height={30}
                src={wallet.currency?.iconUrl}
                alt={wallet.currency?.id}
              />
              <span>{wallet?.currencyId?.toUpperCase()}</span>
            </div>
          ),
          initialTotal: (
            <div>
              {wallet?.isChangedTotal && (
                <span className='bg-red-100 text-red-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300'>
                  Edited
                </span>
              )}
              <span className='mr-3'>{wallet?.initialTotal}</span>
              <Button
                type='text'
                icon={<EditOutlined />}
                onClick={() => handleEdit(wallet.currencyId)}
              />
            </div>
          ),
          initialBalance: wallet?.isChangedTotal ? (
            <span className='line-through'>{wallet.initialBalance}</span>
          ) : (
            wallet?.initialBalance
          ),
          initialLocked: wallet?.isChangedTotal ? (
            <span className='line-through'>{wallet.initialLocked}</span>
          ) : (
            wallet?.initialLocked
          ),
          currentTotal: (
            <span
              className={
                wallet.totalStatus === 'decrease'
                  ? 'text-danger'
                  : wallet.totalStatus === 'increase'
                  ? 'text-success'
                  : ''
              }
            >
              {wallet.totalStatus === 'increase' && <ArrowUpOutlined />}
              {wallet.totalStatus === 'decrease' && <ArrowDownOutlined />}
              {wallet?.currentTotal}
            </span>
          ),
          active: (
            <Switch
              defaultChecked={wallet?.active}
              onChange={(e) => onChangeCurrencyToggle(e, wallet.currencyId)}
            />
          ),
          updated: (
            <>
              {addHours(new Date(wallet.updatedAt), 1) > new Date() ? (
                <Tag className='ml-3' color='blue'>
                  NEW
                </Tag>
              ) : (
                <span>
                  {formatDistance(new Date(wallet.updatedAt), Date.now(), {
                    addSuffix: true,
                  })}
                </span>
              )}
            </>
          ),
        };
      }),
    [botDetail, id]
  );

  const updateWalletsMutation = useUpdateBotWallets();

  const handleEdit = useCallback(
    (currencyId: string) => {
      const selectedBotWallet = botDetail?.wallets?.find(
        (wallet) => wallet.currencyId === currencyId
      );

      if (selectedBotWallet) setEditableBotWallet(selectedBotWallet);
    },
    [botDetail]
  );

  const onChangeCurrencyToggle = useCallback(
    (checked: boolean, currencyId: string) => {
      updateActiveMutation.mutate(
        {
          memberId: id ?? '',
          currencyId,
          active: checked,
        },
        {
          onSuccess: () => {
            refetch();
            notification.success({
              message: `${
                checked ? 'Turned on' : 'Turned off'
              } ${currencyId?.toUpperCase()}`,
            });
          },
          onError: (error) => {
            notification.error({
              message:
                'Can not update active' + ' ' + currencyId?.toUpperCase(),
            });
          },
        }
      );
    },
    [id, refetch, updateActiveMutation]
  );

  const columns = [
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      children: [
        {
          title: 'Initial',
          dataIndex: 'initialTotal', // Use 'initialTotal' key
          key: 'initialTotal', // Use the same key
        },
        {
          title: 'Current',
          dataIndex: 'currentTotal', // Use 'currentTotal' key
          key: 'currentTotal', // Use the same key
        },
      ],
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
      children: [
        {
          title: 'Initial',
          dataIndex: 'initialBalance', // Use 'initialBalance' key
          key: 'initialBalance', // Use the same key
        },
        {
          title: 'Current',
          dataIndex: 'currentBalance', // Use 'currentBalance' key
          key: 'currentBalance', // Use the same key
        },
      ],
    },
    {
      title: 'Lock',
      dataIndex: 'lock',
      key: 'lock',
      children: [
        {
          title: 'Initial',
          dataIndex: 'initialLocked', // Use 'initialLock' key
          key: 'initialLocked', // Use the same key
        },
        {
          title: 'Current',
          dataIndex: 'currentLocked', // Use 'currentLock' key
          key: 'currentLocked', // Use the same key
        },
      ],
    },
    {
      title: 'Active',
      key: 'active',
      dataIndex: 'active',
    },
    {
      title: 'Updated',
      key: 'updated',
      dataIndex: 'updated',
    },
  ];

  const updateWallets = useCallback(() => {
    if (!id) return;

    updateWalletsMutation.mutate(id, {
      onSuccess: () => {
        refetch();
        notification.success({
          message: `Updated wallets`,
        });
      },
      onError: (error) => {
        notification.error({
          message: 'Can not update wallets',
        });
      },
    });
  }, [id, updateWalletsMutation, refetch]);

  return (
    <Style>
      <header className='flex items-center mx-0 my-2 bg-white p-2 rounded-md'>
        <IoMdArrowRoundBack
          className='text-4xl cursor-pointer mr-3'
          onClick={() => navigate(-1)}
        />
        <h2 className='m-0'>{`uid: ${id ? id : ''}`}</h2>
      </header>
      <div className='flex items-center justify-end my-3'>
        <Tag color='blue'>Total: {bWallets?.length}</Tag>
        <Button type='primary' onClick={updateWallets} icon={<SyncOutlined />}>
          Update Wallets
        </Button>
      </div>

      <Table
        pagination={false}
        columns={columns}
        dataSource={bWallets}
        bordered
        loading={isLoading}
      />
      <EditModal
        editableBotWallet={editableBotWallet}
        open={Boolean(editableBotWallet)}
        setOpen={() => {
          setEditableBotWallet(undefined);
        }}
        refetch={refetch}
      />
    </Style>
  );
};

export default DetailBot;
