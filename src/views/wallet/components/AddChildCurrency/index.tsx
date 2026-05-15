import { Button, Form, Modal, notification, Select } from 'antd';
import { ChildCurrencyDto, useAddChildCurrencies } from 'hooks';
import { toLower, toUpper } from 'lodash';
import React, { useMemo, useCallback } from 'react';
import { useRecoilValue } from 'recoil';
import { childCurrenciesState, currenciesState } from 'recoils';
import Style from './style';
import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';

const { Option } = Select;

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};
const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};

interface AddChildCurrencyProps {
  close: () => void;
}

export const AddChildCurrency = (props: AddChildCurrencyProps) => {
  const { close } = props;
  const mutation = useAddChildCurrencies();

  // recoils
  const currencies = useRecoilValue(currenciesState);
  const childCurrencies = useRecoilValue(childCurrenciesState);

  // Memoized available child currencies
  const childsAvailiable = useMemo(() => {
    return currencies.filter(({ id: currency_id }) => {
      const isInvalid = childCurrencies.find(
        (child) =>
          toLower(child.child_id) === toLower(currency_id) ||
          toLower(child.parent_id) === toLower(currency_id)
      );
      return !isInvalid;
    });
  }, [currencies, childCurrencies]);

  // states
  const [parentID, setParentID] = React.useState('');

  // Memoized success/error effect
  React.useEffect(() => {
    if (mutation.isSuccess) {
      close();
      notification.success({
        message: 'Add child currency success',
      });
    }
    if (mutation.error) {
      notification.warn({
        message: 'Add child currency failed',
      });
    }
  }, [mutation.isSuccess, mutation.error, close]);

  // Memoized submit handler
  const handleSubmit = useCallback((value: ChildCurrencyDto) => {
    mutation.mutate({
      ...value,
    });
  }, [mutation]);

  // Memoized parent ID change handler
  const handleParentIDChange = useCallback((value: string) => {
    setParentID(value);
  }, []);

  // Memoized filtered child currencies (excluding parent)
  const filteredChildCurrencies = useMemo(() => {
    return childsAvailiable.filter((item) => item.id !== parentID);
  }, [childsAvailiable, parentID]);

  // Memoized currency option renderer
  const renderCurrencyOption = useCallback((curr: any) => (
    <Option key={curr.id} value={curr.id} className='select-option'>
      <img src={getCurrencyIcon(currencies, curr.id)} alt={curr.id} style={{ width: '24px', height: '24px' }} />
      {toUpper(curr.id)}
    </Option>
  ), [currencies]);

  // Memoized child currency option renderer
  const renderChildCurrencyOption = useCallback((curr: any) => (
    <Option key={curr.id} value={curr.id}>
      <img src={getCurrencyIcon(currencies, curr.id)} alt={curr.id} style={{ width: '24px', height: '24px' }} />
      {toUpper(curr.id)}
    </Option>
  ), [currencies]);

  return (
    <Modal
      title='Modal add child currency'
      visible={true}
      footer={[]}
      onCancel={close}
      maskClosable={false}
    >
      <Style>
        <Form
          {...layout}
          name='control-hooks'
          onFinish={handleSubmit}
        >
          <Form.Item
            name='parent_id'
            label='Parent Currency'
            rules={[
              {
                required: true,
                whitespace: true,
                message: 'Parent currency must be provided',
              },
            ]}
          >
            <Select
              placeholder='Select Parent Currency'
              allowClear
              showSearch
              labelInValue={false}
              onChange={handleParentIDChange}
            >
              {childsAvailiable?.map(renderCurrencyOption)}
            </Select>
          </Form.Item>
          <Form.Item
            name='childs'
            label='Childs'
            rules={[
              {
                required: true,
                message: 'Child currency must be provided',
              },
            ]}
          >
            <Select
              placeholder='Select child currencies'
              allowClear
              showSearch
              mode='tags'
              labelInValue={false}
            >
              {filteredChildCurrencies.map(renderChildCurrencyOption)}
            </Select>
          </Form.Item>

          <Form.Item {...tailLayout}>
            <Button
              type='primary'
              htmlType='submit'
              disabled={mutation.isLoading}
            >
              {mutation.isLoading ? 'Loading ...' : 'Submit'}
            </Button>
          </Form.Item>
        </Form>
      </Style>
    </Modal>
  );
};
