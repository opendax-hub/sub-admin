import { APP_BASE_URL } from '@/constants';
import { Button, Table } from 'antd';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { useParams } from 'react-router-dom';
import StatisticStyle from './StatisticStake.Style';
import Back from '../../components/Back';
import TopCardStatistic from '../../components/TopCardStatistic';
import { useFetchRewardsStatistic } from '@/hooks/stake/handleStake/useFetchStakeStatistic';
import { formatNumber } from '@/helpers/formatNumber';

const StatisticStake = () => {
  const { stake_id } = useParams();
  const { data: response, isLoading } = useFetchRewardsStatistic(
    stake_id as string
  );
  const statistics = response?.data;
  const rewards = statistics?.rewards;
  const userOfRewards = statistics?.userOfRewards;
  const needToPay = statistics?.needToPay;
  const paid = statistics?.paid;
  const currency = statistics?.currency;
  const navigate = useAppNavigate();
  let totalUsers;
  if (userOfRewards) {
    const userSet = new Set<number>();
    let arrayValues = Object.values(userOfRewards);
    arrayValues.forEach((values) => {
      values.forEach((value) => userSet.add(value));
    });
    totalUsers = userSet.size;
  }
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Reward ID',
      dataIndex: 'reward_id',
    },
    {
      title: 'Period days',
      dataIndex: 'period',
    },

    {
      title: 'Annual rate',
      dataIndex: 'annual_rate',
    },
    {
      title: 'Users',
      dataIndex: 'user',
    },
    {
      dataIndex: 'history',
    },
  ];
  const dataSource = rewards?.map((reward, index) => {
    return {
      key: reward.reward_id,
      serial: index + 1,
      reward_id: reward.reward_id,
      period: formatNumber(reward.period),
      annual_rate: formatNumber(reward.annual_rate),
      user: userOfRewards?.[reward.reward_id]
        ? userOfRewards?.[reward.reward_id].length
        : 0,
      history: (
        <span
          className='text-blue-500 cursor-pointer'
          onClick={() =>
            navigate(`/${APP_BASE_URL}/stake/history/${reward.reward_id}`, {
              state: 'Stake History',
            })
          }
        >
          <Button type='primary'>History</Button>
        </span>
      ),
    };
  });
  return (
    <StatisticStyle>
      <div>
        <Back />
        <div className='mt-3 min-w-full '>
          <TopCardStatistic
            isLoading={isLoading}
            statistic_1={{
              title: 'Need to pay',
              value: formatNumber(needToPay),
              color: '#cb7f14',
            }}
            statistic_2={{
              title: 'Paid',
              value: formatNumber(paid),
              color: '#32CD32',
            }}
            suffix={currency?.toLocaleUpperCase()}
          />

          <TopCardStatistic
            statistic_1={{
              title: 'Rewards',
              value: rewards?.length as number,
              color: '#32CD32',
            }}
            statistic_2={{
              title: 'Total users',
              value: totalUsers as number,
              color: '#32CD32',
            }}
            isLoading={isLoading}
          />
        </div>
        <Table
          columns={columns}
          dataSource={dataSource}
          loading={isLoading}
          pagination={false}
        />
      </div>
    </StatisticStyle>
  );
};
export default StatisticStake;
