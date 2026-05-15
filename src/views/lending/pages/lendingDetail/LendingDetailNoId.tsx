import {
  Button,
  Col,
  DatePicker,
  Form,
  Input,
  Row,
  Select,
  Spin,
  notification,
} from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { APP_BASE_URL } from '@/constants';
import { CurrencyIcon } from '@/components';
import TextArea from 'antd/lib/input/TextArea';
import { useRecoilValue } from 'recoil';
import { currenciesState } from '@/recoils';
import LendingDetailStyle from './lendingDetailStyle';
import { UseMutateFunction } from 'react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'antd/lib/form/Form';
import moment, { Moment } from 'moment';
import { Lending } from '@/hooks/lending/handleLending/type';
import BackTo from '../../components/BackTo';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
const optionsActive = [
  { value: true, label: 'Active' },
  { value: false, label: 'UnActive' },
];
const buttonWrapCol = {
  xs: { span: 24, offset: 19 },
  sm: { span: 24, offset: 21 },
  md: { span: 24, offset: 22 },
};
const { RangePicker } = DatePicker;

interface LendingDetailProps {
  mutateFunction?: UseMutateFunction<any, any, any, any>;
  initFormValue?: Lending;
  isLoading?: boolean;
  resetFieldsAfterSubmit?: boolean;
  buttonLabel?: string;
}

type LendingStatus = 'RUNNING' | 'ENDED' | 'UPCOMMING';

function getLendingStatus(startTime?: Moment, endTime?: Moment): LendingStatus {
  if (!startTime || !endTime) return 'ENDED';
  const now = new Date();
  const start = startTime.toDate();
  const end = endTime.toDate();
  if (end < now) return 'ENDED';
  if (start > now) return 'UPCOMMING';
  return 'RUNNING';
}

