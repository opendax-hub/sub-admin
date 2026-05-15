import { APP_BASE_URL } from '@/constants';
import { useFetchLendingStatistic } from '@/hooks/lending/handleLending/useFetchLendingStatistic';
import { Button, Table } from 'antd';
import { useParams } from 'react-router-dom';
import BackPrevious from '../../components/BackPrevious';
import StatisticsCard from '../histories/components/StatisticsCard';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const LendingStatistics = () => {
  const navigate = useAppNavigate();
  const { lendingId } = useParams();
  const { data, isLoading } = useFetchLendingStatistic(lendingId as string);
  const response = data?.data;
  const dataSource = response?.rewardRegisterInfo.map((item, index) => {
    return {
      serial: index + 1,
      rewardId: item.rewardId,
      period: item.period,
      annualRate: item.annualRate,
      totalAmount: item.totalAmount,
      totalUser: item.totalUser,
      action: (
        <div className='flex items-center gap-2'>
          <Button
            onClick={() =>
              navigate(
                `/${APP_BASE_URL}/lending/period/histories?lendingId=${response.lendingId}&rewardId=${item.rewardId}`,
                {
                  state: 'Histories',
                }
              )
            }
            type='primary'
          >
            Histories
          </Button>
        </div>
      ),
    };
  });
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Reward ID',
      dataIndex: 'rewardId',
    },
    {
      title: 'Period',
      dataIndex: 'period',
    },

    {
      title: 'Annual rate(%)',
      dataIndex: 'annualRate',
    },

    {
      title: 'Total Amount',
      dataIndex: 'totalAmount',
    },

    {
      title: 'Total user',
      dataIndex: 'totalUser',
    },

    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
  ];
  return (
    <div>
      <BackPrevious />
      <StatisticsCard
        statistic_1={{
          title: 'Need to paid',
          value: response?.needToPay as number,
          color: '#cb7f14',
        }}
        suffix={response?.currencyId.toUpperCase()}
        statistic_2={{
          title: 'Paid',
          value: response?.paid as number,
          color: '#32CD32',
        }}
        isLoading={isLoading}
      />

      <Table
        columns={columns}
        dataSource={dataSource}
        loading={isLoading}
        pagination={false}
      />
    </div>
  );
};
export default LendingStatistics;
