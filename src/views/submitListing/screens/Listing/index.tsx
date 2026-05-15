import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useFetchListing } from '@/hooks/submitListing/hooks/Listings/useFetchListing';
import { Button, Select, Table, Tag } from 'antd';
import { format } from 'date-fns'; // Import the format function from date-fns
import { stat } from 'fs';
import { BiAddToQueue, BiCheckbox, BiRefresh } from 'react-icons/bi';
import { FaCheck } from 'react-icons/fa';
import { AiOutlineClose } from 'react-icons/ai';
import { list } from 'postcss';
import { statusTag } from '../../constants';
import {
  listingStatus,
  paymentStatus,
} from '@/hooks/submitListing/models/Listing';
import AppLink from 'components/appLink';
const { Option } = Select;
const Listing = () => {
  const { data, isLoading, refetch } = useFetchListing();
  const [filter, setFilter] = useState<{
    listing: listingStatus;
    payment: paymentStatus;
  }>({
    listing: 'default',
    payment: 'default',
  });

  const dashboard = useMemo(() => {
    const pendingReview = data?.filter(
      (item) => item.status === 'pending'
    ).length;
    const reviewedAwaitingPayment = data?.filter(
      (item) => item.status === 'process' && item.paymentStatus === 'pending'
    ).length;
    const paymentReceivedAwaitingFinalReview = data?.filter(
      (item) => item.status === 'process' && item.paymentStatus === 'completed'
    ).length;
    const processCompleted = data?.filter(
      (item) =>
        item.status === 'completed' && item.paymentStatus === 'completed'
    ).length;

    return {
      pendingReview,
      reviewedAwaitingPayment,
      paymentReceivedAwaitingFinalReview,
      processCompleted,
    };
  }, [data]);

  const firterData = useMemo(() => {
    if (filter.listing !== 'default')
      return data?.filter((item) => item.status === filter.listing);
    return data;
  }, [data, filter]);

  const dataSource = useMemo(() => {
    return firterData?.map((item, index) => {
      return {
        key: index,
        name: (
          <div>
            <span className='font-bold'>{item.name}</span>
          </div>
        ),
        ticker: (
          <div className='d-flex items-center gap-2'>
            <span className='font-bold'>{item.ticker}</span>
          </div>
        ),
        currencyModel: (
          <div>
            <span className='font-bold'>{item.blockchainType.name}</span>
          </div>
        ),
        listedPairs: (
          <>
            {item.listed.list.map((pair, index) => (
              <Tag key={index} color='blue'>
                {pair}
              </Tag>
            ))}
          </>
        ),
        estimated: (
          <div>
            <span className='font-bold'>
              {Number(item.blockchainType.fee)} + {Number(item.listed.fee)} ={' '}
              {Number(item.listed.fee + item.blockchainType.fee)}
            </span>
          </div>
        ),
        status: (
          <div>
            <Tag color={statusTag[item.status].color}>
              {statusTag[item.status].text}
            </Tag>
          </div>
        ),
        paymentStatus: (
          <div>
            <Tag color={statusTag[item?.paymentStatus || 'default'].color}>
              {statusTag[item?.paymentStatus || 'default'].text}
            </Tag>
          </div>
        ),
        isRead: (
          <>
            {item.status != 'pending' ? (
              <FaCheck color='green' size={'14px'} />
            ) : (
              <AiOutlineClose size={'20px'} color='red' />
            )}
          </>
        ),
        createdAt: format(new Date(item.createdAt), 'yyyy-MM-dd'),
        action: (
          <div>
            <AppLink to={`/listing/detail/${item.id}`}>
              <Button type='primary'>Detail</Button>
            </AppLink>
          </div>
        ),
      };
    });
  }, [firterData]);

  return (
    <div>
      <div className='header bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='header__search '>
          <div className='d-flex justify-content-end w-50'></div>
        </div>

        <div className='flex gap-2 items-center'>
          <div className=''>
            <div className='font-bold p-2'>Filter active</div>
            <Select
              value={filter.listing}
              onChange={(value) => setFilter({ ...filter, listing: value })}
              style={{ width: 120 }}
            >
              {statusOpinion.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div>
          <div className=''>
            <div className='font-bold p-2'>Refesh</div>
            <Button
              loading={isLoading}
              onClick={() => refetch()}
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiRefresh fontSize='1.25rem' /> Refresh
            </Button>
          </div>
        </div>
      </div>
      <div className=' bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='w-25 d-flex align-items-center justify-content-center font-weight-bold'>
          <div className='text-xl p-2'>Pending</div>
          <div
            style={{ width: '25px', height: '25px' }}
            className='bg-warning text-white rounded-full d-flex items-center justify-center'
          >
            {dashboard.pendingReview}
          </div>
        </div>

        <div className='w-25 d-flex align-items-center justify-content-center font-weight-bold'>
          <div className='text-xl p-2'>Accept</div>
          <div
            style={{ width: '25px', height: '25px' }}
            className='bg-blue-600 text-white rounded-full d-flex items-center justify-center'
          >
            {dashboard.reviewedAwaitingPayment}
          </div>
        </div>

        <div className='w-25 d-flex align-items-center justify-content-center font-weight-bold'>
          <div className='text-xl p-2'>Payment</div>
          <div
            style={{ width: '25px', height: '25px' }}
            className='bg-green-400 text-white rounded-full d-flex items-center justify-center'
          >
            {dashboard.paymentReceivedAwaitingFinalReview}
          </div>
        </div>

        <div className='w-25 d-flex align-items-center justify-content-center font-weight-bold'>
          <div className='text-xl p-2'>completed</div>
          <div
            style={{ width: '25px', height: '25px' }}
            className='bg-warning text-white rounded-full d-flex items-center justify-center'
          >
            {dashboard.processCompleted}
          </div>
        </div>
      </div>
      <Table columns={columns} dataSource={dataSource} loading={isLoading} />
    </div>
  );
};

export default Listing;

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Ticker',
    dataIndex: 'ticker',
    key: 'ticker',
  },
  {
    title: 'createdAt',
    dataIndex: 'createdAt',
    key: 'createdAt',
  },
  {
    title: 'currencyModel (C)',
    dataIndex: 'currencyModel',
    key: 'currencyModel',
  },
  {
    title: 'listed pairs (P)',
    dataIndex: 'listedPairs',
    key: 'listedPairs',
  },
  {
    title: 'estimated (C) + (P)',
    dataIndex: 'estimated',
    key: 'estimated',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
  },
  {
    title: 'Payment Status',
    dataIndex: 'paymentStatus',
    key: 'paymentStatus',
  },
  {
    title: 'isRead',
    dataIndex: 'isRead',
    key: 'isRead',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];

const statusOpinion: { value: string; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'process', label: 'Process' },
  { value: 'cancel', label: 'Cancel' },
];
