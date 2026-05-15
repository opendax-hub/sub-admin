import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Space, 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  Row, 
  Col, 
  Card, 
  Statistic, 
  message, 
  Tag,
  Tooltip,
  InputNumber
} from 'antd';
import { 
  SearchOutlined, 
  ReloadOutlined, 
  EyeOutlined, 
  BarChartOutlined,
  DollarOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { useGetRewards, useGetRewardDetail, useGetRewardsAnalyticsTotal, useGetRewardsAnalyticsTotalRange, useGetRewardsAnalyticsCurrencies } from '@/hooks/earn/rewards/useAdminRewards';
import { CurrencyIcon } from '@/components';
import { useFetchCurrencies } from '@/hooks/currencies';
import moment from 'moment';
import _get from 'lodash/get';
import { formatNumber } from '@/helpers/formatNumber';

const { Option } = Select;
const { RangePicker } = DatePicker;

const RewardsAdmin = () => {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [filters, setFilters] = useState({
    uid: '',
    currency_id: '',
    product_type: '',
    language: 'en',
  });
  const [selectedReward, setSelectedReward] = useState<any>(null);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [isAnalyticsModalVisible, setIsAnalyticsModalVisible] = useState(false);
  const [analyticsUid, setAnalyticsUid] = useState('');
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);
  const [form] = Form.useForm();
  const [analyticsForm] = Form.useForm();

  const { data: currencies } = useFetchCurrencies();
  const { data: rewardsData, isLoading, refetch } = useGetRewards({
    ...filters,
    page,
    limit,
  });

  const { data: rewardDetail, isLoading: isDetailLoading } = useGetRewardDetail(selectedReward?._id || '');
  const { data: totalAnalytics, isLoading: isTotalAnalyticsLoading } = useGetRewardsAnalyticsTotal({ uid: analyticsUid });
  const { data: rangeAnalytics, isLoading: isRangeAnalyticsLoading } = useGetRewardsAnalyticsTotalRange({
    uid: analyticsUid,
    startDate: dateRange?.[0]?.toISOString() || '',
    endDate: dateRange?.[1]?.toISOString() || '',
  });
  const { data: currenciesAnalytics, isLoading: isCurrenciesAnalyticsLoading } = useGetRewardsAnalyticsCurrencies({ uid: analyticsUid });

  const handleSearch = (values: any) => {
    setFilters({
      uid: values.uid || '',
      currency_id: values.currency_id || '',
      product_type: values.product_type || '',
      language: values.language || 'en',
    });
    setPage(1);
  };

  const handleReset = () => {
    form.resetFields();
    setFilters({
      uid: '',
      currency_id: '',
      product_type: '',
      language: 'en',
    });
    setPage(1);
  };

  const handleViewDetail = (record: any) => {
    setSelectedReward(record);
    setIsDetailModalVisible(true);
  };

  const handleShowAnalytics = (uid: string) => {
    setAnalyticsUid(uid);
    setIsAnalyticsModalVisible(true);
  };

  const handleAnalyticsSearch = (values: any) => {
    setAnalyticsUid(values.uid);
    setDateRange(values.dateRange);
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: '_id',
      key: '_id',
      width: 200,
      render: (id: string) => (
        <Tooltip title={id}>
          <span className="text-xs font-mono">{id.substring(0, 8)}...</span>
        </Tooltip>
      ),
    },
    {
      title: 'User ID',
      dataIndex: 'uid',
      key: 'uid',
      width: 120,
      render: (uid: string) => (
        <Tooltip title={uid}>
          <span className="font-mono text-sm">{uid}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Currency',
      dataIndex: 'currency_id',
      key: 'currency_id',
      width: 100,
      render: (currencyId: string) => (
        <div className="flex items-center gap-2">
          <CurrencyIcon currency_id={currencyId} />
          <span className="uppercase font-semibold">{currencyId}</span>
        </div>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      render: (amount: string, record: any) => (
        <div className="text-right">
          <div className="font-semibold">{formatNumber(amount)}</div>
          <div className="text-xs text-gray-500">
            ≈ ${formatNumber(record.usdt_amount)} USDT
          </div>
        </div>
      ),
    },
    {
      title: 'Product Type',
      dataIndex: 'product_type',
      key: 'product_type',
      width: 120,
      render: (type: string) => (
        <Tag color={type === 'flexible' ? 'blue' : 'green'}>
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 150,
      render: (date: string) => moment(date).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: any) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record)}
            size="small"
          />
          <Button
            type="text"
            icon={<BarChartOutlined />}
            onClick={() => handleShowAnalytics(record.uid)}
            size="small"
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Rewards Management</h1>
        
        <Card className="mb-4">
          <Form
            form={form}
            onFinish={handleSearch}
            layout="inline"
            className="flex flex-wrap gap-4"
          >
            <Form.Item name="uid" label="User ID">
              <Input placeholder="Enter user ID" style={{ width: 200 }} />
            </Form.Item>
            
            <Form.Item name="currency_id" label="Currency">
              <Select
                placeholder="Select currency"
                style={{ width: 150 }}
                allowClear
              >
                {currencies?.map((currency) => (
                  <Option key={currency.id} value={currency.id}>
                    <div className="flex items-center gap-2">
                      <CurrencyIcon currency_id={currency.id} />
                      <span>{currency.id.toUpperCase()}</span>
                    </div>
                  </Option>
                ))}
              </Select>
            </Form.Item>
            
            <Form.Item name="product_type" label="Product Type">
              <Select placeholder="Select type" style={{ width: 150 }} allowClear>
                <Option value="flexible">Flexible</Option>
                <Option value="locked">Locked</Option>
              </Select>
            </Form.Item>
            
            <Form.Item name="language" label="Language">
              <Select defaultValue="en" style={{ width: 100 }}>
                <Option value="en">EN</Option>
                <Option value="ko">KO</Option>
                <Option value="ru">RU</Option>
                <Option value="zh">ZH</Option>
              </Select>
            </Form.Item>
            
            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                  Search
                </Button>
                <Button onClick={handleReset}>Reset</Button>
                <Button icon={<ReloadOutlined />} onClick={() => refetch()}>
                  Refresh
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <Statistic
              title="Total Reward Records"
              value={rewardsData?.meta?.total || 0}
            />
          </Card>
          <Card>
            <Statistic
              title="Current Page"
              value={rewardsData?.meta.page || 1}
              suffix={`/ ${rewardsData?.meta.totalPages || 1}`}
            />
          </Card>
          <Card>
            <Statistic
              title="Items Per Page"
              value={rewardsData?.meta.limit || 10}
            />
          </Card>
          <Card>
            <Statistic
              title="Last Updated"
              value={rewardsData?.data[0]?.duration}
            />
          </Card>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={rewardsData?.data}
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: limit,
          total: rewardsData?.meta.total,
          onChange: (page) => setPage(page),
          showSizeChanger: false,
          showQuickJumper: true,
          showTotal: (total, range) => 
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        rowKey="_id"
        scroll={{ x: 1000 }}
        size="small"
      />

      {/* Reward Detail Modal */}
      <Modal
        title="Reward Details"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            Close
          </Button>
        ]}
        width={600}
      >
        {isDetailLoading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="space-y-4">
            <Row gutter={16}>
              <Col span={12}>
                <div className="mb-2">
                  <strong>Reward ID:</strong>
                  <div className="font-mono text-sm text-gray-600">{rewardDetail?._id}</div>
                </div>
              </Col>
              <Col span={12}>
                <div className="mb-2">
                  <strong>Member ID:</strong>
                  <div className="font-mono text-sm text-gray-600">{rewardDetail?.member_id}</div>
                </div>
              </Col>
            </Row>
            
            <Row gutter={16}>
              <Col span={12}>
                <div className="mb-2">
                  <strong>User ID:</strong>
                  <div className="font-mono text-sm text-gray-600">{rewardDetail?.uid}</div>
                </div>
              </Col>
              <Col span={12}>
                <div className="mb-2">
                  <strong>Currency:</strong>
                  <div className="flex items-center gap-2">
                    <CurrencyIcon currency_id={rewardDetail?.currency_id || ''} />
                    <span className="uppercase font-semibold">{rewardDetail?.currency_id}</span>
                  </div>
                </div>
              </Col>
            </Row>
            
            <Row gutter={16}>
              <Col span={12}>
                <div className="mb-2">
                  <strong>Amount:</strong>
                  <div className="text-lg font-semibold">{formatNumber(rewardDetail?.amount || '0')}</div>
                </div>
              </Col>
              <Col span={12}>
                <div className="mb-2">
                  <strong>USDT Amount:</strong>
                  <div className="text-lg font-semibold text-green-600">
                    ${formatNumber(rewardDetail?.usdt_amount || '0')}
                  </div>
                </div>
              </Col>
            </Row>
            
            <Row gutter={16}>
              <Col span={12}>
                <div className="mb-2">
                  <strong>Product Type:</strong>
                  <Tag color={rewardDetail?.product_type === 'flexible' ? 'blue' : 'green'}>
                    {rewardDetail?.product_type}
                  </Tag>
                </div>
              </Col>
              <Col span={12}>
                <div className="mb-2">
                  <strong>Created At:</strong>
                  <div className="text-sm text-gray-600">
                    {moment(rewardDetail?.created_at).format('YYYY-MM-DD HH:mm:ss')}
                  </div>
                </div>
              </Col>
            </Row>
            
            <div className="mb-2">
              <strong>Updated At:</strong>
              <div className="text-sm text-gray-600">
                {moment(rewardDetail?.updated_at).format('YYYY-MM-DD HH:mm:ss')}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Analytics Modal */}
      <Modal
        title="User Rewards Analytics"
        open={isAnalyticsModalVisible}
        onCancel={() => setIsAnalyticsModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsAnalyticsModalVisible(false)}>
            Close
          </Button>
        ]}
        width={800}
      >
        <Form
          form={analyticsForm}
          onFinish={handleAnalyticsSearch}
          layout="inline"
          className="mb-4"
        >
          <Form.Item
            name="uid"
            label="User ID"
          >
            <Input value={analyticsUid} placeholder="Enter user ID" style={{ width: 200 }} />
          </Form.Item>
          
          <Form.Item name="dateRange" label="Date Range">
            <RangePicker />
          </Form.Item>
          
          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
              Analyze
            </Button>
          </Form.Item>
        </Form>

        {analyticsUid && (
          <div className="space-y-4">
            <Row gutter={16}>
              <Col span={8}>
                <Card>
                  <Statistic
                    title="Total Rewards (All Time)"
                    value={totalAnalytics?.totalAmount || 0}
                    prefix={<DollarOutlined />}
                    precision={2}
                    loading={isTotalAnalyticsLoading}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card>
                  <Statistic
                    title="Total Rewards (Date Range)"
                    value={rangeAnalytics?.totalAmount || 0}
                    prefix={<DollarOutlined />}
                    precision={2}
                    loading={isRangeAnalyticsLoading}
                  />
                </Card>
              </Col>
              {/* <Col span={8}>
                <Card>
                  <Statistic
                    title="Currencies Count"
                    value={currenciesAnalytics?.length || 0}
                    prefix={<BarChartOutlined />}
                    loading={isCurrenciesAnalyticsLoading}
                  />
                </Card>
              </Col> */}
            </Row>

            {/* {currenciesAnalytics && currenciesAnalytics.length > 0 && (
              <Card title="User Currencies">
                <div className="flex flex-wrap gap-2">
                  {currenciesAnalytics.map((currency, index) => (
                    <Tag key={index} color="blue">
                      {currency._id.toUpperCase()}
                    </Tag>
                  ))}
                </div>
              </Card>
            )} */}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RewardsAdmin;
