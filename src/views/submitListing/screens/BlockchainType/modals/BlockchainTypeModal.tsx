import { useCreateBlockChainType } from '@/hooks/submitListing/hooks/BlockChainTypes/useAddBlockChainType';
import { useUpdateBlockChainType } from '@/hooks/submitListing/hooks/BlockChainTypes/useUpdateBlockChainType';
import { IBlockchainType } from '@/hooks/submitListing/models/BlockChainType';
import { Modal, Form, Input, InputNumber, notification } from 'antd';
import { useCallback, useEffect, useMemo } from 'react';

interface BlockchainTypeModalProps {
  blockchainType?: IBlockchainType;
  visible: boolean;
  feFetch: () => void;
  onCancel: () => void;
}

export const BlockchainTypeModal: React.FC<BlockchainTypeModalProps> = ({
  blockchainType,
  visible,
  onCancel,
  feFetch,
}) => {
  const { mutateAsync: handleAddBlockChainType, isLoading: isAddLoading } =
    useCreateBlockChainType();
  const {
    mutateAsync: handleUpdateBlockChainType,
    isLoading: isUpdateLoading,
  } = useUpdateBlockChainType();

  const [form] = Form.useForm();

  const generateId = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}${
      now.getMonth() + 1
    }${now.getDate()}${now.getHours()}${now.getMinutes()}${now.getSeconds()}`;
  }, [blockchainType, visible]);

  useEffect(() => {
    form.setFieldsValue({
      name: blockchainType?.name || generateId,
      price: blockchainType?.price || '',
      label: blockchainType?.label || '',
    });
  }, [blockchainType, visible, generateId]);

  const handleOk = useCallback(async () => {
    form
      .validateFields()
      .then(async (values) => {
        form.resetFields();
        if (blockchainType) {
          await handleUpdateBlockChainType({
            ...values,
            id: blockchainType.id,
          });
        } else {
          await handleAddBlockChainType(values);
        }
        await feFetch();
        notification.success({
          message: blockchainType
            ? 'Blockchain Type Updated'
            : 'Blockchain Type Created',
          description: blockchainType
            ? 'The blockchain type has been successfully updated.'
            : 'A new blockchain type has been successfully created.',
        });
        onCancel();
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  }, [
    blockchainType,
    form,
    handleAddBlockChainType,
    handleUpdateBlockChainType,
    feFetch,
    onCancel,
  ]);

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      open={visible}
      title={blockchainType ? 'Edit Blockchain Type' : 'Add Blockchain Type'}
      okText={blockchainType ? 'Update' : 'Create'}
      cancelText='Cancel'
      onCancel={handleCancel}
      onOk={handleOk}
    >
      <Form
        form={form}
        layout='vertical'
        name='form_in_modal'
        initialValues={blockchainType}
      >
        <Form.Item
          name='name'
          label='Name'
          rules={[{ required: true, message: 'Please input the name!' }]}
        >
          <Input disabled />
        </Form.Item>
        <Form.Item
          name='price'
          label='Price'
          rules={[{ required: true, message: 'Please input the price!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name='label'
          label='Label'
          rules={[{ required: true, message: 'Please input the lable!' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};
