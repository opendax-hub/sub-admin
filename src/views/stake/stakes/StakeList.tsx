import { 
  Button, 
  Input, 
  Modal, 
  Table, 
  Tag, 
  Space, 
  Select, 
  DatePicker, 
  Card, 
  Statistic,
  Row,
  Col,
  Tooltip,
  message
} from 'antd';
import { 
  useMemo, 
  useState 
} from 'react';
import {
  useAdminStakes,
  AdminStake,
} from '@/hooks/stake/admin/stakes';
import { 
  SearchOutlined, 
  EyeOutlined, 
  DollarOutlined,
  CalendarOutlined,
  UserOutlined,
  BankOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import moment from 'moment';

const { Option } = Select;
const { RangePicker } = DatePicker;

const StakeList = () => {
  const [limit, setLimit] = useState(50);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currencyFilter, setCurrencyFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);
  const [selectedStake, setSelectedStake] = useState<AdminStake | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [adjustStakeId, setAdjustStakeId] = useState<string | null>(null);
  const [adjustAmount, setAdjustAmount] = useState<string>('');
  const [adjustNotes, setAdjustNotes] = useState<string>('');
  const [redeemStakeId, setRedeemStakeId] = useState<string | null>(null);
  const [redeemAmount, setRedeemAmount] = useState<string>('');
  const [redeemNotes, setRedeemNotes] = useState<string>('');

  const { data, isLoading, refetch } = useAdminStakes(limit);
  // Debug logging
  console.log('StakeList - data:', data);
  console.log('StakeList - isLoading:', isLoading);

  // Filter and search data
  const filteredData = useMemo(() => {
    if (!data) {
      console.log('StakeList - No data available');
      return [];
    }
    
    console.log('StakeList - Raw data length:', data.length);
    
    const filtered = data.filter((stake: any) => {
      const matchesSearch = !searchText || 
        stake.uid?.toLowerCase().includes(searchText.toLowerCase()) ||
        stake.id?.toString().includes(searchText) ||
        stake.productId?.toString().includes(searchText);
      
      const matchesStatus = statusFilter === 'all' || stake.status === statusFilter;
      const matchesCurrency = currencyFilter === 'all' || stake.currencyId === currencyFilter;
      
      const matchesDate = !dateRange || (
        moment(stake.createdAt).isAfter(dateRange[0]) && 
        moment(stake.createdAt).isBefore(dateRange[1])
      );
      
      return matchesSearch && matchesStatus && matchesCurrency && matchesDate;
    });
    
    console.log('StakeList - Filtered data length:', filtered.length);
    return filtered;
  }, [data, searchText, statusFilter, currencyFilter, dateRange]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (!data) return { total: 0, totalAmount: 0, activeStakes: 0, redeemedStakes: 0 };
    
    const total = data.length;
    const totalAmount = data.reduce((sum: number, stake: any) => 
      sum + parseFloat(stake.amount || 0), 0
    );
    const activeStakes = data.filter((stake: any) => stake.status === 'staked').length;
    const redeemedStakes = data.filter((stake: any) => stake.status === 'redeemed').length;
    
    return { total, totalAmount, activeStakes, redeemedStakes };
  }, [data]);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'orange',
      staked: 'green',
      redeemed: 'purple',
      canceled: 'red',
    };
    return colors[status] || 'default';
  };

  const formatAmount = (amount: string, currency: string) => {
    const num = parseFloat(amount);
    // Format with appropriate decimal places based on currency
    const decimals = currency.toLowerCase() === 'btc' ? 8 : 2;
    return `${num.toLocaleString(undefined, { 
      minimumFractionDigits: 0, 
      maximumFractionDigits: decimals 
    })} ${currency.toUpperCase()}`;
  };

  const formatAPR = (apr: string) => {
    const aprValue = parseFloat(apr);
    // Convert decimal to percentage (e.g., 0.12 -> 12%)
    return `${aprValue.toFixed(2)}%`;
  };

  const columns = useMemo(
    () => [
      {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
        width: 80,
        sorter: (a: any, b: any) => parseInt(a.id) - parseInt(b.id),
      },
      {
        title: 'User UID',
        dataIndex: 'uid',
        key: 'uid',
        width: 120,
        ellipsis: true,
        render: (uid: string) => (
          <Tooltip title={uid}>
            <span className="font-mono text-xs">{uid}</span>
          </Tooltip>
        ),
      },
      {
        title: 'Product ID',
        dataIndex: 'productId',
        key: 'productId',
        width: 100,
        render: (productId: string) => (
          <span className="font-mono text-sm">{productId}</span>
        ),
      },
      {
        title: 'Amount',
        dataIndex: 'amount',
        key: 'amount',
        width: 120,
        sorter: (a: any, b: any) => parseFloat(a.amount) - parseFloat(b.amount),
        render: (amount: string, record: any) => (
          <div>
            <div className="font-medium">{formatAmount(amount, record.currencyId)}</div>
            {record.amount_current && (
              <div className="text-xs text-gray-500">
                Current: {formatAmount(record.amount_current, record.currencyId)}
              </div>
            )}
          </div>
        ),
      },
      {
        title: 'APR',
        dataIndex: 'aprBase',
        key: 'aprBase',
        width: 80,
        render: (apr: string) => (
          <span className="text-green-600 font-medium">{formatAPR(apr)}</span>
        ),
      },
      {
        title: 'Lock Period',
        dataIndex: 'lockDays',
        key: 'lockDays',
        width: 100,
        render: (days: number) => `${days} days`,
      },
      {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        width: 100,
        filters: [
          { text: 'Pending', value: 'pending' },
          { text: 'Staked', value: 'staked' },
          { text: 'Redeemed', value: 'redeemed' },
          { text: 'Canceled', value: 'canceled' },
        ],
        onFilter: (value: any, record: any) => record.status === value,
        render: (status: string) => (
          <Tag color={getStatusColor(status)} className="capitalize">
            {status}
          </Tag>
        ),
      },
      {
        title: 'Started At',
        dataIndex: 'startedAt',
        key: 'startedAt',
        width: 120,
        sorter: (a: any, b: any) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime(),
        render: (date: string) => dayjs(date).format('MMM DD, YYYY'),
      },
      {
        title: 'Unlock At',
        dataIndex: 'unlockAt',
        key: 'unlockAt',
        width: 120,
        sorter: (a: any, b: any) => new Date(a.unlockAt).getTime() - new Date(b.unlockAt).getTime(),
        render: (date: string, record: any) => {
          const unlockDate = dayjs(date);
          const isOverdue = unlockDate.isBefore(dayjs()) && record.status !== 'redeemed';
          return (
            <span className={isOverdue ? 'text-red-500' : ''}>
              {unlockDate.format('MMM DD, YYYY')}
            </span>
          );
        },
      },
      {
        title: 'Actions',
        key: 'actions',
        width: 150,
        fixed: 'right' as const,
        render: (_: unknown, record: AdminStake) => (
          <Space size="small">
            <Tooltip title="View Details">
              <Button
                size="small"
                icon={<EyeOutlined />}
                onClick={() => {
                  setSelectedStake(record);
                  setDetailModalVisible(true);
                }}
              />
            </Tooltip>
          </Space>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Stake Management</h2>
        <Button 
          type="primary" 
          icon={<SearchOutlined />}
          onClick={() => refetch()}
          loading={isLoading}
        >
          Refresh
        </Button>
      </div>

      {/* Statistics Cards */}
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Stakes"
              value={stats.total}
              prefix={<BankOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Amount"
              value={stats.totalAmount}
              precision={2}
              prefix={<DollarOutlined />}
              formatter={(value) => value?.toLocaleString(undefined, { 
                minimumFractionDigits: 0, 
                maximumFractionDigits: 2 
              })}
              suffix="USD"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Active Stakes"
              value={stats.activeStakes}
              valueStyle={{ color: '#3f8600' }}
              prefix={<CalendarOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Redeemed Stakes"
              value={stats.redeemedStakes}
              valueStyle={{ color: '#1890ff' }}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-64">
            <Input
              placeholder="Search by UID, ID, or Product ID"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </div>
          <Select
            placeholder="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 120 }}
          >
            <Option value="all">All Status</Option>
            <Option value="pending">Pending</Option>
            <Option value="staked">Staked</Option>
            <Option value="redeemed">Redeemed</Option>
            <Option value="canceled">Canceled</Option>
          </Select>
          <Select
            placeholder="Currency"
            value={currencyFilter}
            onChange={setCurrencyFilter}
            style={{ width: 120 }}
          >
            <Option value="all">All Currency</Option>
            <Option value="usdt">USDT</Option>
            <Option value="btc">BTC</Option>
            <Option value="eth">ETH</Option>
          </Select>
          <RangePicker
            placeholder={['Start Date', 'End Date']}
            value={dateRange}
            onChange={(dates) => setDateRange(dates as [moment.Moment, moment.Moment] | null)}
          />
          <Select
            placeholder="Limit"
            value={limit}
            onChange={setLimit}
            style={{ width: 100 }}
          >
            <Option value={25}>25</Option>
            <Option value={50}>50</Option>
            <Option value={100}>100</Option>
            <Option value={200}>200</Option>
          </Select>
        </div>
      </Card>

      {/* Table */}
      <Card>
      <Table
        rowKey={(r) => String(r.id)}
          dataSource={filteredData}
        columns={columns as any}
        loading={isLoading}
          scroll={{ x: 1200 }}
          pagination={{
            total: filteredData.length,
            pageSize: 20,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} stakes`,
          }}
        />
      </Card>

      {/* Stake Detail Modal */}
      <Modal
        title="Stake Details"
        open={detailModalVisible}
        onCancel={() => {
          setDetailModalVisible(false);
          setSelectedStake(null);
        }}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Close
          </Button>,
        ]}
        width={800}
      >
        {selectedStake && (
          <div className="space-y-4">
            <Row gutter={16}>
              <Col span={12}>
                <div className="space-y-2">
                  <div><strong>Stake ID:</strong> {selectedStake.id}</div>
                  <div><strong>User UID:</strong> {selectedStake.uid}</div>
                  <div><strong>Member ID:</strong> {selectedStake.memberId}</div>
                  <div><strong>Product:</strong> {selectedStake.productId}</div>
                </div>
              </Col>
              <Col span={12}>
                <div className="space-y-2">
                  <div><strong>Amount:</strong> {formatAmount(selectedStake.amount, selectedStake.currencyId)}</div>
                  <div><strong>APR:</strong> {formatAPR(selectedStake.aprBase)}</div>
                  <div><strong>Lock Period:</strong> {selectedStake.lockDays} days</div>
                  <div><strong>Status:</strong> 
                    <Tag color={getStatusColor(selectedStake.status)} className="ml-2">
                      {selectedStake.status}
                    </Tag>
                  </div>
                </div>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <div className="space-y-2">
                  <div><strong>Started At:</strong> {dayjs(selectedStake.startedAt).format('YYYY-MM-DD HH:mm:ss')}</div>
                  <div><strong>Unlock At:</strong> {dayjs(selectedStake.unlockAt).format('YYYY-MM-DD HH:mm:ss')}</div>
                </div>
              </Col>
              <Col span={12}>
                <div className="space-y-2">
                  <div><strong>Created At:</strong> {dayjs(selectedStake.createdAt).format('YYYY-MM-DD HH:mm:ss')}</div>
                  <div><strong>Updated At:</strong> {dayjs(selectedStake.updatedAt).format('YYYY-MM-DD HH:mm:ss')}</div>
                </div>
              </Col>
            </Row>
            {selectedStake.product && (
              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2">Product Details</h4>
                <Row gutter={16}>
                  <Col span={12}>
                    <div className="space-y-1">
                      <div><strong>Code:</strong> {selectedStake.product.code}</div>
                      <div><strong>Kind:</strong> {selectedStake.product.kind}</div>
                      <div><strong>Pool Size:</strong> {selectedStake.product.poolSize.toLocaleString()}</div>
                    </div>
                  </Col>
                  <Col span={12}>
                    <div className="space-y-1">
                      <div><strong>Min Amount:</strong> {selectedStake.product.minAmount}</div>
                      <div><strong>Max Amount:</strong> {selectedStake.product.maxAmount}</div>
                      <div><strong>Status:</strong> 
                        <Tag color={selectedStake.product.status === 'active' ? 'green' : 'red'} className="ml-2">
                          {selectedStake.product.status}
                        </Tag>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StakeList;


