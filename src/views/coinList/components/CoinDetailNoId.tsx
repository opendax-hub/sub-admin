import { CurrencyIcon } from '@/components';
import { APP_BASE_URL } from '@/constants';
import { CoinDetail, SocialType } from '@/hooks/coinList/type';
import { Currency } from '@/recoils';
import {
  ArrowLeftOutlined,
  MinusCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Button,
  Col,
  DatePicker,
  Form,
  Input,
  notification,
  Popover,
  Row,
  Select,
  Spin,
} from 'antd';
import { useForm } from 'antd/lib/form/Form';
import TextArea from 'antd/lib/input/TextArea';
import { isInteger, toNumber } from 'lodash';
import moment from 'moment';
import { useEffect } from 'react';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const socialDisplayTextOptions = [
  { value: SocialType.REDDIT, label: 'Reddit' },
  { value: SocialType.TWITTER, label: 'X (twitter)' },
  { value: SocialType.TELEGRAM, label: 'Telegram' },
  { value: SocialType.DISCORD, label: 'Discord' },
  { value: SocialType.COINGECKO, label: 'Coingecko' },
  { value: SocialType.COINMARKETCAP, label: 'Coinmarketcap' },
  { value: SocialType.COINPAPRIKA, label: 'Coinpaprika' },
  { value: SocialType.LINK, label: 'Normal url' },
];

interface Props {
  mutateFunction?: any;
  initFormValue?: CoinDetail;
  isLoading?: Boolean;
  mode: 'detail' | 'create' | 'edit';
  currencies: Currency[];
}

