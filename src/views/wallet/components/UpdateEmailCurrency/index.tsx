import { Button, Form, Modal, notification, Select, Switch } from 'antd';
import { useUpdateEmailCurrency } from 'hooks/wallet/email-currencies';
import { toUpper } from 'lodash';
import React from 'react';
import { useRecoilValue } from 'recoil';
import { currenciesState } from 'recoils';
import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';

const { Option } = Select;

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};
const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};

interface UpdateEmailCurrencyProps {
  id: number;
  currencyId: string;
  allowDepositEmail: boolean;
  allowWithdrawEmail: boolean;
  reset: () => void;
}

export const UpdateEmailCurrency = (props: UpdateEmailCurrencyProps) => {
  const { id, currencyId, allowDepositEmail, allowWithdrawEmail, reset } = props;
  const mutation = useUpdateEmailCurrency();

  // recoils
  const currencies = useRecoilValue(currenciesState);

  React.useEffect(() => {
    if (mutation.isSuccess) {
      reset();
      notification.success({
        message: 'Update email currency success',
      });
    }
    if (mutation.error) {
      notification.warn({
        message: 'Update email currency failed',
      });
    }
  }, [mutation.isSuccess, mutation.error, reset]);

  const handleSubmit = (value: any) => {
    mutation.mutate({
      id: Number(id),
      currency_id: value.currency_id || currencyId,
      allow_deposit_email: Boolean(value.allow_deposit_email),
      allow_withdraw_email: Boolean(value.allow_withdraw_email),
    });
  };

  return (
    <Modal
      title='Update Email Currency'
      visible={true}
      footer={[]}
      onCancel={reset}
      maskClosable={false}
    >
      <div>
        <Form
          {...layout}
          name='update-email-currency'
          onFinish={(value) => handleSubmit(value)}
          initialValues={{
            currency_id: currencyId,
            allow_deposit_email: allowDepositEmail,
            allow_withdraw_email: allowWithdrawEmail,
          }}
        >
          <Form.Item
            name='currency_id'
            label='Currency'
            rules={[
              {
                required: true,
                whitespace: true,
                message: 'Currency must be provided',
              },
            ]}
          >
            <Select
              placeholder='Select Currency'
              allowClear
              showSearch
              labelInValue={false}
            >
              {currencies?.map((curr) => (
                <Option key={curr.id} value={curr.id} className='select-option'>
                  <img src={getCurrencyIcon(currencies, curr.id)} alt={curr.id} style={{ width: '24px', height: '24px' }} />
                  {toUpper(curr.id)}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name='allow_deposit_email'
            label='Allow Deposit Email'
            valuePropName='checked'
          >
            <Switch />
          </Form.Item>

          <Form.Item
            name='allow_withdraw_email'
            label='Allow Withdraw Email'
            valuePropName='checked'
          >
            <Switch />
          </Form.Item>

          <Form.Item {...tailLayout}>
            <Button
              type='primary'
              htmlType='submit'
              disabled={mutation.isLoading}
            >
              {mutation.isLoading ? 'Loading ...' : 'Update'}
            </Button>
          </Form.Item>
                  </Form>
        </div>
      </Modal>
  );
}; 