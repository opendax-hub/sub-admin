import { CurrencyIcon } from '@/components';
import { APP_BASE_URL } from '@/constants';
import { COMPETITION_DETAIL, COMPETITION_HOST_USER_DETAIL, COMPETITION_HOST_USER_LIST, COMPETITION_TYPES } from '@/hooks/competition/constants';
import { useFetchHostUserBalance } from '@/hooks/competition/handleCompetition/useFetchHostUserBalance';
import {
  Member,
  useFetchHostUsers,
} from '@/hooks/competition/handleCompetition/useFetchHostUsers';
import {
  CompetitionFormValues,
  CompetitionType,
} from '@/hooks/competition/types';
import { Market } from '@/hooks/markets/useMarkets';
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
  Row,
  Select,
  Spin,
} from 'antd';
import TextArea from 'antd/lib/input/TextArea';
import BigNumber from 'bignumber.js';
import { toNumber, toString } from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';

const { RangePicker } = DatePicker;

interface Props {
  mutateFunction?: any;
  initFormValue?: CompetitionFormValues;
  isLoading?: Boolean;
  mode: 'detail' | 'create' | 'edit';
  currencies: Currency[];
  markets: Market[];
  submitLoading?: boolean;
}

export function CompetitionDetailNoId({
  mutateFunction,
  initFormValue,
  isLoading,
  mode,
  currencies,
  markets,
  submitLoading = false,
}: Props) {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const [competitionCurrencyId, setCompetitionCurrencyId] = useState<
    string | undefined
  >(undefined);
  const [competitionType, setCompetitionType] = useState<
    CompetitionType | undefined
  >(undefined);
  const [competitionRewardCurrencyId, setCompetitionRewardCurrencyId] =
    useState<string | undefined>(undefined);
  const [totalAwards, setTotalAwards] = useState<String>('0');
  const [searchHostUser, setSearchHostUser] = useState<string>('');
  const [selectedHostUser, setSelectedHostUser] = useState<Member | null>(null);
  const [userBalance, setUserBalance] = useState({
    accountBalance: '0.000000000000000000',
    hostBalance: '0.0000000000000000',
    totalBalance: '0.000000000000000000',
  });
  const [currentHostUser, setCurrentHostUser] = useState<any>(undefined);
  const [currentHostCurrencyId, setCurrentHostCurrencyId] = useState<
    string | undefined
  >(undefined);

  const { data: hostUserListData } = useFetchHostUsers(searchHostUser);
  const { data: hostUserDetailData } = useFetchHostUserBalance(
    selectedHostUser?.id,
    competitionRewardCurrencyId
  );

  useEffect(() => {
    setUserBalance({
      accountBalance:
        hostUserDetailData?.data.accountBalance || '0.000000000000000000',
      hostBalance:
        hostUserDetailData?.data.hostBalance || '0.000000000000000000',
      totalBalance:
        hostUserDetailData?.data.totalBalance || '0.000000000000000000',
    });
  }, [selectedHostUser, competitionRewardCurrencyId, hostUserDetailData]);

  markets = markets.filter(
    (market) =>
      market.base_unit === competitionCurrencyId ||
      market.quote_unit === competitionCurrencyId
  );
  const hostUserList = hostUserListData?.data.users || [];

  useEffect(() => {
    if (!competitionCurrencyId)
      setCompetitionCurrencyId(initFormValue?.currencyId);
    if (!competitionRewardCurrencyId)
      setCompetitionRewardCurrencyId(initFormValue?.rewardCurrencyId);
    if (!competitionType) setCompetitionType(initFormValue?.type);
    if (initFormValue?.awards) {
      const total = initFormValue.awards.reduce(
        (acc: BigNumber, award: any) => {
          return acc.plus(award.prize);
        },
        new BigNumber(0)
      );
      setTotalAwards(total.toString());
    }
    // Always update currentHostUser when initFormValue changes (for refetch after edit)
    if (initFormValue?.currentHostUser) {
      setCurrentHostUser(initFormValue.currentHostUser);
      setCurrentHostCurrencyId(initFormValue.rewardCurrencyId);
      setSelectedHostUser(initFormValue.currentHostUser.member);
      setUserBalance({
        accountBalance:
          initFormValue.currentHostUser.accountBalance ||
          '0.000000000000000000',
        hostBalance:
          initFormValue.currentHostUser.hostBalance || '0.000000000000000000',
        totalBalance:
          initFormValue.currentHostUser.totalBalance || '0.000000000000000000',
      });
    }
  }, [initFormValue]);

  useEffect(() => {
    if (initFormValue) {
      const formValues: any = {
        ...initFormValue,
        time: [
          moment(initFormValue.startDate),
          moment(initFormValue.endDate),
        ],
      };
      if (initFormValue.currentHostUser?.member) {
        formValues.hostAccount = JSON.stringify(initFormValue.currentHostUser.member);
      }
      form.setFieldsValue(formValues);
    }
  }, [initFormValue]);

  function renderButton() {
    switch (mode) {
      case 'create':
        return (
          <Button
            type='primary'
            htmlType='submit'
            loading={submitLoading}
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
            loading={submitLoading}
            style={{ position: 'absolute', right: 0 }}
          >
            Confirm edit
          </Button>
        );

      default:
        return <></>;
    }
  }

  function handleSubmit(values: any) {
    if (!values.awards || values.awards.length < 3) {
      notification.error({
        message: 'Validation Error',
        description: 'Awards must have at least 3 items. Please add more awards.',
      });
      return;
    }

    if (new BigNumber(totalAwards as string).isGreaterThan(userBalance.accountBalance)) {
      notification.error({
        message: 'Validation Error',
        description: 'Total awards exceed host user account balance. Please adjust the awards or select a different host user.',
      });
      return;
    }

    const competitionDetail: CompetitionFormValues = {
      ...values,
      startDate: values.time[0].format(),
      endDate: values.time[1].format(),
      awards: values.awards.map((award: any, index: number) => ({
        rank: index + 1,
        prize: award.prize,
      })),
      marketIds: values.marketIds && values.marketIds.join(','),
      hostMemberId: selectedHostUser ? selectedHostUser.id : undefined,
    };
    delete competitionDetail.time;
    delete competitionDetail.totalAwards;
    delete (competitionDetail as any).hostAccount;

    mutateFunction(competitionDetail, {
      onSuccess() {
        notification.success({
          message: 'Operation success',
        });

        if (mode === 'create') {
          form.resetFields();
          setSelectedHostUser(null);
          setUserBalance({
            accountBalance: '0.000000000000000000',
            hostBalance: '0.0000000000000000',
            totalBalance: '0.000000000000000000',
          });
          setCompetitionCurrencyId(undefined);
          setCompetitionRewardCurrencyId(undefined);
          setCompetitionType(undefined);
          setTotalAwards('0');
          setCurrentHostUser(undefined);
          setCurrentHostCurrencyId(undefined);
        } else if (mode === 'edit') {
          queryClient.invalidateQueries(COMPETITION_DETAIL);
          queryClient.invalidateQueries(COMPETITION_HOST_USER_DETAIL);

          if (selectedHostUser?.id && competitionRewardCurrencyId) {
            queryClient.refetchQueries([
              COMPETITION_HOST_USER_DETAIL,
              selectedHostUser.id,
              competitionRewardCurrencyId,
            ]);
          }
        }
      },
      onError: (error: any) => {
        notification.error({
          message: 'Operation failed',
          description: error.message,
        });
      },
    });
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
                `/${APP_BASE_URL}/competitions/edit/${initFormValue?.id}`,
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
                  disabled={mode === 'detail'}
                  onChange={(value) => {
                    setCompetitionCurrencyId(value);
                  }}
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
                label='Reward currency'
                name='rewardCurrencyId'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <Select
                  placeholder='Select currency'
                  showSearch
                  disabled={mode === 'detail'}
                  onChange={(value) => {
                    setCompetitionRewardCurrencyId(value);
                  }}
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
                label='Competition type'
                name='type'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <Select
                  placeholder='Select competition type'
                  onChange={(value) => {
                    setCompetitionType(value);
                  }}
                >
                  {COMPETITION_TYPES.map((type) => (
                    <Select.Option key={type} value={type}>
                      {type}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row justify='center'>
            <Col span={7}>
              <Form.Item
                label='Banner url'
                name='bannerUrl'
                rules={[
                  { type: 'url', message: 'This field must contain a url' },
                ]}
                initialValue={""}
              >
                <Input placeholder='Enter banner url' />
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Market ids'
                name='marketIds'
                rules={[
                  {
                    required: competitionType === 'trade',
                    message: 'Please fill out this field',
                  },
                  {
                    validator: () => {
                      if (competitionCurrencyId && competitionType)
                        return Promise.resolve();
                      return Promise.reject(
                        'Please select currency and type first'
                      );
                    },
                  },
                ]}
              >
                <Select
                  mode='multiple'
                  allowClear
                  style={{ width: '100%' }}
                  placeholder='Please select markets'
                  disabled={
                    competitionType !== 'trade' || !competitionCurrencyId
                  }
                >
                  {markets.map((market) => (
                    <Select.Option key={market.id} value={market.id}>
                      {market.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={1} />
            <Col span={7}>
              <Form.Item
                label='Time'
                name='time'
                rules={[
                  { required: true, message: 'Please fill out this field' },
                ]}
              >
                <RangePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row justify='center'>
            <Col span={23}>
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
          </Row>
          <Row justify='center'>
            <Col span={23}>
              <Form.Item label='Description' name='description'>
                <TextArea readOnly={!mutateFunction} rows={4} placeholder='' />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label='Host Account'
            name='hostAccount'
            rules={[
              { required: true, message: 'Please select a host account' },
            ]}
          >
            <div style={{ marginTop: 10, marginBottom: 10 }}>
              Current host user:{' '}
              {currentHostUser ? (
                <>
                  {currentHostUser.member.uid} - {currentHostUser.member.email}{' '}
                  <br />
                  Current locked balance: {currentHostUser.hostBalance}{' '}
                  {currentHostCurrencyId?.toUpperCase()}
                </>
              ) : (
                'None'
              )}
            </div>
            <Select
              showSearch
              placeholder='Search host account by UID or email'
              onSearch={(value) => setSearchHostUser(value)}
              searchValue={searchHostUser}
              filterOption={false}
              disabled={!mutateFunction}
              onSelect={(value: string) => {
                setSelectedHostUser(JSON.parse(value));
                form.setFieldsValue({ hostAccount: value });
              }}
              value={
                selectedHostUser
                  ? `${selectedHostUser?.uid} - ${selectedHostUser?.email}`
                  : null
              }
            >
              {hostUserList.map((member: Member) => (
                <Select.Option key={member.id} value={JSON.stringify(member)}>
                  {member.uid} - {member.email}
                </Select.Option>
              ))}
            </Select>
            <div style={{ marginTop: 10 }}>
              <div>
                Account balance: {userBalance.accountBalance}{' '}
                {competitionRewardCurrencyId?.toUpperCase() ??
                  'reward currency'}
              </div>
            </div>
          </Form.Item>
          <Form.Item label='Awards' name='awards'>
            <div style={{ marginBottom: 10 }}>
              Total Awards: {totalAwards.toString()} {competitionRewardCurrencyId?.toUpperCase() ?? 'reward currency'}
            </div>
            <Row style={{ height: '24px' }}>
              <Col span={4}>
                <Form.Item label='Ranks' />
              </Col>
              <Col span={1}></Col>
              <Col span={18}>
                <Form.Item label='Prize' />
              </Col>
            </Row>
            <Form.List name={'awards'}>
              {(fields, { add, remove }) => {
                const updateTotalAwards = () => {
                  const awards = form.getFieldValue('awards') || [];
                  const total = awards.reduce((acc: BigNumber, award: any) => {
                    if (award?.prize) {
                      return acc.plus(award.prize);
                    }
                    return acc;
                  }, new BigNumber(0));
                  setTotalAwards(total.toString());
                };

                return (
                  <>
                    {fields.map((field, index) => (
                      <Row key={field.key}>
                        <Col span={4}>
                          <Form.Item
                            name={[field.name, 'rank']}
                          // rules={[
                          //     { required: true, message: "Please fill out this field"},
                          // ]}
                          >
                            <Input defaultValue={toString(index + 1)} readOnly />
                          </Form.Item>
                        </Col>
                        <Col span={1}></Col>
                        <Col span={15}>
                          <Form.Item
                            name={[field.name, 'prize']}
                            style={{ paddingRight: 10 }}
                            rules={[
                              {
                                required: true,
                                message: 'Please fill out this field',
                              },
                              {
                                validator: (_, value) => {
                                  value = toNumber(value);
                                  if (value > 0) return Promise.resolve();
                                  return Promise.reject(
                                    'This field must be a positive number'
                                  );
                                },
                              },
                            ]}
                          >
                            <Input
                              type='number'
                              placeholder='Enter prize'
                              onChange={updateTotalAwards}
                            />
                          </Form.Item>
                        </Col>
                      <Col span={3}>
                        <Input
                          value={
                            competitionRewardCurrencyId?.toUpperCase() ??
                            'reward currency'
                          }
                          readOnly
                        />
                      </Col>
                      <Col span={1}>
                        <MinusCircleOutlined
                          onClick={() => {
                            remove(field.name);
                            setTimeout(updateTotalAwards, 0);
                          }}
                          style={{ padding: '13px 5px' }}
                        />
                      </Col>
                    </Row>
                  ))}
                  <Form.Item>
                    <Button
                      type='dashed'
                      onClick={() => {
                        add();
                        setTimeout(updateTotalAwards, 0);
                      }}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add field
                    </Button>
                  </Form.Item>
                </>
                );
              }}
            </Form.List>
          </Form.Item>
          <Form.Item>{renderButton()}</Form.Item>
          <Form.Item name='id' style={{ display: 'none' }} />
        </Form>
      </fieldset>
    </>
  );
}
