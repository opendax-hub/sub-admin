import { useAddBot } from '@/hooks/bot/hooks/bots/useAddbot';
import { useGetTraders } from '@/hooks/bot/hooks/bots/useGetTraders';
import { Button, Input, Modal, Space, Table, notification } from 'antd';
import React, { FC, useCallback, useMemo, useState } from 'react';

interface AddNewBotModalProps {
  isModalVisible: boolean;
  setIsModalVisible: (isModalVisible: boolean) => void;
  refetch: () => void;
}

export const AddNewBotModal: FC<AddNewBotModalProps> = ({
  isModalVisible,
  setIsModalVisible,
  refetch,
}) => {
  const [value, setValue] = useState<{
    searchId: string;
    botId: string;
  }>({
    searchId: '',
    botId: '',
  });
  const addBotMutation = useAddBot();
  const { data: traders, isFetching, refetch: refetchGetTrader} = useGetTraders();

  const addBot = useCallback(() => {
    notification.open({
      message: `Adding...`,
    });
    addBotMutation.mutate(
      {
        uid: value.botId.trim(),
      },
      {
        onSuccess: () => {
          refetchGetTrader();
          notification.success({
            message: `Add Successfully`,
          });
          refetch();
        },
        onError: () => {
          notification.warning({
            message: `Add Failed`,
          });
        },
      }
    );
    setIsModalVisible(!isModalVisible);
    setValue({
      ...value,
      botId: '',
    });
  }, [value, addBotMutation, isModalVisible, setIsModalVisible, refetch]);

  const columns = useMemo(
    () => [
      {
        title: 'Member ID',
        dataIndex: 'id',
        key: 'id',
      },
      {
        title: 'UID',
        dataIndex: 'uid',
        key: 'uid',
        width: 250,
      },
      {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
        width: 250,
      },
      {
        title: 'Action',
        dataIndex: 'action',
        key: 'action',
      },
    ],
    []
  );

  const tableRows = (traders || []).map((trader) => {
    return {
      ...trader,
      action: (
        <Button
          type='primary'
          onClick={() => {
            setValue({
              ...value,
              botId: trader.uid,
            });
          }}
        >
          Select
        </Button>
      ),
    };
  });

  return (
    <Modal
      title='Bots model'
      visible={isModalVisible}
      onCancel={() => setIsModalVisible(false)} // Đóng Modal khi người dùng nhấn hủy
      footer={null} // Loại bỏ footer của Modal (nếu không muốn có nút Đồng ý và Hủy)
    >
      <div>
        <form>
          <div className='flex gap-3 justify-center'>
            <Space direction='vertical'>
              <Input
                placeholder='Enter UID of the bot...'
                value={value.botId}
                onChange={(e) =>
                  setValue({
                    ...value,
                    botId: e.target.value,
                  })
                }
                required={true}
              />
            </Space>
            <Button type='primary' disabled={!value} onClick={addBot}>
              Add bot
            </Button>
          </div>
        </form>
        <hr className='my-3'/>
        <div>
          <Table
            columns={columns}
            dataSource={tableRows}
            loading={isFetching}
          />
        </div>
      </div>
    </Modal>
  );
};