function CoinDetailNoId({
  mutateFunction,
  initFormValue,
  isLoading,
  mode,
  currencies,
}: Props) {
  const [form] = useForm();
  const navigate = useAppNavigate();

  useEffect(() => {
    if (initFormValue) {
      initFormValue.releaseDate = moment(initFormValue.releaseDate);
    }
    form.setFieldsValue(initFormValue);
  }, [form, initFormValue, isLoading]);

  function handleSubmit(value: CoinDetail) {
    value.releaseDate = moment(value.releaseDate).format('YYYY-MM-DD HH:mm:ss');
    value.createdAt = moment(
      mode === 'create' ? new Date() : value.createdAt
    ).format('YYYY-MM-DD HH:mm:ss');
    value.updatedAt = moment().format('YYYY-MM-DD HH:mm:ss');
    value.tokenSocials = value.tokenSocials.filter(({ url }) => {
      return url && url.length;
    });

    mutateFunction &&
      mutateFunction(value, {
        onSuccess() {
          notification.success({
            message: 'Operation success',
          });
          if (mode === 'create') form.resetFields();
        },
        onError() {
          notification.error({
            message: 'Operation failed',
          });
        },
      });
  }

  function renderButton() {
    switch (mode) {
      case 'create':
        return (
          <Button
            type='primary'
            htmlType='submit'
            style={{ position: 'absolute', right: 0 }}
          >
            Create +
          </Button>
        );

      case 'edit':
        return (
          <Button
            type='primary'
            htmlType='submit'
            style={{ position: 'absolute', right: 0 }}
          >
            Confirm edit
          </Button>
        );

      default:
        return <></>;
    }
  }

  if (isLoading)
    return (
      <div className=' min-h-screen flex items-center justify-center'>
        <Spin />
      </div>
    );

  return (
    <>
      <Row>
        <Col>
          <ArrowLeftOutlined onClick={() => navigate(-1)} />
        </Col>
        {mode === 'detail' && (
          <Button
            style={{ position: 'absolute', right: 50 }}
            type='primary'
            onClick={() =>
              navigate(
                `/${APP_BASE_URL}/coin-list/edit/${initFormValue?.currencyId}`,
                { state: 'Coin List Edit' }
              )
            }
          >
            Go to Edit
          </Button>
        )}
      </Row>
      <fieldset disabled={!mutateFunction}>
        <Form
          onFinish={handleSubmit}
          form={form}
          layout='vertical'
          scrollToFirstError={{ behavior: 'smooth', block: 'center' }}
        >
          <Row justify='center' style={{ marginTop: 30 }}>
            <Col span={7}>
              <Form.Item
                label='Currency'
                name='currencyId'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <Select
                  placeholder='Select currency'
                  showSearch
                  filterOption={(input, option) =>
                    (option?.value?.toString() ?? '')
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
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
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Title'
                name='title'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <Input placeholder='Enter title' />
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Official website'
                name='officialWebsite'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                  { type: 'url', message: 'This field must contain a url' },
                ]}
              >
                <Input placeholder='Enter official website' />
              </Form.Item>
            </Col>
          </Row>
          <Row justify='center'>
            <Col span={7}>
              <Form.Item
                label='Release date'
                name='releaseDate'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Maximum supply'
                name='maximumSupply'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                  {
                    validator: (_, value) => {
                      if (value >= 0) return Promise.resolve();
                      return Promise.reject(
                        new Error('Maximum supply must be non-negative')
                      );
                    },
                  },
                ]}
              >
                <Input
                  type='number'
                  min={0}
                  placeholder='Enter maximum supply'
                />
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Position'
                name='position'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                  {
                    validator: (_, value) => {
                      if (value < 1)
                        return Promise.reject(
                          new Error('Position must be positive')
                        );
                      return Promise.resolve();
                    },
                  },
                  {
                    validator: (_, value) => {
                      if (isInteger(toNumber(value))) return Promise.resolve();
                      return Promise.reject(
                        new Error('Position must be an integer')
                      );
                    },
                  },
                ]}
              >
                <Input type='number' placeholder='Enter maximum supply' />
              </Form.Item>
            </Col>
          </Row>
          <Row justify='center'>
            <Col span={7}>
              <Form.Item
                label='Blockchain type'
                name='blockchainType'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <Input placeholder='Enter blockchain type' />
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Blockchain explorer display text'
                name='blockchainExplorerDisplay'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <Input placeholder='Enter display text' />
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Blockchain explorer url'
                name='blockchainExplorerUrl'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                  { type: 'url', message: 'This field must contain a url' },
                ]}
              >
                <Input placeholder='Enter blockchain explorer url' />
              </Form.Item>
            </Col>
          </Row>
          <Row justify='center'>
            <Col span={23}>
              <Form.Item label='Information' name='information'>
                <TextArea readOnly={!mutateFunction} rows={4} placeholder='' />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label={'Social links'}>
            <Row style={{ height: '24px' }}>
              <Col span={14}>
                <Form.Item label='Url' />
              </Col>
              <Col span={1}></Col>
              <Col span={8}>
                <Form.Item label='Social type' />
              </Col>
            </Row>
            <Form.List name={'tokenSocials'}>
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field) => (
                    <Row key={field.key}>
                      <Col span={14}>
                        <Form.Item
                          name={[field.name, 'url']}
                          rules={[
                            {
                              type: 'url',
                              message: 'This field must contain a url',
                            },
                            {
                              required: true,
                              message: 'Please fill out this field',
                            },
                          ]}
                        >
                          <Input placeholder='Social url' />
                        </Form.Item>
                      </Col>
                      <Col span={1}></Col>
                      <Col span={8}>
                        <Form.Item name={[field.name, 'socialType']}>
                          <Select>
                            {socialDisplayTextOptions.map((item) => (
                              <Select.Option
                                key={item.value}
                                value={item.value}
                              >
                                {item.label}
                              </Select.Option>
                            ))}
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col span={1}>
                        <MinusCircleOutlined
                          onClick={() => remove(field.name)}
                          style={{ padding: '13px 5px' }}
                        />
                      </Col>
                    </Row>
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
          <Form.Item>{renderButton()}</Form.Item>
          <Form.Item name='createdAt' style={{ display: 'none' }} />
          <Form.Item name='id' style={{ display: 'none' }} />
        </Form>
      </fieldset>
    </>
  );
}

export default CoinDetailNoId;
