import React, { useState } from 'react';
import { Alert, Button, Table } from 'antd';
import { CreateInvestorModal } from '../components/CreateInvestorModal';
import { useGetInvestors } from '@/hooks/profit/investor/useGetInvestors';
import { formatDistance } from 'date-fns';

const ProfitInvestorList = () => {
  const investorsFetchHook = useGetInvestors();
  const [createInvestorModalOpen, setCreateInvestorModalOpen] = useState(false);

  const investors = (investorsFetchHook?.data || []).map((investor) => {
    return {
      ...investor,
      createdAt: formatDistance(new Date(investor.createdAt), new Date(), { addSuffix: true }),
      action: (
        <div key={investor.uid}>
          {/* <Button
            type='primary'
            danger
            onClick={() => {

            }}
          >
            Disable
          </Button> */}
        </div>
      ),
    };
  });

  return (
    <div>
      <div className='mb-3'>
        <Alert
          message='Investor List'
          description='The investor for getting profit from the platform.'
          type='info'
          showIcon
        />
      </div>
      <div className='mb-3'>
        <Button
          type='primary'
          onClick={() => {
            setCreateInvestorModalOpen(true)
          }}
        >
          Create An Investor
        </Button>
      </div>
      <React.Fragment>
        <Table
          pagination={{ pageSize: 1000 }}
          columns={columns}
          dataSource={investors ?? []}
        />
      </React.Fragment>
      {createInvestorModalOpen && (
        <CreateInvestorModal
          isOpen={createInvestorModalOpen}
          close={() => setCreateInvestorModalOpen(false)}
          refreshInvestorList={() => investorsFetchHook.refetch()}
        />
      )}
    </div>
  );
};

export default ProfitInvestorList;

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'UID',
    dataIndex: 'uid',
    key: 'uid',
  },
  {
    title: 'Member ID',
    dataIndex: 'memberId',
    key: 'memberId',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Rate',
    dataIndex: 'rate',
    key: 'rate',
  },
  {
    title: 'Created At',
    dataIndex: 'createdAt',
    key: 'createdAt',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];
