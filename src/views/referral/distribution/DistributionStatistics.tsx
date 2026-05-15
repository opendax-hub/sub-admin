import React, { memo, useCallback, useMemo } from 'react';
import { Space, Table, Tag } from 'antd';
import { useGetDistributionStatistics } from '@/hooks/referrals/distribution/useGetDistributionStatistics';
import { format } from 'date-fns';
// @ts-ignore
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const currencyDistributionColumns = [
  {
    title: 'Currency',
    dataIndex: 'currency',
    key: 'currency',
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
  },
];

const distributionListColumns = [
  {
    title: 'UID',
    dataIndex: 'uid',
    key: 'uid',
  },
  {
    title: 'Currency',
    dataIndex: 'currency',
    key: 'currency',
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
  },
];


const DistributionStatistics = () => {
  const { data: distributionStatistics } = useGetDistributionStatistics();
  const currencyDistibutionDates = useMemo(
    () => distributionStatistics?.map((item) => item.date) || [],
    [distributionStatistics]
  );

  const [selectedDate, setSelectedDate] = React.useState(new Date());

  const onDatePickerChange = useCallback((date: Date | null) => {
    setSelectedDate(date || new Date());
  }, []);

  const currencyDistribution = useMemo(() => {
    const data = distributionStatistics?.find((item) => {
      return (
        format(new Date(item.date), 'yyyy-MM-dd') ===
        format(new Date(selectedDate), 'yyyy-MM-dd')
      );
    });

    return (
      data?.currency_distribution.map((value) => ({
        currency: (
          <Space direction='horizontal'>
            <img
              src={value.currency_url}
              alt={value.currency_id}
              style={{ width: 20, height: 20, marginRight: 5 }}
            />
            {value?.currency_id?.toUpperCase()}
          </Space>
        ),
        amount: value.amount,
        status: (
          <Tag color={value.status === 'finished' ? 'green' : 'blue'}>
            {value.status === 'finished' ? 'Finished' : 'Pending'}
          </Tag>
        ),
      })) || []
    );
  }, [distributionStatistics, selectedDate]);

  const distributionHistory = useMemo(() => {
    const data = distributionStatistics?.find((item) => {
      return (
        format(new Date(item.date), 'yyyy-MM-dd') ===
        format(new Date(selectedDate), 'yyyy-MM-dd')
      );
    });

    return (
      data?.distributions.map((value) => ({
        uid: value.main_uid,
        currency: (
          <Space direction='horizontal'>
            <img
              src={value.currency_url}
              alt={value.currency_id}
              style={{ width: 20, height: 20, marginRight: 5 }}
            />
          </Space>
        ),
        amount: <div>Got <strong>{value.reward_balance}</strong> from <strong>{value.referral_uid}</strong></div>,
        status: (
          <Tag color={value.status === 'finished' ? 'green' : 'blue'}>
            {value.status === 'finished' ? 'Finished' : 'Pending'}
          </Tag>
        ),
      })) || []
    );
  }, [distributionStatistics, selectedDate]);

  return (
    <Space direction='vertical'>
      <Space direction='vertical'>
        <DatePicker
          inline
          selected={selectedDate}
          onChange={onDatePickerChange}
          dayClassName={(date: Date) =>
            currencyDistibutionDates.includes(format(date, 'yyyy-MM-dd'))
              ? 'font-bold text-xl'
              : ''
          }
        />
      </Space>
      <Space>
        <Table columns={currencyDistributionColumns} dataSource={currencyDistribution} />
        <Table columns={distributionListColumns} dataSource={distributionHistory} />
      </Space>
    </Space>
  );
};

export default memo(DistributionStatistics);
