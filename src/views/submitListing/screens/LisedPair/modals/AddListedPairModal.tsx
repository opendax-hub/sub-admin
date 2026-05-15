import React, { useCallback } from 'react';
import { Modal, Form, Select, Button, notification } from 'antd';
import { useFetchCurrencys } from '@/hooks/submitListing/hooks/ListedPairs/useFechCurrency';
import { ICurrency } from '@/hooks/submitListing/models/icon';
import { useCreateListedPair } from '@/hooks/submitListing/hooks/ListedPairs/useCreateListedPair';

const { Option } = Select;

type AddListedPairModalProps = {
  open: boolean;
  handleCancel: () => void;
  refetchLisedPairs: () => void;
};

type FormValues = {
  currencyId: string;
};

const AddListedPairModal: React.FC<AddListedPairModalProps> = ({
  open,
  refetchLisedPairs,
  handleCancel,
}) => {
  const { data: fetchIcon, isLoading: iconLoading } = useFetchCurrencys();
  const { mutateAsync: handleAddListedPair } = useCreateListedPair();
  const [form] = Form.useForm();
  const renderCurrencyOptions = useCallback(() => {
    return (
      fetchIcon &&
      fetchIcon.map((currency: ICurrency) => (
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

  const handleSubmit = useCallback(async () => {
    try {
      const values = await form.validateFields();
      const { currencyId } = values;
      await handleAddListedPair({
        currencyId: `${currencyId}`.toLocaleLowerCase(),
      });
      await refetchLisedPairs();
      notification.success({
        message: 'Listed Pair Created',
        description: 'The listed pair has been successfully created.',
      });
      handleCancel();
      form.resetFields();
    } catch (error) {
      console.log('Validate Failed:', error);
    }
  }, [form, handleAddListedPair, refetchLisedPairs]);

  return (
    <Modal
      title='New Listed Pair'
      visible={open}
      onCancel={handleCancel}
      onOk={handleSubmit}
    >
      <Form form={form}>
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
      </Form>
    </Modal>
  );
};

export default AddListedPairModal;
