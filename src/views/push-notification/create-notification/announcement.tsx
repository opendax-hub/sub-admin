/* eslint-disable react-hooks/exhaustive-deps */
import { memo, useCallback, useMemo, useState } from 'react';
import { Button, Table, Tag } from 'antd';
import { useCreatePushRequest } from '@/hooks/push-notification/notification/useCreatePushRequest';
import { useFetchArticleList } from '@/hooks/announcement/article/useFetchArticleList';
import { formatDistanceToNow } from 'date-fns';
import _toString from 'lodash/toString';

const DEFAULT_PAGE_SIZE = 5;

const CreateAnnouncementNotification = () => {
  const [page, setpage] = useState(1);
  const { data: announcementData, refetch, isFetching } = useFetchArticleList();
  const annoucements = useMemo(
    () => announcementData?.announcement_list || [],
    [announcementData]
  );
  const columns = useMemo(
    () => [
      {
        title: 'Created At',
        dataIndex: 'created_at',
        key: 'created_at',
        render: (created_at: string) => {
          return formatDistanceToNow(new Date(created_at), { addSuffix: true });
        },
      },
      {
        title: 'Photo',
        dataIndex: 'photo_url',
        key: 'photo_url',
        render: (photo_url: string) => (
          <img src={photo_url} alt='' width={200} height={100} />
        ),
      },
      {
        title: 'Headline',
        dataIndex: 'headline',
        key: 'headline',
      },
      {
        title: 'State',
        dataIndex: 'state',
        key: 'state',
        render: (active: string) => {
          let color = active === '1' ? 'green' : 'geekblue';
          let tag = active === '1' ? 'Published' : 'Draft';
          return (
            <Tag color={color} key={tag}>
              {tag.toUpperCase()}
            </Tag>
          );
        },
      },

      {
        title: 'Action',
        dataIndex: 'action',
        key: 'action',
      },
    ],
    []
  );

  const createNotificationMutation = useCreatePushRequest();

  const onPushNotification = useCallback((articleId: string) => {
    createNotificationMutation.mutate({
      screen_type: 'announcement',
      detail_id: articleId,
    });
  }, []);

  const dataSource = useMemo(
    () =>
      annoucements.map((row) => ({
        ...row,
        key: row.id,
        action: (
          <Button
            type='dashed'
            onClick={() => onPushNotification(_toString(row.id))}
          >
            🔔 Push Notification
          </Button>
        ),
      })),
    [annoucements]
  );

  return (
    <Table
      loading={isFetching}
      columns={columns}
      dataSource={dataSource}
      pagination={{
        current: page,
        pageSize: DEFAULT_PAGE_SIZE,
        onChange: (page) => {
          setpage(page);
        },
      }}
    />
  );
};

export default memo(CreateAnnouncementNotification);
