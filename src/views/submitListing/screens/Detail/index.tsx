import React, { useCallback, useState } from 'react';
import { Alert, Button, Descriptions, Spin, Tag } from 'antd';
import { useParams } from 'react-router-dom';
import { useFetchListingById } from '@/hooks/submitListing/hooks/Listings/useFetchListingById';
import { format, parseISO } from 'date-fns';
import { statusTag } from '../../constants';
import { useUpdateListingStatus } from '@/hooks/submitListing/hooks/Listings/useUpdateStatus';
import RejectModal from './modals/RejectModal';
import { is } from 'date-fns/locale';
import { BiArrowBack } from 'react-icons/bi';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const ListingDetail: React.FC = () => {
  const { id = '0' } = useParams();
  const navigate = useAppNavigate();
  const { data: listing, refetch, isLoading } = useFetchListingById(`${id}`);
  const { mutateAsync } = useUpdateListingStatus();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const handleAccept = useCallback(async () => {
    await mutateAsync({ listingId: +id || 0, status: 'accept' });
    refetch();
  }, [listing, mutateAsync, id]);

  const handleComplete = useCallback(async () => {
    await mutateAsync({ listingId: +id || 0, status: 'completed' });
    refetch();
  }, [listing, mutateAsync, id]);

  if (isLoading) return <Spin />;
  const renderFooter = () => {
    if (listing?.status == 'pending' && listing?.paymentStatus == 'pending') {
      return (
        <div className='d-flex gap-2'>
          <Button danger onClick={() => setIsModalOpen(true)}>
            Reject
          </Button>
          <Button type='primary' onClick={handleAccept}>
            Accept
          </Button>
        </div>
      );
    } else if (
      listing?.status == 'process' &&
      listing?.paymentStatus == 'pending'
    ) {
      return (
        <div className='d-flex gap-2'>
          <Alert
            message='Warning'
            description='You have reviewed this list!'
            type='warning'
            showIcon
          />
        </div>
      );
    } else if (
      listing?.status == 'process' &&
      listing?.paymentStatus == 'completed'
    ) {
      return (
        <div className='d-flex gap-2'>
          <Button type='primary' onClick={handleComplete}>
            Accept review Payment
          </Button>
        </div>
      );
    } else if (listing?.status == 'cancel') {
      return (
        <div className='d-flex gap-2'>
          <Alert
            message=''
            description='This listing is canceled!'
            type='error'
            showIcon
          />
        </div>
      );
    } else {
      return (
        <div className='d-flex gap-2'>
          <Alert
            message=''
            description='This listing is completed!'
            type='success'
            showIcon
          />
        </div>
      );
    }
  };

  return (
    <>
      <div className='bg-white p-2 d-flex flex-wrap justify-statt items-center flex mx-0 my-2  rounded-md'>
        <BiArrowBack
          className='cursor-pointer'
          size={'40px'}
          onClick={() => navigate(-1)}
        />
        <span className='text-2xl font-bold'>Listing Detail</span>
      </div>
      <Descriptions layout='horizontal' column={1} bordered>
        <Descriptions.Item label='UID'>{listing?.uid}</Descriptions.Item>
        <Descriptions.Item label='Name'>{listing?.name}</Descriptions.Item>
        <Descriptions.Item label='Ticker'>{listing?.ticker}</Descriptions.Item>
        <Descriptions.Item label='Logo'>
          <div className='d-flex items-center gap-2'>
            <img
              className='w-10 h-10 object-contain'
              src={listing?.logoUrl}
              alt={listing?.name}
              style={{ width: '100px' }}
            />
            {listing?.logoUrl}
          </div>
        </Descriptions.Item>
        <Descriptions.Item label='Blockchain Type'>
          <div className='d-flex items-center gap-2'>
            <Tag color='blue'>{listing?.blockchainType?.name}</Tag>
            <div className='d-flex items-center gap-2 text-blue-600 font-bold'>
              {listing?.blockchainType?.fee} USDT
            </div>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label='Listed Pairs'>
          <div className='d-flex items-center gap-2'>
            {listing?.listed?.list.map((pair, index) => (
              <Tag key={index} color='blue'>
                {pair}
              </Tag>
            ))}
            <div className='d-flex items-center gap-2 text-blue-600 font-bold'>
              {listing?.listed.fee} USDT
            </div>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label='Website'>
          {listing?.website}
        </Descriptions.Item>
        <Descriptions.Item label='GitHub'>{listing?.github}</Descriptions.Item>
        <Descriptions.Item label='Block Explorer'>
          {listing?.blockExplorer}
        </Descriptions.Item>
        <Descriptions.Item label='Logo URL'>
          {listing?.logoUrl}
        </Descriptions.Item>
        <Descriptions.Item label='Contact'>
          <Tag color='gold'>{listing?.contact?.type}</Tag>
          {listing?.contact?.value}
        </Descriptions.Item>
        <Descriptions.Item label='List Date'>
          {listing?.listDate
            ? format(parseISO(listing?.listDate), 'yyyy-MM-dd')
            : ''}
        </Descriptions.Item>
        <Descriptions.Item label='Created At'>
          {listing?.createdAt
            ? format(parseISO(listing.createdAt), 'yyyy-MM-dd')
            : ''}
        </Descriptions.Item>
        <Descriptions.Item label='Status'>
          <Tag color={statusTag[listing?.status || 'default'].color}>
            {statusTag[listing?.status || 'default'].text}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label='Payment Status'>
          <Tag color={statusTag[listing?.paymentStatus || 'default'].color}>
            {statusTag[listing?.paymentStatus || 'default'].text}
          </Tag>
        </Descriptions.Item>
      </Descriptions>
      <div className='bg-white p-2 d-flex flex-wrap justify-end items-center flex mx-0 my-2  rounded-md'>
        <div className=''>{renderFooter()}</div>
      </div>
      <RejectModal
        id={+id || 0}
        open={isModalOpen}
        reFetch={refetch}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ListingDetail;
