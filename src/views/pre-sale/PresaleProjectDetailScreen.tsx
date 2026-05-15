import React, { useEffect, useState } from 'react';
import { Card, Typography, Space, Divider, Spin, Alert, Tabs } from 'antd';
import { useFetchProjectById } from '@/hooks/pre-sale/useFetchProjectById';
import { useParams } from 'react-router-dom';
import toNumber from 'lodash/toNumber';
import PaymentMethod from './components/PaymentMethod';
import ProjectInfo from './components/ProjectInfo';
import { PreSaleProject } from '@/hooks/pre-sale/types/pre-sale';
import { AddPaymentMethod } from './components/AddPaymentMethod';
import { CoinBonus } from './components/CoinBonus';
import { BiMoneyWithdraw, BiWalletAlt } from 'react-icons/bi';
import { Button } from 'antd';
import AppLink from 'components/appLink';
import { BsArrowLeftCircle } from 'react-icons/bs';

const { Title } = Typography;

const initialData: PreSaleProject = {
  projectId: 0,
  projectName: '',
  tokenId: '',
  tokenIcon: '',
  description: '',
  totalSupply: '',
  pricePerToken: '',
  paymentMethods: [],
  startTime: '2021-10-01T00:00:00.000Z',
  endTime: '2021-10-31T00:00:00.000Z',
  socialMetaJson: {
    website_url: 'https://example.com',
    whitepaper_url: 'https://example.com/whitepaper',
  },
  status: 'active',
  minBuy: 0,
  maxBuy: 0,
  createdAt: '2021-10-01T00:00:00.000Z',
  updatedAt: '2021-10-01T00:00:00.000Z',
  projectStatistics: [],
  coinBonuses: [],
};

const ProjectDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: projectData,
    isFetching,
    isError,
    refetch,
  } = useFetchProjectById(toNumber(id));

  const [data, setData] = useState<PreSaleProject>(initialData);

  useEffect(() => {
    if (projectData) {
      setData(projectData);
    }
  }, [projectData]);

  return (
    <div key={data?.projectId}>
      <Button className='mb-3' type='primary'>
        <AppLink
          className='d-flex flex-row align-items-center'
          to='/pre-sale/list'
        >
          <BsArrowLeftCircle className='mr-2' />
          Go to Pre Sale List
        </AppLink>
      </Button>
      {isError && (
        <Alert
          className='mb-3'
          message='ERROR: Failed to fetch project details'
          type='error'
        />
      )}

      <Spin spinning={isFetching} key={data.projectId}>
        <Card>
          <Space direction='vertical' size='large' style={{ width: '100%' }}>
            <Title level={3}>Project Details</Title>
            <ProjectInfo data={data} refetch={refetch} />

            <Divider />

            <Tabs key={data?.projectId} defaultActiveKey='1'>
              <Tabs.TabPane
                tab={
                  <div className='d-flex align-items-center'>
                    <BiWalletAlt className='mr-2' />
                    Payment Methods ({data?.paymentMethods?.length})
                  </div>
                }
                key='1'
              >
                {data?.paymentMethods?.map((method) => (
                  <PaymentMethod
                    key={method.methodId}
                    method={method}
                    refetch={refetch}
                  />
                ))}
                <AddPaymentMethod refetch={refetch} projectId={Number(id)} hasPaymentMethod={(data?.paymentMethods?.length || 0) >0 } />
              </Tabs.TabPane>
              <Tabs.TabPane
                tab={
                  <div className='d-flex align-items-center'>
                    <BiMoneyWithdraw className='mr-2' />
                    (Coin Bonuses {data?.coinBonuses?.length})
                  </div>
                }
                key='2'
              >
                <CoinBonus
                  projectId={data?.projectId}
                  projectToken={data?.tokenId}
                  bonusList={data?.coinBonuses || []}
                  refetch={refetch}
                />
              </Tabs.TabPane>
            </Tabs>
          </Space>
        </Card>
      </Spin>
    </div>
  );
};

export default React.memo(ProjectDetailScreen);
