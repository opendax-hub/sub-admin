import React, { useCallback, useMemo } from 'react';
import { Button, notification, Space, Spin, Table, Tag } from 'antd';
import { useGetPushRequestHistory } from '@/hooks/push-notification/notification/useGetPushRequestHistory';
import { format, formatDistanceToNow } from 'date-fns';
// @ts-ignore
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useCancelPushRequest } from '@/hooks/push-notification/notification/useCancelPushRequest';

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'Title',
    dataIndex: 'title',
    key: 'title',
  },
  {
    title: 'Screen Type',
    dataIndex: 'screenType',
    key: 'screenType',
  },
  {
    title: 'Detail ID',
    dataIndex: 'detailId',
    key: 'detailId',
  },
  {
    title: 'Success Tokens',
    dataIndex: 'successTokens',
    key: 'successTokens',
  },
  {
    title: 'Failed Tokens',
    dataIndex: 'failedTokens',
    key: 'failedTokens',
  },
  {
    title: 'Created At',
    dataIndex: 'createdAt',
    key: 'createdAt',
    render: (createdAt: string) =>
      formatDistanceToNow(new Date(createdAt), { addSuffix: true }),
  },
  {
    title: 'Updated At',
    dataIndex: 'updatedAt',
    key: 'updatedAt',
    render: (updatedAt: string) =>
      formatDistanceToNow(new Date(updatedAt), { addSuffix: true }),
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => {
      return (
        <Tag color={status === 'finished' ? '#87d068' : '#108ee9'}>
          {status === 'finished' ? '✅ Sent' : status?.toUpperCase()}
        </Tag>
      );
    },
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];

export const PushActiviyLog = () => {
  const {
    data: pushRequests,
    isFetching,
    isLoading,
    isRefetching,
  } = useGetPushRequestHistory();
  const isFetchingHistory = useMemo(
    () => isFetching || isLoading || isRefetching,
    [isFetching, isLoading, isRefetching]
  );
  const cancelPushRequestMutation = useCancelPushRequest();

  const cancelPushRequest = useCallback((id: number) => {
    cancelPushRequestMutation.mutate(id, {
      onSuccess: () => {
        notification.success({
          message: 'Success',
          description: 'Push request has been cancelled',
        });
      },
      onError: () => {
        notification.error({
          message: 'Error',
          description: 'Failed to cancel push request',
        });
      },
    });
  }, []);

  const rows = useMemo(
    () =>
      pushRequests?.map((pushRequest) => {
        return {
          ...pushRequest,
          successTokens:
            pushRequest.status === 'pending' ? '-' : pushRequest.successTokens,
          failedTokens:
            pushRequest.status === 'pending' ? '-' : pushRequest.failedTokens,
          action:
            pushRequest.status === 'pending' ? (
              <>
                <Button
                  onClick={() => cancelPushRequest(pushRequest.id)}
                  danger
                  type='primary'
                  size='small'
                >
                  ❌ Cancel
                </Button>
              </>
            ) : null,
        };
      }),
    [pushRequests]
  );

  return (
    <div>
      <Space direction='horizontal'>
        <Space direction='vertical'>
          <h3>
            <Spin /> Push Requests
          </h3>
          <Table
            loading={isFetchingHistory}
            dataSource={rows || []}
            columns={columns}
          />
        </Space>
      </Space>
    </div>
  );
};
