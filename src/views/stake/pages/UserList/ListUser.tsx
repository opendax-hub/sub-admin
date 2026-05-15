import { formatDate } from '@/helpers/formatDate';
import { useFetchUserList } from '@/hooks/stake/user/useFetchUsers';
import { Button, DatePicker, Input, Radio, Spin, Table } from 'antd';
import { useState } from 'react';
import { PAGESIZE } from '../../constants';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { APP_BASE_URL } from '@/constants';
import ListUserStyle from './ListUser.Style';
import { formatNumber } from '@/helpers/formatNumber';
import moment, { Moment } from 'moment';
import { useTotalStake } from '@/hooks/stake/user/useTotalStake';
const { RangePicker } = DatePicker;
const UserList = () => {
  const dateFormat = 'MM/DD/YYYY';
  const [page, setPage] = useState<number>(1);
  const navigate = useAppNavigate();
  const [search, setSearch] = useState<{
    uid: string;
    date: { startDate: string; endDate: string };
  }>({
    uid: '',
    date: {
      startDate: new Date().toDateString(),
      endDate: new Date().toDateString(),
    },
  });
  const { data, isLoading } = useFetchUserList(page, search.uid, search.date);
  const userStakes = data?.data;
  const { data: totalStake, isLoading: totalStakeLoading } = useTotalStake();
  const member_ids = [];
  for (const member_id in userStakes) {
    member_ids.push(member_id);
  }
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },

    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
    },
    {
      title: 'Account ID',
      dataIndex: 'id',
      key: 'id',
      render: (id: number[]) => (
        <ul>
          {id.map((i, index) => (
            <li key={index}>{i}</li>
          ))}
        </ul>
      ),
    },

    {
      title: 'Currency',
      dataIndex: 'currency_id',
      key: 'currency_id',
      render: (currency_id: string[]) => (
        <ul>
          {currency_id.map((i, index) => (
            <li key={index}>{i}</li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
      render: (balance: number[]) => (
        <ul>
          {balance.map((i, index) => (
            <li key={index}>{i}</li>
          ))}
        </ul>
      ),
    },
    {
      dataIndex: 'Locked',
      key: 'locked',
    },
    {
      title: 'Created at',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (created_at: Date[]) => (
        <ul>
          {created_at.map((i, index) => (
            <li key={index}>{i}</li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Updated at',
      dataIndex: 'updated_at',
      key: 'updated_at',
      render: (updated_at: number[]) => (
        <ul>
          {updated_at.map((i, index) => (
            <li key={index}>{i}</li>
          ))}
        </ul>
      ),
    },
    {
      dataIndex: 'history',
      key: 'history',
    },
  ];
  const dataSource = member_ids.map((id, index) => {
    const users = userStakes?.[Number(id)];
    const userInfo = users?.[0];
    return {
      key: index,
      serial: (page - 1) * PAGESIZE + index + 1,
      id: users?.map((user) => user.id),
      email: userInfo?.email,
      uid: (
        <a href={`/tower/users/user-directory/${userInfo?.uid}/balances`}>
          {userInfo?.uid}
        </a>
      ),
      currency_id: users?.map((user) => user.currency_id.toLocaleUpperCase()),
      balance: users?.map((user) => formatNumber(Number(user.balance))),
      locked: userInfo?.locked,
      created_at: users?.map((user) => formatDate(user.created_at)),
      updated_at: users?.map((user) => formatDate(user.updated_at)),

      history: (
        <span
          className='text-blue-500 cursor-pointer'
          onClick={() =>
            navigate(`/${APP_BASE_URL}/stake/user/history/${id}`, {
              state: 'User History',
            })
          }
        >
          <Button type='primary'>History</Button>
        </span>
      ),
    };
  });
  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: data?.totalMember,
    onChange: (page: number) => {
      setPage(page);
    },
  };
  const handleDatePicker = (pickerValue: Moment[]) => {
    setSearch({
      ...search,
      date: {
        startDate: pickerValue[0].toDate().toDateString(),
        endDate: pickerValue[1].toDate().toDateString(),
      },
    });
    setPage(1);
  };
  return (
    <ListUserStyle>
      <div className='top-bar header bg-white p-2 flex justify-around items-center  mx-0 my-2  rounded-md'>
        {!isLoading && !totalStakeLoading ? (
          <>
            <Input.Search
              style={{ width: 300 }}
              placeholder='Enter uid to search...'
              enterButton
              allowClear
              value={search.uid}
              onChange={(e) => {
                setSearch({ ...search, uid: e.target.value });
                setPage(1);
              }}
            />

            <div>
              <Radio.Button
                onClick={() => {
                  setSearch({
                    ...search,
                    date: { startDate: '', endDate: '' },
                  });
                }}
              >
                List Of User
              </Radio.Button>
              <span> Total users stake: {totalStake?.data} </span>
              {search.date.endDate && search.date.endDate && (
                <span style={{ marginLeft: 4 }}>
                  Stake of day: {data?.totalAccount}{' '}
                </span>
              )}
              <RangePicker
                allowClear={false}
                value={
                  search.date.startDate === '' && search.date.endDate === ''
                    ? null
                    : [
                        moment(new Date(search.date.startDate), dateFormat),
                        moment(new Date(search.date.endDate), dateFormat),
                      ]
                }
                onChange={(value) => handleDatePicker(value as Moment[])}
              />
            </div>
          </>
        ) : (
          <Spin />
        )}
      </div>
      <div className='mt-3'>
        <Table
          pagination={paginationConfig}
          loading={isLoading}
          columns={columns}
          dataSource={dataSource}
        />
      </div>
    </ListUserStyle>
  );
};
export default UserList;
