import { useMemo, useState } from 'react';
import { useGetReferralRewards } from '@/hooks/referrals/reward/useGetRewardList';
import { Button, Table, Tooltip } from 'antd';
import _toUpper from 'lodash/toUpper';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import ModalCreateReward from './components/ModalCreateReward';

const columns = [
  {
    title: 'TOP',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'Reward Amount',
    dataIndex: 'rewardAmount',
    key: 'rewardAmount',
  },
  {
    title: 'Currency',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];

const ReferralReward = () => {
  const [showCreateReward, setShowCreateReward] = useState(false);

  const { data: rewards, refetch } = useGetReferralRewards();
  const dataSource = useMemo(
    () =>
      rewards?.map((reward, index) => {
        return {
          ...reward,
          currencyId: _toUpper(reward.currencyId),
          action: (
            <>
              <Button type='primary' className='ml-3' icon={<EditOutlined />} />
              {index === rewards.length - 1 && (
                <Button className='ml-3' danger>
                  Delete
                </Button>
              )}
            </>
          ),
        };
      }),
    [rewards]
  );

  return (
    <>
      <Table className='mt-3' dataSource={dataSource} columns={columns} />
      <Tooltip title='Add Reward'>
        <Button
          onClick={() => setShowCreateReward(true)}
          type='primary'
          shape='circle'
          icon={<PlusOutlined />}
        />
      </Tooltip>
      <ModalCreateReward
        id={
          rewards && rewards?.length > 0
            ? rewards[rewards?.length - 1].id + 1
            : 1
        }
        show={showCreateReward}
        onHide={() => setShowCreateReward(false)}
        refetchRewardConfig={refetch}
      />
    </>
  );
};

export default ReferralReward;
