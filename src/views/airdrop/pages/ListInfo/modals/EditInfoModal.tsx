//@ts-nocheck

import React, { useCallback, useEffect } from 'react';
import { Modal, Form, Input, Button, notification } from 'antd';
import { useUpdateAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useUpdateAirdrop';
import { EditInfoType } from '../type';

interface IEditInfoModal {
  open: boolean;
  airdropId: string;
  status: EditInfoType;
  reFetch: Function;
  handleCancel: () => void;
}

const EditInfoModal: React.FC<IEditInfoModal> = ({
  open,
  handleCancel,
  airdropId,
  status,
  reFetch,
}) => {
  const [form] = Form.useForm();
  const { mutate: updateAirdropInfo } = useUpdateAirdrop();

  const onFinish = useCallback(
    async (values) => {
      if (status.type === 'default') return;
      const updatedValues = {
        [status.type]: values[status.type],
        updatedAt: new Date(),
      };
      await updateAirdropInfo(
        {
          airdropId,
          updatedAirdropData: updatedValues,
        },
        {
          onSuccess: async () => {
            notification.success({
              message: `${status.type} Update Success`,
            });
            await reFetch();
          },
          onError: async () => {
            notification.error({
              message: `${status.type} Update Error`,
            });
          },
        }
      );
      handleCancel();
    },
    [airdropId, status.type]
  );

  useEffect(() => {
    if (status.type === 'default') return;
    form.setFieldsValue({
      [status.type]: status.value,
    });
  }, [status]);

  return (
    <Modal
      title={`Edit ${status.type}`}
      visible={open}
      onCancel={handleCancel}
      footer={[
        <Button key='cancel' onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key='submit' type='primary' onClick={form.submit}>
          Submit
        </Button>,
      ]}
    >
      <Form form={form} onFinish={onFinish} layout='vertical'>
        <Form.Item
          label={status.type}
          name={status.type}
          rules={[{ required: true, message: `Please enter ${status.type}!` }]}
        >
          <Input
            type={typeof status.value === 'number' ? 'number' : 'text'}
            placeholder={status.value.toString()}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default React.memo(EditInfoModal);
