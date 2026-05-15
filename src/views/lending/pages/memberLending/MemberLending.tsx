import { useFetchMemberLending } from '@/hooks/lending/member/useFetchLendingMember';
import { Button, Input, Switch, Table, notification } from 'antd';
import { useState } from 'react';
import { PAGESIZE } from '../../constants';
import { formatNumber } from '@/helpers/formatNumber';
import { formatDate } from '@/helpers/formatDate';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { APP_BASE_URL } from '@/constants';
import { useBlockWithdraw } from '@/hooks/lending/withdraws/useBlockWithdraw';

const MemberLending = () => {
  const navigate = useAppNavigate();
  const [page, setPage] = useState(1);
  const [uid, setUid] = useState('');
  const onSearch = (uid: string) => {
    setPage(1);
    setUid(uid.trim());
  };
  const { data, isLoading } = useFetchMemberLending(page, uid);
  const response = data?.data;
  const { mutate } = useBlockWithdraw();
  const handleBlock = (accountId: number, isBlock: number) => {
    mutate(
      { accountId, isBlock },
      {
        onError() {
          notification.error({ message: `Failed` });
        },
        onSuccess() {
          notification.success({ message: `Successfully` });
        },
      }
    );
  };
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
    },

    {
      title: 'Currency ID',
      dataIndex: 'currencyId',
      key: 'currencyId',
    },

    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
    },
    {
      title: 'Locked',
      dataIndex: 'locked',
      key: 'locked',
    },
    {
      title: 'Created at',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: 'Updated at',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
    },
    {
      title: 'Block',
      dataIndex: 'block',
      key: 'block',
    },
    {
      dataIndex: 'action',
      key: 'action',
    },
  ];
  const dataSource = response?.members.map((member, index) => {
    const [uid, accounts] = member;
    return {
      serial: (page - 1) * PAGESIZE + index + 1,
      key: index,
      uid: <a href={`/tower/users/user-directory/${uid}/balances`}>{uid}</a>,
      currencyId: accounts.map((account, index) => (
        <p key={index}>{account.currencyId.toUpperCase()}</p>
      )),
      balance: accounts.map((account, index) => (
        <p key={index}>{formatNumber(Number(account.balance))}</p>
      )),
      locked: accounts.map((account, index) => (
        <p key={index}>{formatNumber(Number(account.locked))}</p>
      )),
      createdAt: accounts.map((account, index) => (
        <p key={index}>{formatDate(new Date(account.createdAt))}</p>
      )),
      updatedAt: accounts.map((account, index) => (
        <p key={index}>{formatDate(new Date(account.updatedAt))}</p>
      )),
      block: accounts.map((account, index) => (
        <p key={index}>
          <Switch
            onClick={() => handleBlock(Number(account.id), account.block)}
            checked={account.block === 1}
          />
        </p>
      )),
      action: (
        <div className='flex items-center gap-2'>
          <Button
            onClick={() =>
              navigate(`/${APP_BASE_URL}/lending/member/histories/${uid}`, {
                state: 'Member histories',
              })
            }
            type='primary'
          >
            Histories
          </Button>
        </div>
      ),
    };
  });
  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: response?.total,
    onChange: (page: number) => {
      setPage(page);
    },
  };
  const renderListMember = () => {
    return (
      <>
        <div>
          <Table
            loading={isLoading}
            dataSource={dataSource}
            columns={columns}
            pagination={paginationConfig}
          />
        </div>
      </>
    );
  };
  return (
    <div>
      <div className='top-bar header bg-white p-2 flex justify-between items-center  mx-0 my-2  rounded-md px-6'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearch(e.target.value)}
          placeholder='Enter uid to search...'
          enterButton
          allowClear
        />
        <span className='font-bold'>Total Member: {response?.total} </span>
      </div>

      {renderListMember()}
    </div>
  );
};

export default MemberLending;
