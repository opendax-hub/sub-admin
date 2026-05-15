import React, { memo, useCallback } from 'react';
import { Button, List, Switch, Tag, message, Modal } from 'antd';
import { DeleteOutlined, SettingOutlined } from '@ant-design/icons';
import { IPopup } from '@/hooks/popup/types/popup';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { APP_BASE_URL } from '@/constants';
import { useDeletePopup, useUpdatePopup } from '@/hooks/popup/usePopup';

interface PopListProps {
  loading: boolean;
  popups: IPopup[];
  refetch: () => void;
}

const { confirm } = Modal;

const PopupList: React.FC<PopListProps> = ({ popups, refetch, loading }) => {
  const navigate = useAppNavigate();
  const updatePopup = useUpdatePopup();
  const deletePopup = useDeletePopup();

  const onSettingClick = useCallback(
    (popup: IPopup) => {
      navigate(`/${APP_BASE_URL}/popup/edit/${popup?.popupId}`);
    },
    [navigate]
  );

  const onSwitchChange = useCallback(
    async (popupId: number, checked: boolean) => {
      const updatedPopup = { status: checked ? 'active' : 'inactive' };
      updatePopup
        .mutateAsync({ id: String(popupId), data: updatedPopup })
        .then(() => {
          refetch();
        });
    },
    [refetch, updatePopup]
  );

  const handleDeletePopup = useCallback(
    async (popupId: number) => {
      message.loading('Deleting popup...', 0);
      try {
        await deletePopup.mutateAsync(String(popupId));
        message.destroy();
        message.success('Popup deleted successfully');
        refetch();
      } catch (error) {
        message.destroy();
        message.error('Failed to delete popup');
        console.error('Error deleting popup:', error);
      }
    },
    [deletePopup, refetch]
  );

  const showDeleteConfirm = useCallback(
    (popupId: number) => {
      confirm({
        title: 'Are you sure you want to delete this popup?',
        content: 'This action cannot be undone.',
        okText: 'Delete',
        okType: 'danger',
        cancelText: 'Cancel',
        onOk() {
          return handleDeletePopup(popupId);
        },
      });
    },
    [handleDeletePopup]
  );

  return (
    <List
      loading={loading}
      pagination={{ position: 'bottom' }}
      dataSource={popups}
      renderItem={(popup) => (
        <List.Item
          extra={<img width={100} alt='popup_photo' src={popup?.imageUrl} />}
        >
          <List.Item.Meta title={`POPUP_ID: ${popup.popupId}`} />
          <List.Item.Meta
            title={
              <strong className={popup?.title?.length ? '' : 'text-danger'}>
                {popup?.title?.length > 0 ? popup.title : 'Missing Title!'}
              </strong>
            }
            description={<Tag>{popup.type}</Tag>}
          />
          <List.Item.Meta
            title={
              <strong className={popup.startDate ? '' : 'text-danger'}>
                {popup?.startDate
                  ? new Date(popup?.startDate).toLocaleString()
                  : 'Invalid Date'}
              </strong>
            }
            description='Start Date'
          />
          <List.Item.Meta
            title={
              <strong className={popup?.endDate ? '' : 'text-danger'}>
                {popup?.endDate
                  ? new Date(popup?.endDate).toLocaleString()
                  : 'Invalid Date'}
              </strong>
            }
            description='End Date'
          />
          <List.Item.Meta
            title={
              <Switch
                checked={popup.status === 'active'}
                loading={updatePopup.isLoading}
                onChange={(checked) => onSwitchChange(popup.popupId, checked)}
              />
            }
            description='Active'
          />
          <List.Item.Meta
            title={
              <div className='d-flex flex-row gap-3'>
                <Button
                  type='primary'
                  icon={<SettingOutlined />}
                  onClick={() => onSettingClick(popup)}
                />
                <Button
                  type='default'
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => showDeleteConfirm(popup.popupId)}
                />
              </div>
            }
            description='Edit Popup'
          />
          <List.Item.Meta
            title={
              <div className='d-flex flex-column gap-3'>
                <Tag>Created: {popup?.createdAt}</Tag>
                <Tag>Updated: {popup?.updatedAt}</Tag>
              </div>
            }
          />
        </List.Item>
      )}
    />
  );
};

export default memo(PopupList);
