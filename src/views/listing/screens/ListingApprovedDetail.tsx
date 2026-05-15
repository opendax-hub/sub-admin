import { Badge, Checkbox, Descriptions, Divider } from 'antd';
import { FaDiscord, FaGithub, FaTelegram, FaUser } from 'react-icons/fa';
import { BsMailbox } from 'react-icons/bs';
import styled from 'styled-components';
import { useFetchListingPacks } from '@/hooks/listing/pack';
import { useFetchApprovedListing } from '@/hooks/listing/approve/useFetchApprovedListing';

const ListingApprovedDetail = () => {
  const submitionId: string = window.location.href.split('/').pop() || '';
  const { data } = useFetchApprovedListing();
  const approvedSubmition = data?.find((d) => d.id === Number(submitionId));
  const { data: packs } = useFetchListingPacks();
  const selectedPack = packs?.find(
    (pack) =>
      pack?.id?.toLowerCase() === approvedSubmition?.packId?.toLowerCase()
  );

  return (
    <ListingPendingDetailStyles>
      <div>
        <Divider orientation='right'>
          <div className='alert alert-success' role='alert'>
            Approved
          </div>
        </Divider>
        <Descriptions
          title={
            <a
              href={`https://docs.google.com/spreadsheets/d/1sOHrGsgWu69VSGq_csvpfoC_coKVlsKeldkCZONlpR0/edit#gid=0&range=${
                Number(approvedSubmition?.packId) + 1
              }:${Number(approvedSubmition?.packId) + 1}`}
              target={'_blank'} rel="noreferrer"
            >
              Pack {approvedSubmition?.packId}:{' '}
              {selectedPack?.coin_types?.join(' | ')}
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
            {approvedSubmition?.name}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <BsMailbox size={20} color={'black'} />
                <span>Email</span>
              </div>
            }
          >
            {approvedSubmition?.email}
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
            {approvedSubmition?.telegramId}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaTelegram color='green' size={20} />
                <span>Telegram Group</span>
              </div>
            }
          >
            {approvedSubmition?.telegramGroup}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaGithub size={20} color='black' />
                <span>Github URL</span>
              </div>
            }
          >
            {approvedSubmition?.githubUrl}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <div className='flex flex-row items-center gap-3'>
                <FaDiscord size={20} color='blue' />
                <span>Discord</span>
              </div>
            }
          >
            {approvedSubmition?.discordChannel}
          </Descriptions.Item>
          <Descriptions.Item label='Bitcointalk Post'>
            {approvedSubmition?.bitcointalkPost}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Asset`} bordered>
          <Descriptions.Item label='Asset Name'>
            {approvedSubmition?.assetName}
          </Descriptions.Item>
          <Descriptions.Item label='Asset Ticker'>
            {approvedSubmition?.assetTicker}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Token`} bordered>
          <Descriptions.Item label='Token Type'>
            <Badge status='processing' text={approvedSubmition?.tokenType} />
          </Descriptions.Item>
          <Descriptions.Item label='Token ID'>
            {approvedSubmition?.tokenId}
          </Descriptions.Item>
        </Descriptions>
      </div>
      <Divider orientation='left' />
      <div>
        <Descriptions title={`Selected Markets`} bordered>
          {approvedSubmition?.selectedMarket.map((selectedMarket) => (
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
            <a
              target='_blank'
              href={approvedSubmition?.website}
              rel='noreferrer'
            >
              {approvedSubmition?.website}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Explorer Address'>
            <a
              target='_blank'
              href={approvedSubmition?.explorerAddress}
              rel='noreferrer'
            >
              {approvedSubmition?.explorerAddress}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Logo'>
            <a
              target='_blank'
              href={approvedSubmition?.logoUrl}
              rel='noreferrer'
            >
              {approvedSubmition?.logoUrl}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Coin Gekko URL'>
            <a
              target='_blank'
              href={approvedSubmition?.coinGekkoUrl}
              rel='noreferrer'
            >
              {approvedSubmition?.coinGekkoUrl}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='Coin Market Cap URL'>
            <a
              target='_blank'
              href={approvedSubmition?.coinMarketcapUrl}
              rel='noreferrer'
            >
              {approvedSubmition?.coinMarketcapUrl}
            </a>
          </Descriptions.Item>
          <Descriptions.Item label='API Endpoint'>
            <a
              target='_blank'
              href={approvedSubmition?.apiEndpoint}
              rel='noreferrer'
            >
              {approvedSubmition?.apiEndpoint}
            </a>
          </Descriptions.Item>
        </Descriptions>
      </div>
    </ListingPendingDetailStyles>
  );
};
export default ListingApprovedDetail;

const ListingPendingDetailStyles = styled.div`
  .ant-descriptions-item-content {
    background-color: white;
  }
`;
