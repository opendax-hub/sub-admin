import { useFetchMemberHistories } from '@/hooks/lending/histories/useFetchMemberHistories';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CANCEL, FINISHED, PAGESIZE, PENDING } from '../../constants';
import { formatNumber } from '@/helpers/formatNumber';
import { formatDate } from '@/helpers/formatDate';
import { Input, Radio, Table } from 'antd';
import { useFetchMemberStatistic } from '@/hooks/lending/member/useFetchMemberStatstic';
import BackPrevious from '../../components/BackPrevious';
import { getHistoriesStatus } from './RewardHistories';
type historyFilter = { page: number; lendingId: string; status: string };
const MemberHistories = () => {
  const { uid } = useParams();

  const [{ lendingId, page, status }, setFilter] = useState<historyFilter>({
    page: 1,
    status: '',
    lendingId: '',
  });
  const [lendingIdStatistic, setLendingIdStatistic] = useState('');
  const { data, isLoading } = useFetchMemberHistories(
    uid as string,
    lendingId,
    page,
    status
  );
  const { data: statisticData, isLoading: isLoadingStatistic } =
    useFetchMemberStatistic(uid as string, lendingIdStatistic);
  const response = data?.data;
  const statisticResponse = statisticData?.data;
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'History ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Lending ID',
      dataIndex: 'lendingId',
      key: 'lendingId',
    },

    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: 'Finish Amount',
      dataIndex: 'finishAmount',
      key: 'finishAmount',
    },
    {
      title: 'Lockup Date',
      dataIndex: 'lockupDate',
      key: 'lockupDate',
    },
    {
      title: 'Release Date',
      dataIndex: 'releaseDate',
      key: 'releaseDate',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Reward ID',
      dataIndex: 'rewardId',
      key: 'rewardId',
    },
  ];
  const list = response?.histories.map((item, index) => {
    return {
      key: index,
      serial: (page - 1) * PAGESIZE + index + 1,
      id: item.id,
      lendingId: item.lendingId,
      amount: formatNumber(Number(item.amount)),
      finishAmount: formatNumber(item.finishAmount),
      lockupDate: formatDate(item.lockupDate),
      releaseDate: formatDate(item.releaseDate),
      status:  getHistoriesStatus( Number(item.status)),
        rewardId: item.rewardId
    };
  });

  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: response?.total,
    onChange: (page: number) => {
      setFilter((preState) => ({ ...preState, page }));
    },
  };

  const renderListHistories = () => {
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
  const statisticColumns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Lending Id',
      dataIndex: 'lendingId',
      key: 'lendingId',
    },
    {
      title: 'Currency ID',
      dataIndex: 'currencyId',
      key: 'currencyId',
    },
    {
      title: 'Need to pay',
      dataIndex: 'needToPay',
      key: 'needToPay',
    },
    {
      title: 'Paid',
      dataIndex: 'paid',
      key: 'paid',
    },
  ];
  const statisticList = statisticResponse?.map((item, index) => {
    return {
      key: index,
      serial: index + 1,
      lendingId: item.lendingId,
      currencyId: item.currencyId.toUpperCase(),
      needToPay: formatNumber(item.needToPay),
      paid: formatNumber(item.paid),
    };
  });
  const renderListStatistic = () => {
    return (
      <>
        <div>
          <Table
            loading={isLoadingStatistic}
            dataSource={statisticList}
            columns={statisticColumns}
          />
        </div>
      </>
    );
  };
  const onSearch = (lendingId: string) => {
    setFilter((preState) => ({ ...preState, page: 1, lendingId }));
  };
  const onFilterStatus = (status: string) => {
    setFilter((preState) => ({ ...preState, page: 1, status }));
  };
  const onSearchStatistic = (lendingId: string) => {
    setLendingIdStatistic(lendingId);
  };
  return (
    <div>
      <BackPrevious />
      <div className='mb-2'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearchStatistic(e.target.value)}
          placeholder='Enter lending id to search...'
          enterButton
          allowClear
        />
        <div className='mt-3'>{renderListStatistic()}</div>
      </div>

      <div className='flex justify-between items-center  gap-2 mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearch(e.target.value)}
          placeholder='Enter lending id to search...'
          enterButton
          allowClear
        />
        <div>
          <Radio.Group onChange={(e) => onFilterStatus(e.target.value)}>
            <Radio.Button value=''>Histories</Radio.Button>
            <Radio.Button style={{ color: '#32CD32' }} value={FINISHED}>
              Finished
            </Radio.Button>
            <Radio.Button style={{ color: '#cb7f14' }} value={PENDING}>
              Pending
            </Radio.Button>
            <Radio.Button style={{ color: '#cf3812' }} value={CANCEL}>
              Cancel
            </Radio.Button>
          </Radio.Group>
        </div>
      </div>

      {renderListHistories()}
    </div>
  );
};

export default MemberHistories;
