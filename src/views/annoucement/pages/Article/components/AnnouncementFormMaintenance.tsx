import React, { useEffect } from 'react';
import { Form, Input, DatePicker, TimePicker } from 'antd';
import moment from 'moment';
import { MaintenanceContent } from '../types';

interface AnnouncementFormProps {
  contentState: MaintenanceContent;
  setChangeKey: (key: string, value: any) => void;
}

const AnnouncementFormMaintenance: React.FC<AnnouncementFormProps> = ({
  contentState,
  setChangeKey,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      eventName: contentState.eventName,
      maintenanceStartDate: contentState.maintenanceStartDate
        ? moment(contentState.maintenanceStartDate)
        : null,
      maintenanceStartTime: contentState.maintenanceStartTime
        ? moment(contentState.maintenanceStartTime)
        : null,
      maintenanceEndTime: contentState.maintenanceEndTime
        ? moment(contentState.maintenanceEndTime)
        : null,
      announcementDate: contentState.announcementDate
        ? moment(contentState.announcementDate)
        : null,
    });
  }, [contentState, form]);

  const handleDateChange = (key: string, date: moment.Moment | null) => {
    setChangeKey(key, date ? date.toISOString() : null);
  };

  const handleTimeChange = (key: string, time: moment.Moment | null) => {
    setChangeKey(key, time ? time.toISOString() : null);
  };

  return (
    <div>
      <Form
        form={form}
        layout='vertical'
        initialValues={{
          eventName: contentState.eventName,
          maintenanceStartDate: contentState.maintenanceStartDate
            ? moment(contentState.maintenanceStartDate)
            : null,
          maintenanceStartTime: contentState.maintenanceStartTime
            ? moment(contentState.maintenanceStartTime)
            : null,
          maintenanceEndTime: contentState.maintenanceEndTime
            ? moment(contentState.maintenanceEndTime)
            : null,
          announcementDate: contentState.announcementDate
            ? moment(contentState.announcementDate)
            : null,
        }}
      >
        <Form.Item
          label='Maintenance Event Name'
          name='eventName'
          rules={[
            {
              required: true,
              message: 'Please enter the maintenance event name!',
            },
          ]}
        >
          <Input
            placeholder='e.g., System Upgrade'
            onChange={(e) => setChangeKey('eventName', e.target.value)}
          />
        </Form.Item>

        <Form.Item
          label='Maintenance Start Date'
          name='maintenanceStartDate'
          rules={[
            {
              required: true,
              message: 'Please select the maintenance start date!',
            },
          ]}
        >
          <DatePicker
            value={
              contentState.maintenanceStartDate
                ? moment(contentState.maintenanceStartDate)
                : null
            }
            onChange={(date) => handleDateChange('maintenanceStartDate', date)}
          />
        </Form.Item>

        <Form.Item
          label='Maintenance Start Time'
          name='maintenanceStartTime'
          rules={[
            {
              required: true,
              message: 'Please select the maintenance start time!',
            },
          ]}
        >
          <TimePicker
            value={
              contentState.maintenanceStartTime
                ? moment(contentState.maintenanceStartTime)
                : null
            }
            format='HH:mm'
            onChange={(time) => handleTimeChange('maintenanceStartTime', time)}
          />
        </Form.Item>

        <Form.Item
          label='Maintenance End Time'
          name='maintenanceEndTime'
          rules={[
            {
              required: true,
              message: 'Please select the maintenance end time!',
            },
          ]}
        >
          <TimePicker
            value={
              contentState.maintenanceEndTime
                ? moment(contentState.maintenanceEndTime)
                : null
            }
            format='HH:mm'
            onChange={(time) => handleTimeChange('maintenanceEndTime', time)}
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

export default AnnouncementFormMaintenance;
