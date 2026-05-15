import React, { useCallback } from 'react';
import { Modal, Form, Input, DatePicker, Button, Select } from 'antd';
import { useFetchIconCurrencies } from '@/hooks/airdrop/hooks/currencies/useFetchIconCurrencies';


const { Option } = Select;
interface AddAirdropModalProps {
  open: boolean;
  confirmLoading: boolean;
  handleOk: (values: any) => void;
  handleCancel: () => void;
}
const layout = {
  labelCol: {
    span: 6,
  },
  wrapperCol: {
    span: 16,
  },
};

const AddAirdropModal: React.FC<AddAirdropModalProps> = ({
  open,
  confirmLoading,
  handleOk,
  handleCancel,
}) => {
  const [form] = Form.useForm();
  const { data: fetchIcon, isLoading: iconLoading } = useFetchIconCurrencies();
  const onFinish = () => {
    form
      .validateFields()
      .then((values) => {
        handleOk(values);
        form.resetFields();
      })
      .catch((errorInfo) => {
        console.log('Validation Failed:', errorInfo);
      });
  };

  const renderCurrencyOptions = useCallback(() => {
    return (
      fetchIcon &&
      fetchIcon.map((currency) => (
        <Option key={currency.id} value={currency.id}>
          <div className='d-flex items-center gap-1'>
            <img
              src={currency.iconUrl}
              alt={currency.id.toUpperCase()}
              className='mr-2 w-5 h-5'
            />
            {currency.id.toUpperCase()}
          </div>
        </Option>
      ))
    );
  }, [fetchIcon]);

  return (
    <div>
      <Modal
        title='New Airdrop' 
        visible={open}
        onOk={onFinish}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
      >
        <Form form={form} {...layout}>
          <Form.Item
            label='Airdrop Title'
            name='airdropTitle'
            rules={[
              { required: true, message: 'Please enter Airdrop Title!' },
              { max: 500, message: 'Maximum length is 500 characters' },
            ]}
            validateStatus={
              form.getFieldError('airdropTitle') ? undefined : 'error'
            }
          >
            <Input placeholder='Airdrop title' />
          </Form.Item>
          <Form.Item
            label='Max Claim'
            name='maxClaim'
            rules={[{ required: true, message: 'Please enter Max Claim!' }]}
            validateStatus={
              form.getFieldError('maxClaim') ? undefined : 'error'
            }
          >
            <Input type='number' placeholder='200' />
          </Form.Item>
          <Form.Item
            label='Amount'
            name='amount'
            rules={[{ required: true, message: 'Please enter Max Claim!' }]}
            validateStatus={
              form.getFieldError('amount') ? undefined : 'error'
            }
          >
            <Input type='number' placeholder='200' />
          </Form.Item>
          <Form.Item
            label='Started At'
            name='startedAt'
            rules={[{ required: true, message: 'Please select Started At!' }]}
            validateStatus={
              form.getFieldError('startedAt') ? undefined : 'error'
            }
          >
            <DatePicker showTime className='w-full' />
          </Form.Item>
          <Form.Item
            label='Ended At'
            name='endedAt'
            rules={[{ required: true, message: 'Please select Ended At!' }]}
            validateStatus={form.getFieldError('endedAt') ? undefined : 'error'}
            className='f-flex items-center justify-between '
          >
            <DatePicker showTime className='w-full' />
          </Form.Item>
          <Form.Item
            label='Distribution At'
            name='distributionAt'
            rules={[
              { required: true, message: 'Please select Distribution At!' },
            ]}
            validateStatus={
              form.getFieldError('distributionAt') ? undefined : 'error'
            }
          >
            <DatePicker showTime className='w-full' />
          </Form.Item>
          <Form.Item
            label='Currency'
            name='currencyId'
            rules={[{ required: true, message: 'Please input Currency ID!' }]}
          >
            <Select
              loading={iconLoading}
              showSearch
              optionFilterProp='value'
              filterOption={(input, option) =>
                (option?.value as string)
                  .toLowerCase()
                  .indexOf(input.toLowerCase()) >= 0
              }
            >
              {renderCurrencyOptions()}
            </Select>
          </Form.Item>
          <Form.Item
            label='Gift'
            name='giftCurrencyId'
            rules={[{ required: true, message: 'Please input giftCurrencyId ID!' }]}
          >
            <Select
              loading={iconLoading}
              showSearch
              optionFilterProp='value'
              filterOption={(input, option) =>
                (option?.value as string)
                  .toLowerCase()
                  .indexOf(input.toLowerCase()) >= 0
              }
            >
              {renderCurrencyOptions()}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AddAirdropModal;
