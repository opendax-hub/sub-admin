import { useMemo } from 'react';
import { Card, Col, Row, Typography, List } from 'antd';
import { NewReferralChart } from './components/NewReferralChart';
import { useGetReferralAnalytics } from '@/hooks/referrals/analytics/useGetReferralAnalytics';
import _toUpper from 'lodash/toUpper';
import { useGetReferralRewards } from '@/hooks/referrals/reward/useGetRewardList';
import AppLink from 'components/appLink';

const { Title } = Typography;

function ReferralDashboard() {
  const { data: analyticData } = useGetReferralAnalytics();
  const { data: rewards } = useGetReferralRewards();

  const topMenuItems = useMemo(
    () => [
      {
        today: 'Today’s Referrals',
        title: analyticData?.totalReferralsToday || 0,
      },
      {
        today: 'Commission Rate',
        title: analyticData?.config?.commissionRate || 'NO DATA',
      },
    ],
    [analyticData]
  );

  return (
    <>
      <div className='layout-content'>
        <Row className='rowgap-vbox mb-6' gutter={[24, 0]}>
          {topMenuItems.map((c, index) => (
            <Col key={index} xs={24} sm={24} md={12} lg={6} xl={6}>
              <Card bordered={false} className='criclebox '>
                <div className='number'>
                  <Row align='middle' gutter={[24, 0]}>
                    <Col xs={18}>
                      <span>{c.today}</span>
                      <Title level={3}>{c.title}</Title>
                    </Col>
                  </Row>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        <Row gutter={[24, 0]}>
          <Col xs={24} sm={24} md={12} lg={12} xl={16} className='mb-24'>
            <Card bordered={false} className='criclebox cardbody h-full'>
              <div className='project-ant'>
                <div>
                  <Title level={5}>Number Of Referrals (Last 30 days)</Title>
                  <NewReferralChart
                    labels={analyticData?.charts?.labels || []}
                    data={analyticData?.charts?.data || []}
                  />
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={24} md={12} lg={12} xl={8} className='mb-24'>
            <Card bordered={false} className='criclebox h-full'>
              <div className='timeline-box'>
                <Title level={5}>Reward for Ranking</Title>
                <List
                  dataSource={rewards || []}
                  renderItem={(item) => (
                    <List.Item>
                      <strong>TOP {item.id}</strong>: {item.rewardAmount}{' '}
                      {_toUpper(item.currencyId)}
                    </List.Item>
                  )}
                />
                <AppLink to='/referral/reward'>Go to reward config</AppLink>
                {/* <Timeline
                  pending='Recording...'
                  className='timelinelist'
                  reverse={reverse}
                >
                  {timelineList.map((t, index) => (
                    <Timeline.Item color={t.color} key={index}>
                      <Title level={5}>{t.title}</Title>
                      <Text>{t.time}</Text>
                    </Timeline.Item>
                  ))}
                </Timeline> */}
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default ReferralDashboard;
