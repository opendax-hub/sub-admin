import { CANCEL, FINISHED, PAGESIZE, PENDING } from '../../constants';
import { DatePicker, Input, Radio, Table } from 'antd';
import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { formatDate } from '@/helpers/formatDate';
import { formatNumber } from '@/helpers/formatNumber';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useFetchListHistoryOfDate } from '@/hooks/lending/histories/useFetchListHistoryOfDay';
import moment, { Moment } from 'moment';
import { getHistoriesStatus } from './RewardHistories';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
type historiesOfDayFilter = {
  page: number;
  status: string;
  uid: string;
  dateFilter: { startDate: string; endDate: string };
};
const HistoriesOfDate = () => {
  const navigate = useAppNavigate();
  const dateFormat = 'MM/DD/YYYY';
  const [searchParams] = useSearchParams();
  const { startDate, endDate } = Object.fromEntries(searchParams.entries());
  const [{ page, status, uid, dateFilter }, setFilter] =
    useState<historiesOfDayFilter>({
      page: 1,
      status: '',
      uid: '',
      dateFilter: { startDate, endDate },
    });
  const { data, isLoading } = useFetchListHistoryOfDate(
    dateFilter.startDate,
    dateFilter.endDate,
    status,
    uid,
    page
  );
  const { RangePicker } = DatePicker;
  const response = data?.data;
  const onSearch = (uid: string) => {
    setFilter((preFilter) => ({ ...preFilter, page: 1, uid }));
  };
  const onFilterStatus = (status: string) => {
    setFilter((preFilter) => ({ ...preFilter, page: 1, status }));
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
      title: 'Reward ID',
      dataIndex: 'rewardId',
      key: 'rewardId',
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
      status: getHistoriesStatus(Number(item.status)),
      rewardId: item.rewardId,
    };
  });
  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: response?.total,
    onChange: (page: number) => {
      setFilter((preFilter) => ({ ...preFilter, page }));
    },
  };
  const handleDatePicker = (value: Moment[]) => {
    const [start, end] = value;
    setFilter((preFilter) => ({
      ...preFilter,
      page: 1,
      dateFilter: {
        startDate: start.toDate().toDateString(),
        endDate: end.toDate().toDateString(),
      },
    }));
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
      <div className='mb-2'>
        <span className='text-gray-600 font-bold' onClick={() => navigate(-1)}>
          <ArrowLeftOutlined style={{ fontSize: 20 }} />
        </span>
        <span className=' text-gray-600 font-bold pl-6'>BACK</span>
      </div>
      <div className='flex justify-between items-center  gap-2 mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearch(e.target.value)}
          placeholder='Enter uid to search...'
          enterButton
          allowClear
        />
        <div>
          <RangePicker
            onChange={(value) => handleDatePicker(value as Moment[])}
            value={[
              moment(new Date(dateFilter.startDate), dateFormat),
              moment(new Date(dateFilter.endDate), dateFormat),
            ]}
            allowClear={false}
          />
          <Radio.Group
            className='ml-3'
            onChange={(e) => onFilterStatus(e.target.value)}
          >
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

export default HistoriesOfDate;
