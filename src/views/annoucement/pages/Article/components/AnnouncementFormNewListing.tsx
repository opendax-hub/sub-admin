import React, { useEffect } from 'react';
import { Form, Input, DatePicker } from 'antd';
import { AnnouncementNewListingContent } from '@/hooks/announcement/types/article/content';
import moment from 'moment';

interface AnnouncementFormProps {
  contentState: AnnouncementNewListingContent;
  setChangeKey: (key: string, value: any) => void;
}

const AnnouncementFormNewListing: React.FC<AnnouncementFormProps> = ({
  contentState,
  setChangeKey,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      announcementDate: contentState.announcementDate
        ? moment(contentState.announcementDate)
        : null,
      depositsOpenDate: contentState.depositsOpenDate
        ? moment(contentState.depositsOpenDate)
        : null,
      moreInfoUrl: contentState.moreInfoUrl,
      tokenNameSymbol: contentState.tokenNameSymbol,
      tradingPairs: contentState.tradingPairs,
      tradingStartDate: contentState.tradingStartDate
        ? moment(contentState.tradingStartDate)
        : null,
      withdrawalsOpenDate: contentState.withdrawalsOpenDate
        ? moment(contentState.withdrawalsOpenDate)
        : null,
    });
  }, [contentState, form]);

  const handleDateChange = (key: string, date: any) => {
    setChangeKey(key, date ? date.toISOString() : null);
  };

  return (
    <div>
      <Form
        form={form}
        layout='vertical'
        initialValues={{
          tokenNameSymbol: contentState.tokenNameSymbol,
          tradingPairs: contentState.tradingPairs,
          moreInfoUrl: contentState.moreInfoUrl,
          announcementDate: contentState.announcementDate
            ? moment(contentState.announcementDate)
            : null,
          depositsOpenDate: contentState.depositsOpenDate
            ? moment(contentState.depositsOpenDate)
            : null,
          tradingStartDate: contentState.tradingStartDate
            ? moment(contentState.tradingStartDate)
            : null,
          withdrawalsOpenDate: contentState.withdrawalsOpenDate
            ? moment(contentState.withdrawalsOpenDate)
            : null,
        }}
      >
        <Form.Item
          label='Token Name and Symbol'
          name='tokenNameSymbol'
          rules={[{ required: true, message: 'Please enter the token name!' }]}
        >
          <Input
            placeholder='e.g., Brics (BRICS)'
            onChange={(e) => setChangeKey('tokenNameSymbol', e.target.value)}
          />
        </Form.Item>
        <div className='d-flex items-center justify-between'>
          <Form.Item
            label='Trading Start Date'
            name='tradingStartDate'
            className='w-max'
            rules={[
              {
                required: true,
                message: 'Please select the trading start date!',
              },
            ]}
            style={{ flex: 1, marginRight: '8px' }}
          >
            <DatePicker
              value={
                contentState.tradingStartDate
                  ? moment(contentState.tradingStartDate)
                  : null
              }
              onChange={(date) => handleDateChange('tradingStartDate', date)}
            />
          </Form.Item>

          <Form.Item
            label='Deposits Open'
            name='depositsOpenDate'
            className='w-max'
            rules={[
              {
                required: true,
                message: 'Please select the deposits open date!',
              },
            ]}
            style={{ flex: 1, marginRight: '8px' }}
          >
            <DatePicker
              value={
                contentState.depositsOpenDate
                  ? moment(contentState.depositsOpenDate)
                  : null
              }
              onChange={(date) => handleDateChange('depositsOpenDate', date)}
            />
          </Form.Item>

          <Form.Item
            label='Withdrawals Open'
            name='withdrawalsOpenDate'
            className='w-max'
            rules={[
              {
                required: true,
                message: 'Please select the withdrawals open date!',
              },
            ]}
            style={{ flex: 1 }}
          >
            <DatePicker
              value={
                contentState.withdrawalsOpenDate
                  ? moment(contentState.withdrawalsOpenDate)
                  : null
              }
              onChange={(date) => handleDateChange('withdrawalsOpenDate', date)}
            />
          </Form.Item>
        </div>

        <Form.Item
          label='Trading Pairs'
          name='tradingPairs'
          rules={[
            { required: true, message: 'Please enter the trading pairs!' },
          ]}
        >
          <Input
            placeholder='e.g., BRICS/USDT'
            onChange={(e) => setChangeKey('tradingPairs', e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label='More Information URL'
          name='moreInfoUrl'
          rules={[
            { required: true, message: 'Please enter the URL!' },
            { type: 'url', message: 'Please enter a valid URL!' },
          ]}
        >
          <Input
            placeholder='e.g., https://mecacex.com/coin-list/detail/brics'
            onChange={(e) => setChangeKey('moreInfoUrl', e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label='Announcement Date'
          name='announcementDate'
          rules={[
            { required: true, message: 'Please select the announcement date!' },
          ]}
        >
          <DatePicker
            value={
              contentState.announcementDate
                ? moment(contentState.announcementDate)
                : null
            }
            onChange={(date) => handleDateChange('announcementDate', date)}
          />
        </Form.Item>
      </Form>
    </div>
  );
};

export default AnnouncementFormNewListing;
