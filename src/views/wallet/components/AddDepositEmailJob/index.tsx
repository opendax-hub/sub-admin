import { Button, Form, Modal, notification, Input, Select, DatePicker } from 'antd';
import { useCreateDepositEmailJob } from 'hooks/wallet/deposit-email-jobs';
import React from 'react';
import { useRecoilValue } from 'recoil';
import { currenciesState } from 'recoils';
import moment from 'moment';

const { Option } = Select;

interface AddDepositEmailJobProps {
  close: () => void;
}

export const AddDepositEmailJob = (props: AddDepositEmailJobProps) => {
  const { close } = props;
  const mutation = useCreateDepositEmailJob();
  const [form] = Form.useForm();

  // recoils
  const currencies = useRecoilValue(currenciesState);

  React.useEffect(() => {
    if (mutation.isSuccess) {
      close();
      notification.success({
        message: 'Create deposit email job success',
      });
      form.resetFields();
    }
    if (mutation.error) {
      notification.warn({
        message: 'Create deposit email job failed',
      });
    }
  }, [mutation.isSuccess, mutation.error, close, form]);

  const handleSubmit = (values: any) => {
    const formData = {
      ...values,
      last_attempt_at: values.last_attempt_at ? values.last_attempt_at.toISOString() : undefined,
    };
    
    mutation.mutate(formData);
  };

  const handleCancel = () => {
    form.resetFields();
    close();
  };

  return (
    <Modal
      title="Create Deposit Email Job"
      open={true}
      onCancel={handleCancel}
      footer={null}
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          email_status: 'pending',
          retry_count: 0,
        }}
      >
        <Form.Item
          name="deposit_id"
          label="Deposit ID"
          rules={[{ required: true, message: 'Please enter deposit ID' }]}
        >
          <Input placeholder="Enter deposit ID" />
        </Form.Item>

        <Form.Item
          name="member_id"
          label="Member ID"
          rules={[{ required: true, message: 'Please enter member ID' }]}
        >
          <Input placeholder="Enter member ID" />
        </Form.Item>

        <Form.Item
          name="currency_id"
          label="Currency"
          rules={[{ required: true, message: 'Please select currency' }]}
        >
          <Select placeholder="Select currency">
            {currencies?.map((currency) => (
              <Option key={currency.id} value={currency.id}>
                {currency.id.toUpperCase()}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="amount"
          label="Amount"
          rules={[{ required: true, message: 'Please enter amount' }]}
        >
          <Input placeholder="Enter amount" />
        </Form.Item>

        <Form.Item
          name="address"
          label="Address"
        >
          <Input placeholder="Enter deposit address (optional)" />
        </Form.Item>

        <Form.Item
          name="email_status"
          label="Email Status"
        >
          <Select>
            <Option value="pending">Pending</Option>
            <Option value="sent">Sent</Option>
            <Option value="failed">Failed</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="retry_count"
          label="Retry Count"
        >
          <Input type="number" min={0} placeholder="Enter retry count" />
        </Form.Item>

        <Form.Item
          name="last_attempt_at"
          label="Last Attempt At"
        >
          <DatePicker 
            showTime 
            format="YYYY-MM-DD HH:mm:ss"
            placeholder="Select last attempt time"
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          name="error_message"
          label="Error Message"
        >
          <Input.TextArea 
            rows={3}
            placeholder="Enter error message (optional)" 
          />
        </Form.Item>

        <Form.Item>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <Button onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit"
              loading={mutation.isLoading}
            >
              Create
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
}; 