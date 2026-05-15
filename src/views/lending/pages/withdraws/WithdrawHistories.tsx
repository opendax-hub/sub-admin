import { useState } from 'react';
import { PAGESIZE} from '../../constants';
import { formatNumber } from '@/helpers/formatNumber';
import { formatDate } from '@/helpers/formatDate';
import { Input, Table } from 'antd';
import { useFetchWithdrawHistories } from '@/hooks/lending/withdraws/useFetchWithdrawHistories';
const WithdrawHistories = () => {
  const [page, setPage] = useState(1);
  const [tid, setTid] = useState('');
  const { data, isLoading } = useFetchWithdrawHistories(tid, page);
  const response = data?.data;
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'tid',
      dataIndex: 'tid',
      key: 'tid',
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
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: 'Completed At',
      dataIndex: 'completedAt',
      key: 'completedAt',
    },
  ];
  const list = response?.withdraws.map((item, index) => {
    return {
      key: index,
      serial: (page - 1) * PAGESIZE + index + 1,
      id: item.id,
      uid: (
        <a href={`/tower/users/user-directory/${item.uid}/balances`}>
          {item.uid}
        </a>),
      currencyId: item.currencyId.toUpperCase(),
      amount: formatNumber(Number(item.amount)),
      completedAt: formatDate(item.completedAt),
      tid: item.tid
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

  const renderListWithdraws = () => {
    return (
      <>
        <div>
          <Table
            loading={isLoading}
            dataSource={list}
            columns={columns}
            pagination={paginationConfig}
          />
        </div>
      </>
    );
  };
const onSearch = (tid: string)=>{
  setPage(1);
  setTid(tid.trim())
}
  return (
    <div>
      <div className='flex justify-between items-center  gap-2 mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearch(e.target.value)}
          placeholder='Enter tid to search...'
          enterButton
          allowClear
        />
      </div>
      {renderListWithdraws()}
    </div>
  );
};

export default WithdrawHistories;
