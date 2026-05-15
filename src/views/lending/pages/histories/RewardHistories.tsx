import { CANCEL, FINISHED, PAGESIZE, PENDING } from '../../constants';
import { Input, Radio, Table } from 'antd';
import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { formatDate } from '@/helpers/formatDate';
import { formatNumber } from '@/helpers/formatNumber';
import { useFetchPeriodStatistic } from '@/hooks/lending/period/useFetchRewardStatistc';
import BackPrevious from '../../components/BackPrevious';
import StatisticsCard from './components/StatisticsCard';
import { useFetchRewardHistories } from '@/hooks/lending/histories/useFetchPeriodHistories';
type periodHistoriesFilter = { uid: string; status: string; page: number };
export const getHistoriesStatus =  (status: Number)=>{
  switch (status){
    case 0 :{
      return  <span style={{ color: '#cb7f14' }}>Pending</span>
    }
    case 1:{
      return  <span style={{ color: '#32CD32' }}>Finished</span>
    }
    case -1 :{
      return  <span style={{ color: '#cf3812' }}>Cancel</span>
    }
  }}

const PeriodHistories = () => {
  const [searchParams] = useSearchParams();
  const { lendingId, rewardId } = Object.fromEntries(searchParams.entries());
  const [{ page, status, uid }, setFilter] = useState<periodHistoriesFilter>({
    uid: '',
    status: '',
    page: 1,
  });

  const { data, isLoading } = useFetchRewardHistories(
    lendingId,
    Number(rewardId),
    status,
    uid,
    page
  );
  const { data: statisticData, isLoading: statisticIsLoading } =
    useFetchPeriodStatistic(Number(lendingId), Number(rewardId));
  const response = data?.data;
  const statisticResponse = statisticData?.data;
  const onSearch = (uid: string) => {
    setFilter((preState)=>({...preState, page:1, uid}))
  };
  const onFilterStatus = (status: string) => {
    setFilter((preState)=>({...preState, page:1, status}))
  };
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'History ID',
      dataIndex: 'lendingId',
      key: 'lendingId',
    },
    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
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
  ];
  const list = response?.histories.map((item, index) => {
    return {
      key: index,
      serial: (page - 1) * PAGESIZE + index + 1,
      id: item.id,
      uid: (
        <a href={`/tower/users/user-directory/${item.uid}/balances`}>
          {item.uid}
        </a>
      ),
      lendingId: item.lendingId,
      amount: formatNumber(Number(item.amount)),
      finishAmount: formatNumber(item.finishAmount),
      lockupDate: formatDate(item.lockupDate),
      releaseDate: formatDate(item.releaseDate),
      status: getHistoriesStatus( Number(item.status))
    };
  });
  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: response?.total,
    onChange: (page: number) => {
      setFilter((preState)=>({...preState, page}))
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

  return (
    <div>
      <BackPrevious />
      <StatisticsCard
        statistic_1={{
          title: 'Need to paid',
          value: statisticResponse?.needToPay as number,
          color: '#cb7f14',
        }}
        suffix={statisticResponse?.currencyId.toUpperCase()}
        statistic_2={{
          title: 'Paid',
          value: statisticResponse?.paid as number,
          color: '#32CD32',
        }}
        isLoading={statisticIsLoading}
      />

      <div className='flex justify-between items-center  gap-2 mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearch(e.target.value)}
          placeholder='Enter uid to search...'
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

export default PeriodHistories;