const LendingDetailNoId = ({
  mutateFunction,
  initFormValue,
  isLoading,
  resetFieldsAfterSubmit,
  buttonLabel,
}: LendingDetailProps) => {
  const [form] = useForm();
  const [lendingStatus, setLendingStatus] = useState(
    'UPCOMMING' as LendingStatus
  );
  useEffect(() => {
    if (initFormValue) {
      initFormValue.time = [
        moment(initFormValue.startTime),
        moment(initFormValue.endTime),
      ];
      setLendingStatus(
        getLendingStatus(initFormValue.time[0], initFormValue.time[1])
      );
    }
    if (initFormValue === undefined)
      initFormValue = { active: true } as Lending;
    form.setFieldsValue(initFormValue);
  }, [initFormValue, form, lendingStatus]);
  const navigate = useAppNavigate();
  const currencies = useRecoilValue(currenciesState);
  const handleSubmitForm = (value: Lending) => {
    value.capAmount = value.capAmount & 0;
    mutateFunction &&
      mutateFunction(value, {
        onSuccess() {
          notification.success({
            message: 'Operation success',
          });
        },
        onError() {
          notification.error({
            message: 'Operation failed',
          });
        },
      });

    if (resetFieldsAfterSubmit) {
      form.resetFields();
    }
  };

  if (isLoading)
    return (
      <div className=' min-h-screen flex items-center justify-center'>
        <Spin />
      </div>
    );

  return (
    <>
      <BackTo path={`/${APP_BASE_URL}/lending/list`} title='Lending List' />
      <div className='py-3 px-16'>
        <LendingDetailStyle>
          <Form
            disabled={!mutateFunction || lendingStatus === 'ENDED'}
            form={form}
            layout='vertical'
            onFinish={handleSubmitForm}
          >
            <Form.Item wrapperCol={buttonWrapCol}>
              {buttonLabel ? (
                <Button type='primary' htmlType='submit'>
                  {buttonLabel}
                </Button>
              ) : (
                <Button
                  onClick={() =>
                    navigate(
                      `/${APP_BASE_URL}/lending/statistics/${initFormValue?.id}`,
                      {
                        state: 'Lending statistics',
                      }
                    )
                  }
                  disabled={false}
                  type='primary'
                >
                  Statistics
                </Button>
              )}
            </Form.Item>
            <Row gutter={10}>
              <Col span={8}>
                <Form.Item
                  label='Name'
                  name='name'
                  rules={[
                    {
                      required: true,
                      message: 'Please fill out this field!',
                    },
                  ]}
                >
                  <Input placeholder='Enter name' />
                </Form.Item>

                <Form.Item
                  label='Total amount'
                  name='totalAmount'
                  rules={[
                    {
                      required: true,
                      message: 'Please fill out this field !',
                    },
                  ]}
                >
                  <Input type='number' placeholder='Enter total amount' />
                </Form.Item>

                <Form.Item label='Cap amount/User' name='capAmountPerUser'>
                  <Input
                    type='number'
                    placeholder='Enter Cap amount per user'
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label='Currency'
                  name='currencyId'
                  rules={[
                    {
                      required: true,
                      message: 'Please fill out this field!',
                    },
                  ]}
                >
                  <Select
                    disabled={
                      !mutateFunction ||
                      lendingStatus === 'RUNNING' ||
                      lendingStatus === 'ENDED'
                    }
                    placeholder='Select Currency'
                    allowClear
                    showSearch
                    labelInValue={false}
                  >
                    {currencies?.map((curr) => (
                      <Select.Option key={curr.id} value={curr.id}>
                        <div className='flex items-center'>
                          <CurrencyIcon
                            currency_id={curr.id}
                            isCircle
                            style={{
                              marginRight: '0.5rem',
                            }}
                          />
                          <span> {curr.id.toLocaleUpperCase()}</span>
                        </div>
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item
                  label='Min amount'
                  name='minAmount'
                  rules={[
                    {
                      required: true,
                      message: 'Please fill out this field !',
                    },
                  ]}
                >
                  <Input type='number' placeholder='Enter min amount' />
                </Form.Item>
                <Form.Item label='Ref link' name='refLink'>
                  <Input placeholder='Enter ref link' />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label='Active' name='active'>
                  <Select
                    placeholder='Choose currency'
                    options={optionsActive}
                  />
                </Form.Item>
                <Form.Item label='Cap amount' name='capAmount'>
                  <Input
                    defaultValue={0}
                    type='number'
                    placeholder='Enter cap amount'
                  />
                </Form.Item>
                <Form.Item
                  label='Time'
                  name='time'
                  rules={[
                    {
                      required: true,
                      message: 'Please fill out this field!',
                    },
                  ]}
                >
                  <RangePicker showTime className='w-full range-picker' />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label='Description' name='description'>
              <TextArea
                disabled={!mutateFunction || lendingStatus === 'ENDED'}
                rows={4}
                placeholder='Description'
              />
            </Form.Item>

            <Form.Item label='Rewards'>
              <Form.List initialValue={[{}]} name='rewards'>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => (
                      <div className='reward_space' key={key}>
                        <Form.Item
                          {...restField}
                          name={[name, 'period']}
                          rules={[
                            {
                              required: true,
                              message: 'Please fill out this field',
                            },
                          ]}
                        >
                          <Input
                            type='number'
                            placeholder='Period'
                            suffix='Days'
                          />
                        </Form.Item>
                        <Form.Item
                          {...restField}
                          name={[name, 'annualRate']}
                          rules={[
                            {
                              required: true,
                              message: 'Please fill out this field',
                            },
                          ]}
                        >
                          <Input type='number' placeholder='Annual rate' />
                        </Form.Item>

                        {index > 0 && (
                          <MinusCircleOutlined onClick={() => remove(name)} />
                        )}
                      </div>
                    ))}
                    <Form.Item>
                      <Button
                        type='dashed'
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add field
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </Form.Item>
          </Form>
        </LendingDetailStyle>
      </div>
    </>
  );
};
export default LendingDetailNoId;
