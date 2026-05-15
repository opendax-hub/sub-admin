import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Form, Modal, notification, Select } from 'antd';
import { useUpdateChildCurrencies } from 'hooks';
import { toLower } from 'lodash';
import toUpper from 'lodash/toUpper';
import React, { useMemo, useCallback } from 'react';
import { useRecoilValue } from 'recoil';
import { childCurrenciesState, currenciesState } from 'recoils';
import { ICurrencyRow } from 'views/wallet/pages/ChildCurrencies';
import Style from './style';
import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';

interface UpdateChildCurrenciesProps extends Omit<ICurrencyRow, 'key'> {
  reset: () => void;
}

const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 4 },
  },
  wrapperCol: {
    xs: { span: 24 },
    sm: { span: 20 },
  },
};
const formItemLayoutWithOutLabel = {
  wrapperCol: {
    xs: { span: 24, offset: 0 },
    sm: { span: 20, offset: 4 },
  },
};

export const UpdateChildCurrencies = (props: UpdateChildCurrenciesProps) => {
  const { reset, parent_id, childs: oldChilds } = props;
  
  // API
  const currencies = useRecoilValue(currenciesState);
  const childCurrencies = useRecoilValue(childCurrenciesState);

  // Memoized initial child IDs
  const initOldChilds = useMemo(() => 
    oldChilds.map((child) => child.child_id), 
    [oldChilds]
  );

  const [childSelected, setChildSelected] = React.useState(initOldChilds);

  const mutation = useUpdateChildCurrencies();

  // Memoized success/error effect
  React.useEffect(() => {
    if (mutation.isSuccess) {
      reset();
      notification.success({
        message: 'Update child currency success',
      });
    }
    if (mutation.error) {
      notification.warn({
        message: 'Upade child currency failed',
      });
    }
  }, [mutation.isSuccess, mutation.error, reset]);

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

  // Memoized options value
  const optionsValue = useMemo(() => {
    return [
      ...(childsAvailiable?.map((curr) => curr.id) || []),
      ...initOldChilds,
    ].filter((curr) => !childSelected.includes(curr));
  }, [childsAvailiable, initOldChilds, childSelected]);

  // Memoized submit handler
  const handleSubmit = useCallback(({ childs: childsSelected }: { childs: string[] }) => {
    const newChilds = childsSelected.filter(
      (child) => !initOldChilds.includes(child)
    );
    const childsRemove = oldChilds
      .filter((child) => {
        return !childsSelected.includes(toLower(child.child_id));
      })
      .map((child) => Number(child.child_id));
    mutation.mutate({
      newChilds,
      parent_id,
      removedIds: childsRemove,
    });
  }, [initOldChilds, oldChilds, parent_id, mutation]);

  // Memoized form values change handler
  const handleFormValuesChange = useCallback((_: any, { childs }: { childs: string[] }) => {
    setChildSelected(childs);
  }, []);

  // Memoized currency option renderer
  const renderCurrencyOption = useCallback((currency_name: string, index: number) => (
    <Select.Option
      key={index}
      value={currency_name}
      className='select-option'
    >
      <img src={getCurrencyIcon(currencies, currency_name)} alt={currency_name} style={{ width: '24px', height: '24px' }} />
      {toUpper(currency_name)}
    </Select.Option>
  ), [currencies]);

  // Memoized form rules
  const childFormRules = useMemo(() => [
    {
      required: true,
      whitespace: true,
      message: "Please input child's name or delete this field.",
      type: 'string' as const,
    },
  ], []);

  return (
    <Modal
      title={`Modal update  child of ${toUpper(parent_id)}`}
      visible={true}
      onCancel={reset}
      footer={[]}
      maskClosable={false}
    >
      <Style>
        <div className='d-flex align-items-center justify-content-center mb-4'>
          <img src={getCurrencyIcon(currencies, parent_id)} alt={parent_id} style={{ width: '24px', height: '24px' }} />
          <strong>Currency: {toUpper(parent_id)}</strong>
        </div>

        <Form
          name='dynamic_form_item'
          {...formItemLayoutWithOutLabel}
          style={{ marginLeft: '2rem' }}
          onValuesChange={handleFormValuesChange}
          onFinish={handleSubmit}
        >
          <Form.List name='childs' initialValue={childSelected}>
            {(fields, { add, remove }, { errors }) => (
              <>
                {fields.map((field, index) => (
                  <Form.Item
                    {...(index === 0
                      ? formItemLayout
                      : formItemLayoutWithOutLabel)}
                    label={index === 0 ? 'Child' : ''}
                    required={true}
                    key={index}
                  >
                    <Form.Item
                      {...field}
                      validateTrigger={['onChange', 'onBlur']}
                      rules={childFormRules}
                      noStyle
                    >
                      <Select
                        placeholder='Select Parent Currency'
                        allowClear
                        showSearch
                        labelInValue={false}
                        style={{
                          width: '60%',
                        }}
                      >
                        {optionsValue?.map(renderCurrencyOption)}
                      </Select>
                    </Form.Item>
                    {fields.length > 1 && (
                      <MinusCircleOutlined
                        className='dynamic-delete-button'
                        onClick={() => remove(field.name)}
                      />
                    )}
                  </Form.Item>
                ))}
                <Form.Item>
                  <Button
                    type='dashed'
                    onClick={() => add()}
                    style={{ width: '60%' }}
                    icon={<PlusOutlined />}
                  >
                    Add field
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
          <Form.Item>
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
