import React from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import EmailPost from '../containers/EmailPost';
import EmailTemplates from '../containers/EmailTemplates';
import EmailCustom from '../containers/EmailCustoms';

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Queue Emails',
    children: <EmailTemplates/>,
  },
  {
    key: '2',
    label: 'New Send Email',
    children: <EmailPost />,
  },
    {
    key: '3',
    label: 'Custom Email',
    children: <EmailCustom />,
  },
];

const TemplatePage: React.FC = () => {
  return (
    <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  );
};

export default TemplatePage;
