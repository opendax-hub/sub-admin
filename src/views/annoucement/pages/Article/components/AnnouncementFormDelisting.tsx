import React, { useEffect } from 'react';
import { Form, Input, DatePicker } from 'antd';
import moment from 'moment';
import { DelistingContent } from '../types';

interface AnnouncementFormProps {
  contentState: DelistingContent;
  setChangeKey: (key: string, value: any) => void;
}

const AnnouncementFormDelisting: React.FC<AnnouncementFormProps> = ({
  contentState,
  setChangeKey,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      tokenNameSymbol: contentState.tokenNameSymbol,
      announcementDate: contentState.announcementDate
        ? moment(contentState.announcementDate)
        : null,
      delistedPairs: contentState.delistedPairs,
      delistingDate: contentState.delistingDate
        ? moment(contentState.delistingDate)
        : null,
      moreInfoUrl: contentState.moreInfoUrl,
    });
  }, [contentState, form]);

  const handleDateChange = (key: string, date: any) => {
    setChangeKey(key, date ? date.format('YYYY-MM-DD HH:mm') : null);
  };

  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          tokenNameSymbol: contentState.tokenNameSymbol,
          delistedPairs: contentState.delistedPairs,
          moreInfoUrl: contentState.moreInfoUrl,
          announcementDate: contentState.announcementDate
            ? moment(contentState.announcementDate)
            : null,
          delistingDate: contentState.delistingDate
            ? moment(contentState.delistingDate)
            : null,
        }}
      >
        <Form.Item
          label="Token Name Symbol"
          name="tokenNameSymbol"
          rules={[
            { required: true, message: 'Please enter the token name symbol!' },
          ]}
        >
          <Input
            placeholder="e.g., LUNC"
            onChange={(e) => setChangeKey('tokenNameSymbol', e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label="Delisted Trading Pairs"
          name="delistedPairs"
          rules={[
            { required: true, message: 'Please enter the delisted trading pairs!' },
          ]}
        >
          <Input
            placeholder="e.g., BNB/UAH, ETH/UAH"
            onChange={(e) => setChangeKey('delistedPairs', e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label="Delisting Date"
          name="delistingDate"
          rules={[
            { required: true, message: 'Please select the delisting date!' },
          ]}
        >
          <DatePicker
            value={
              contentState.delistingDate
                ? moment(contentState.delistingDate)
                : null
            }
            onChange={(date) => handleDateChange('delistingDate', date)}
            showTime={{ format: 'HH:mm' }}
            format="YYYY-MM-DD HH:mm"
          />
        </Form.Item>

        <Form.Item
          label="More Information URL"
          name="moreInfoUrl"
          rules={[
            { required: true, message: 'Please enter the URL!' },
            { type: 'url', message: 'Please enter a valid URL!' },
          ]}
        >
          <Input
            placeholder="e.g., https://mecacex.com/delisting-info"
            onChange={(e) => setChangeKey('moreInfoUrl', e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label="Announcement Date"
          name="announcementDate"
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
            showTime={{ format: 'HH:mm' }}
            format="YYYY-MM-DD HH:mm"
            placeholder="Select date and time"
          />
        </Form.Item>
      </Form>
    </div>
  );
};

export default AnnouncementFormDelisting;
