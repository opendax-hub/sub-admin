import { memo, useCallback, useMemo, useState } from 'react';
import { Input, Space, Spin, Table } from 'antd';
import { useGetDeviceTokens } from '@/hooks/push-notification/device-token/useGetDeviceTokens';
import { FcAndroidOs } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';
import _debounce from 'lodash/debounce';

const UserDeviceTokens = () => {
  const [emailOrUID, setEmailOrUID] = useState('');
  const { data: tokens, isFetched, refetch } = useGetDeviceTokens(emailOrUID);

  const columns = useMemo(
    () => [
      {
        title: 'Session',
        dataIndex: 'createdAt',
        key: 'createdAt',
      },
      {
        title: 'Device',
        dataIndex: 'deviceType',
        key: 'deviceType',
        render: (deviceType: string) => {
          return deviceType === 'android' ? <FcAndroidOs /> : <FaApple />;
        },
      },
      {
        title: 'Token ID',
        dataIndex: 'deviceToken',
        key: 'deviceToken',
      },
      {
        title: 'UID',
        dataIndex: 'uid',
        key: 'uid',
      },
      {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
      },
    ],
    []
  );

  const onInputChange = useCallback(
    _debounce((e) => {
      setEmailOrUID(e);
    }, 500),
    []
  );

  return (
    <>
      <Space direction='vertical' style={{ width: '100%' }}>
        <Space.Compact size='large'>
          <Input
            addonBefore='Email/UID'
            placeholder='Search'
            onChange={(e) => onInputChange(e.target.value)}
          />
        </Space.Compact>
        <hr />
        <Space direction='vertical'>
          {/* Device tokens table */}
          <div>
            <Spin />
            <span className='ml-3'>Updating...</span>
          </div>
          <Table
            size='large'
            loading={!isFetched}
            dataSource={tokens}
            columns={columns}
          />
        </Space>
      </Space>
    </>
  );
};

export default memo(UserDeviceTokens);
