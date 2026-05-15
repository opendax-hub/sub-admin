import React from 'react';
import { PushActiviyLog }from './activities';
import CreateAnnouncementNotification from './create-notification/announcement';
import { Tabs } from 'antd';

const PushNotificationScreen = () => {
  const onChange = (key: string) => {
    console.log(key);
  };

  const tabs = [
    {
      label: 'Announcement',
      key: 'announcement',
      children: <CreateAnnouncementNotification />,
    },
  ];

  return (
    <div>
      <div
        className='d-flex flex-row w-100 gap-10 p-2'
        style={{ border: '1px solid black' }}
      >
        <Tabs onChange={onChange} type='card' items={tabs} />
      </div>
    </div>
  );
};

export default React.memo(PushNotificationScreen);
