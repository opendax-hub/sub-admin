import {
  Badge,
  Button,
  Checkbox,
  Descriptions,
  Divider,
  notification,
  Result,
} from 'antd';
import { FaDiscord, FaGithub, FaTelegram, FaUser } from 'react-icons/fa';
import { BsMailbox } from 'react-icons/bs';
import styled from 'styled-components';
import { useFetchPendingListing } from '@/hooks/listing/pending';
import { useFetchListingPacks } from '@/hooks/listing/pack';
import { useApproveListingSubmition } from '@/hooks/listing/approve/useApproveListingSubmition';
import { useEffect } from 'react';
import { useRejectListingSubmition } from '@/hooks/listing/reject/useRejectListingSubmition';

const ListingPendingDetail = () => {
  const submitionId: string = window.location.href.split('/').pop() || '';
  const { data, refetch } = useFetchPendingListing();
  const pending = data?.find((d) => d.id === Number(submitionId));
  const { data: packs } = useFetchListingPacks();
  const selectedPack = packs?.find(
    (pack) => pack?.id?.toLowerCase() === pending?.packId?.toLowerCase()
  );
  const approveMutation = useApproveListingSubmition();
  const rejectMutation = useRejectListingSubmition();

  // side effects
  useEffect(() => {
    refetch();
    if (approveMutation.isLoading) {
      notification.open({
        message: `Approving`,
      });
    }
    if (approveMutation.isSuccess) {
      notification.success({
        message: `Approved Success`,
      });
    }
    if (approveMutation.error) {
      notification.warning({
        message: `Approved Fail`,
      });
    }
  }, [
    approveMutation.isLoading,
    approveMutation.isSuccess,
    approveMutation.error,
  ]);

  useEffect(() => {
    refetch();
    if (rejectMutation.isLoading) {
      notification.open({
        message: `Rejecting`,
      });
    }
    notification.destroy();
    if (rejectMutation.isSuccess) {
      refetch();
      notification.success({
        message: `Reject Success`,
      });
    }
    if (rejectMutation.error) {
      notification.warning({
        message: `Reject Fail`,
      });
    }
  }, [
    rejectMutation.isLoading,
    rejectMutation.isSuccess,
    rejectMutation.error,
    refetch,
  ]);

  const handleApprove = () => {
    if (pending?.id) {
      return approveMutation.mutate({
        submitionId: pending?.id?.toString(),
      });
    }
  };

  const handleReject = () => {
    if (pending?.id) {
      return rejectMutation.mutate({
        submitionId: pending?.id?.toString(),
      });
    }
  };

  if (!pending) {
    return (
      <Result
        status='success'
        title='Successfully Approve'
        subTitle={`Submition number: ${submitionId}. Please go back to pending list.`}
        extra={[
          <Button type='primary' key='console'>
            Go Listing Pending
          </Button>,
        ]}
      />
    );
  }

  return (
    <ListingPendingDetailStyles>
      <Divider orientation='right'>
        <Button type='primary' onClick={handleApprove}>
          Approve
        </Button>
        <Button className='ml-3' type='primary' danger onClick={handleReject}>
          Reject
        </Button>
      </Divider>
      <div>
        <Descriptions
          title={
            <a
              href={`https://docs.google.com/spreadsheets/d/1sOHrGsgWu69VSGq_csvpfoC_coKVlsKeldkCZONlpR0/edit#gid=0&range=${
                Number(pending?.packId) + 1
              }:${Number(pending?.packId) + 1}`}
              target={'_blank'} rel="noreferrer"
            >
              Pack {pending?.packId}: {selectedPack?.coin_types?.join(' | ')}
            </a>
          }
          bordered
        >
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaUser color='red' size={20} />
                <span>Full Name</span>
              </div>
            }
          >
            {pending?.name}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <BsMailbox size={20} color={'black'} />
                <span>Email</span>
              </div>
            }
          >
            {pending?.email}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Socials`} bordered>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaTelegram color='purple' size={20} />
                <span>Telegram ID</span>
              </div>
            }
          >
            {pending?.telegramId}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaTelegram color='green' size={20} />
                <span>Telegram Group</span>
              </div>
            }
          >
            {pending?.telegramGroup}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaGithub size={20} color='black' />
                <span>Github URL</span>
              </div>
            }
          >
            {pending?.githubUrl}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaDiscord size={20} color='blue' />
                <span>Discord</span>
              </div>
            }
          >
            {pending?.discordChannel}
          </Descriptions.Item>
          <Descriptions.Item label='Bitcointalk Post'>
            {pending?.bitcointalkPost}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Asset`} bordered>
          <Descriptions.Item label='Asset Name'>
            {pending?.assetName}
          </Descriptions.Item>
          <Descriptions.Item label='Asset Ticker'>
            {pending?.assetTicker}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Token`} bordered>
          <Descriptions.Item label='Token Type'>
            <Badge status='processing' text={pending?.tokenType} />
          </Descriptions.Item>
          <Descriptions.Item label='Token ID'>
            {pending?.tokenId}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Selected Markets`} bordered>
          {pending?.selectedMarket.map((selectedMarket) => (
            <Descriptions.Item>
              <Checkbox checked={true}>{selectedMarket}</Checkbox>
            </Descriptions.Item>
          ))}
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`URLs`} bordered>
          <Descriptions.Item label='Website'>
            <a target='_blank' href={pending?.website} rel='noreferrer'>
              {pending?.website}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Explorer Address'>
            <a target='_blank' href={pending?.explorerAddress} rel='noreferrer'>
              {pending?.explorerAddress}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Logo'>
            <a target='_blank' href={pending?.logoUrl} rel='noreferrer'>
              {pending?.logoUrl}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Coin Gekko URL'>
            <a target='_blank' href={pending?.coinGekkoUrl} rel='noreferrer'>
              {pending?.coinGekkoUrl}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Coin Market Cap URL'>
            <a
              target='_blank'
              href={pending?.coinMarketcapUrl}
              rel='noreferrer'
            >
              {pending?.coinMarketcapUrl}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='API Endpoint'>
            <a target='_blank' href={pending?.apiEndpoint} rel='noreferrer'>
              {pending?.apiEndpoint}
            </a>
          </Descriptions.Item>
        </Descriptions>
      </div>
    </ListingPendingDetailStyles>
  );
};
export default ListingPendingDetail;

const ListingPendingDetailStyles = styled.div`
  .ant-descriptions-item-content {
    background-color: white;
  }
`;
