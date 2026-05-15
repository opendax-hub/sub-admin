import { useState } from 'react';
import { PAGESIZE } from '../../constants';
import { formatNumber } from '@/helpers/formatNumber';
import { formatDate } from '@/helpers/formatDate';
import { Input, Radio, Table } from 'antd';
import { useFetchPayHistories } from '@/hooks/lending/pay/useFetchPayHistories';
enum PayType {CANCEL="CANCEL", PROFIT='PROFIT', RELEASE='RELEASE'}
export const getPayStatus =  (status: string)=>{
  switch (status.toUpperCase()){
    case PayType.PROFIT :{
      return  <span style={{ color: '#cb7f14' }}>Profit</span>
    }
    case PayType.RELEASE:{
      return  <span style={{ color: '#32CD32' }}>Release</span>
    }
    case PayType.CANCEL :{
      return  <span style={{ color: '#cf3812' }}>Cancel</span>
    }
  }}
const PayHistories = () => {
  const [{tid, payType, page}, setPayFilter] = useState({tid: '', payType: '', page: 1 });
  const { data, isLoading } = useFetchPayHistories(tid,payType,  page);
  const response = data?.data;
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'ID',
      dataIndex: 'id',
      rowScope: 'id',
    },
    {
      title: 'TID',
      dataIndex: 'tid',
      rowScope: 'tid',
    },
    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
    },
    {
        title: 'Lending ID',
        dataIndex: 'lendingId',
        key:'lendingId',
      },
    {
      title: 'Currency ID',
      dataIndex: 'currencyId',
      key: 'currencyId',
    },

    {
      title: 'Created at',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: 'Previous Balance',
      dataIndex: 'preBalance',
      key: 'preBalance',
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
        title: 'Period',
        dataIndex: 'period',
        key: 'period',
      },
    {
      title: 'Rate',
      dataIndex: 'annualRate',
      key: 'annualRate',
    },
    {
      title: 'Pay Type',
      dataIndex: 'payType',
      key: 'payType',
    },

  ];
  const list = response?.payHistories.map((item, index) => {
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
      currencyId: item.currencyId.toUpperCase(),
      amount: formatNumber(Number(item.amount).toFixed(8)),
      period: item.period,
      createdAt: formatDate(item.createdAt),
      annualRate: item.annualRate,
      preBalance: Number(item.preBalance).toFixed(8),
      payType: getPayStatus(item.payType),
      tid:  item.tid
    };
  });

  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: response?.total,
    onChange: (page: number) => {
      setPayFilter((preState) => ({ ...preState, page }));
    },
  };

  const renderListPayHistories = () => {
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
  const onSearch = (tid: string) => {
    setPayFilter((preState) => ({ ...preState, page:1, tid: tid.trim() }));
  };
  const onFilterStatus = (payType: string)=>{
    setPayFilter((preState)=>({...preState, page:1, payType }))
  }
  return (
    <div>
      <div className='flex justify-between items-center  gap-2 mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => onSearch(e.target.value)}
          placeholder='Enter tid to search...'
          enterButton
          allowClear
        />
           <Radio.Group  onChange={(e) => onFilterStatus(e.target.value)} >
            <Radio.Button value=''>Histories</Radio.Button>
            <Radio.Button style={{ color: '#cb7f14' }} value={PayType.PROFIT}>
              Profit
            </Radio.Button>
            <Radio.Button style={{ color: '#32CD32' }} value={PayType.RELEASE}>
              Release
            </Radio.Button>
            <Radio.Button style={{ color: '#cf3812' }} value={PayType.CANCEL}>
              Cancel
            </Radio.Button>
          </Radio.Group>
      </div>
      {renderListPayHistories()}
    </div>
  );
};

export default PayHistories;
