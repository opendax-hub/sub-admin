import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';
import { Button, Form, Modal, Select, InputNumber } from 'antd';
import { UpdateWithdrawFeePayload, WithdrawFee } from 'hooks';
import { toUpper } from 'lodash';
import React, { useMemo, useCallback } from 'react';
import { useRecoilValue, useRecoilValueLoadable } from 'recoil';
import { childCurrenciesState, currenciesState } from 'recoils';
import styled from 'styled-components';

const { Option } = Select;

const Style = styled.div`
  .ant-form-item-label {
    padding-bottom: 0;
  }
`;

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};
const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};

interface UpdateWithdrawFeeModalProps {
  fee: WithdrawFee;
  close: () => void;
  onSubmit: (payload: UpdateWithdrawFeePayload) => void;
  isLoading: boolean;
}

export const UpdateWithdrawFeeModal = (props: UpdateWithdrawFeeModalProps) => {
  const { fee, close, onSubmit, isLoading } = props;

  // recoils
  const currencies = useRecoilValue(currenciesState);
  const childCurrencies = useRecoilValueLoadable(childCurrenciesState);
  
  // Memoized fee currencies
  const feeCurrencies = useMemo(() => {
    return currencies.filter(currency => !childCurrencies.getValue().some(child => child.child_id === currency.id));
  }, [childCurrencies, currencies]);

  // Memoized initial form values
  const initialValues = useMemo(() => ({
    currency_id: fee.currencyId,
    fee_amount: parseFloat(fee.feeAmount),
    fee_currency: fee.feeCurrency,
  }), [fee.currencyId, fee.feeAmount, fee.feeCurrency]);

  // Memoized submit handler
  const handleSubmit = useCallback((values: any) => {
    const payload: UpdateWithdrawFeePayload = {
      id: fee.id,
      fee_amount: values.fee_amount,
      fee_currency: values.fee_currency,
    };
    onSubmit(payload);
  }, [fee.id, onSubmit]);

  // Memoized currency option renderer
  const renderCurrencyOption = useCallback((curr: any) => (
    <Option 
      key={curr.id} 
      value={curr.id} 
      label={toUpper(curr.id)}
      className='select-option'
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img 
          src={getCurrencyIcon(currencies, curr.id)} 
          alt={curr.id} 
          style={{ width: '20px', height: '20px', marginRight: '8px' }} 
        />
        <span>{toUpper(curr.id)}</span>
      </div>
    </Option>
  ), [currencies]);

  // Memoized fee currency option renderer
  const renderFeeCurrencyOption = useCallback((curr: any) => (
    <Option 
      key={curr.id} 
      value={curr.id} 
      label={toUpper(curr.id)}
      className='select-option'
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img 
          src={getCurrencyIcon(currencies, curr.id)} 
          alt={curr.id} 
          style={{ width: '20px', height: '20px', marginRight: '8px' }} 
        />
        <span>{toUpper(curr.id)}</span>
      </div>
    </Option>
  ), [currencies]);

  // Memoized form rules
  const feeAmountRules = useMemo(() => [
    {
      required: true,
      message: 'Fee amount must be provided',
    },
    {
      type: 'number' as const,
      min: 0,
      message: 'Fee amount must be a positive number',
    },
  ], []);

  const feeCurrencyRules = useMemo(() => [
    {
      required: true,
      message: 'Fee currency must be provided',
    },
  ], []);

  return (
    <Modal
      title='Update Withdraw Fee'
      open={true}
      footer={[]}
      onCancel={close}
      maskClosable={false}
      width={600}
    >
      <Style>
        <Form
          {...layout}
          name='update-withdraw-fee'
          onFinish={handleSubmit}
          initialValues={initialValues}
        >
          <Form.Item
            name='currency_id'
            label='Currency'
          >
            <Select
              placeholder='Select Currency'
              disabled
              value={fee.currencyId}
              optionLabelProp="label"
            >
              {currencies?.map(renderCurrencyOption)}
            </Select>
          </Form.Item>

          <Form.Item
            name='fee_amount'
            label='Fee Amount'
            rules={feeAmountRules}
          >
            <InputNumber
              placeholder='Enter fee amount'
              style={{ width: '100%' }}
              precision={18}
              min={0}
            />
          </Form.Item>

          <Form.Item
            name='fee_currency'
            label='Fee Currency'
            rules={feeCurrencyRules}
          >
            <Select
              placeholder='Select Fee Currency'
              allowClear
              showSearch
              labelInValue={false}
              value={fee.feeCurrency}
              optionLabelProp="label"
            >
              {feeCurrencies?.map(renderFeeCurrencyOption)}
            </Select>
          </Form.Item>

          <Form.Item {...tailLayout}>
            <Button
              type='primary'
              htmlType='submit'
              disabled={isLoading}
              style={{ marginRight: '1rem' }}
            >
              {isLoading ? 'Updating...' : 'Update Fee'}
            </Button>
            <Button onClick={close} disabled={isLoading}>
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Style>
    </Modal>
  );
}; 