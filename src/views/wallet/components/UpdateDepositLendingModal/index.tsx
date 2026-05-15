import React from 'react';
import { Button, Form, InputNumber, Modal, Select, notification } from 'antd';
import { DepositLending, Lending } from '@/hooks/wallet/types/lending';
import { useUpdateDepositLending } from '@/hooks/wallet/lendingDeposits/useUpdateDepositLending';

interface UpdateDepositModalProps {
  isVisible: boolean;
  currentItem?: DepositLending;
  lendings?: Lending[];
  onCancel: () => void;
  onSuccess?: () => void;
}

const UpdateDepositLendingModal: React.FC<UpdateDepositModalProps> = ({
  isVisible,
  currentItem,
  lendings,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const { isLoading, mutateAsync } = useUpdateDepositLending();
  const [customLendingId, setCustomLendingId] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (currentItem && isVisible) {
      // Check if the lending ID exists in the lendings array
      const lendingExists = lendings?.some(
        (lending) => lending.id === Number(currentItem.lendingId)
      );
      
      if (lendingExists) {
        form.setFieldsValue({
          lendingId: Number(currentItem.lendingId),
          priority: currentItem.priority,
        });
        setCustomLendingId(false);
      } else {
        form.setFieldsValue({
          customLendingId: Number(currentItem.lendingId),
          priority: currentItem.priority,
        });
        setCustomLendingId(true);
      }
    }
  }, [currentItem, isVisible, form, lendings]);

  const handleCancel = () => {
    form.resetFields();
    setCustomLendingId(false);
    onCancel();
  };

  const onSubmit = async (values: any) => {
    if (!currentItem) return;
    
    const lendingId = values.lendingId || values.customLendingId;
    
    if (!lendingId && lendingId !== 0) {
      notification.error({
        message: 'Validation Error',
        description: 'Please select or enter a lending ID',
      });
      return;
    }
    
    try {
      await mutateAsync({
        id: currentItem.id,
        body: {
          lendingId: `${lendingId || 0}`,
          priority: values.priority || 0,
        }
      });
      
      notification.success({
        message: 'Deposit lending updated successfully',
      });
      
      form.resetFields();
      setCustomLendingId(false);
      onCancel();
      if (onSuccess) onSuccess();
    } catch (error) {
      notification.error({
        message: 'Failed to update deposit lending',
        description: error instanceof Error ? error.message : 'Unknown error occurred',
      });
    }
  };

  return (
    <Modal
      title='Update Deposit Lending'
      visible={isVisible}
      onCancel={handleCancel}
      footer={null}
      closable={!isLoading}
      maskClosable={!isLoading}
    >
      <Form form={form} layout='vertical' onFinish={onSubmit}>
        {currentItem && (
          <div style={{ marginBottom: '16px' }}>
            <strong>Currency: </strong>
            <span>{currentItem.currencyId.toUpperCase()}</span>
          </div>
        )}
        
        {!customLendingId ? (
          <Form.Item label='Lending ID'>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Form.Item
                name='lendingId'
                noStyle
              >
                <Select 
                  placeholder='Select lending' 
                  disabled={isLoading}
                  style={{ width: '100%', marginRight: '8px' }}
                  allowClear
                >
                  {lendings?.map((lending) => (
                    <Select.Option key={lending.id} value={lending.id}>
                      {lending.id} - {lending.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Button 
                type="link" 
                onClick={() => setCustomLendingId(true)}
                disabled={isLoading}
              >
                Custom
              </Button>
            </div>
          </Form.Item>
        ) : (
          <Form.Item label='Lending ID'>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Form.Item
                name='customLendingId'
                noStyle
              >
                <InputNumber 
                  min={0} 
                  placeholder="Enter custom lending ID"
                  disabled={isLoading}
                  style={{ width: '100%', marginRight: '8px' }}
                />
              </Form.Item>
              <Button 
                type="link" 
                onClick={() => setCustomLendingId(false)}
                disabled={isLoading}
              >
                Select
              </Button>
            </div>
          </Form.Item>
        )}

        <Form.Item
          name='priority'
          label='Priority'
          rules={[{ required: true, message: 'Please enter priority' }]}
        >
          <InputNumber min={0} disabled={isLoading} />
        </Form.Item>
        <Form.Item>
          <Button
            type='primary'
            htmlType='submit'
            loading={isLoading}
            style={{ marginRight: '10px' }}
          >
            Update
          </Button>
          <Button onClick={handleCancel} disabled={isLoading}>
            Cancel
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default React.memo(UpdateDepositLendingModal);
