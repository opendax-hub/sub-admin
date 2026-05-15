import React, { useState, useMemo, useCallback } from 'react';
import {
  Button,
  Form,
  Image,
  Input,
  InputNumber,
  Modal,
  Select,
  notification,
} from 'antd';
import {
  DepositLending,
  Lending,
} from '@/hooks/wallet/types/lending';
import { toLower } from 'lodash';
import { useFetchCurrencies } from 'hooks/currencies/list/useFetchCurrencies';
import { useCreateDepositLending } from '@/hooks/wallet/lendingDeposits/useCreateDepositLending';

interface AddDepositModalProps {
  isVisible: boolean;
  depositList?: DepositLending[];
  lendings?: Lending[];
  onCancel: () => void;
}

const AddDepositLendingModal: React.FC<AddDepositModalProps> = ({
  isVisible,
  depositList,
  lendings,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const { data: allCurrencies } = useFetchCurrencies();
  const { isLoading, mutateAsync } = useCreateDepositLending();
  const [customLendingId, setCustomLendingId] = useState<boolean>(false);

  // Memoized cancel handler
  const handleCancel = useCallback(() => {
    form.resetFields();
    setCustomLendingId(false);
    onCancel();
  }, [form, onCancel]);

  // Memoized submit handler
  const onSubmit = useCallback(async (values: any) => {
    try {
      const lendingId = values.lendingId ?? values.customLendingId;

      if (lendingId === undefined && lendingId !== 0) {
        notification.error({
          message: 'Validation Error',
          description: 'Please select or enter a lending ID',
        });
        return;
      }

      await mutateAsync({
        currency_id: `${values.currencyId}`,
        lending_id: `${lendingId ?? "0"}`,
        priority: values.priority || 0,
      });

      notification.success({
        message: 'Create Deposit Lending Success',
      });
      form.resetFields();
      setCustomLendingId(false);
      onCancel();
    } catch (error) {
      notification.error({
        message: 'Create Deposit Lending Failed',
      });
    }
  }, [mutateAsync, form, onCancel]);

  // Memoized available currencies
  const availableCurrencies = useMemo(() => {
    return (allCurrencies || []).filter(
      (currency) =>
        !depositList?.some(
          (deposit) => toLower(deposit.currencyId) === toLower(currency.id)
        )
    );
  }, [allCurrencies, depositList]);

  // Memoized currency option renderer
  const renderCurrencyOption = useCallback((currency: any) => (
    <Select.Option key={currency.id} value={currency.id}>
      <Image
        src={currency.icon_url}
        width={20}
        height={20}
        style={{ marginRight: '8px' }}
      />
      {currency.id.toUpperCase()}
    </Select.Option>
  ), []);

  // Memoized lending option renderer
  const renderLendingOption = useCallback((lending: Lending) => (
    <Select.Option key={lending.id} value={lending.id}>
      {lending.id} - {lending.name}
    </Select.Option>
  ), []);

  // Memoized filter option function
  const filterOption = useCallback((input: string, option: any) =>
    (option?.children as unknown as string)
      ?.toLowerCase()
      ?.includes(input.toLowerCase()),
    []
  );

  // Memoized toggle custom lending handlers
  const handleToggleCustomLending = useCallback(() => {
    setCustomLendingId(true);
  }, []);

  const handleToggleSelectLending = useCallback(() => {
    setCustomLendingId(false);
  }, []);

  // Memoized form rules
  const currencyRules = useMemo(() => [
    { required: true, message: 'Please select a currency' }
  ], []);

  return (
    <Modal
      title='Add Deposit Lending'
      open={isVisible}
      onCancel={handleCancel}
      footer={null}
      closable={!isLoading}
      maskClosable={!isLoading}
    >
      <Form form={form} layout='vertical' onFinish={onSubmit}>
        <Form.Item
          name='currencyId'
          label='Currency'
          rules={currencyRules}
        >
          <Select placeholder='Select currency' disabled={isLoading}>
            {availableCurrencies.map(renderCurrencyOption)}
          </Select>
        </Form.Item>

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
                  showSearch
                  filterOption={filterOption}
                >
                  {lendings?.map(renderLendingOption)}
                </Select>
              </Form.Item>
              <Button 
                type="link" 
                onClick={handleToggleCustomLending}
                disabled={isLoading}
              >
                Custom
              </Button>
            </div>
          </Form.Item>
        ) : (
          <Form.Item label='Lending ID'>
            <Form.Item name='customLendingId' noStyle>
              <Input placeholder='Enter custom lending ID' disabled={isLoading} />
            </Form.Item>
            <Button 
              type="link" 
              onClick={handleToggleSelectLending}
              disabled={isLoading}
            >
              Select from list
            </Button>
          </Form.Item>
        )}
        
        <Form.Item
          name='priority'
          label='Priority'
        >
          <InputNumber disabled={isLoading} placeholder='Enter priority' style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item>
          <Button
            type='primary'
            htmlType='submit'
            loading={isLoading}
            disabled={isLoading}
            block
          >
            Create
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddDepositLendingModal;