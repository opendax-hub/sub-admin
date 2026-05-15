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
  Descriptions,
  Badge
} from 'antd';
import { 
  useMemo, 
  useState 
} from 'react';
import {
  useAdminEvents,
  StakeEvent,
} from '@/hooks/stake/admin/events';
import { 
  SearchOutlined, 
  EyeOutlined, 
  DollarOutlined,
  BankOutlined,
  HistoryOutlined,
  TrophyOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import moment from 'moment';

const { Option } = Select;
const { RangePicker } = DatePicker;

const StakeEventsList = () => {
  const [limit] = useState(100);
  const [searchText, setSearchText] = useState('');
  const [eventTypeFilter, setEventTypeFilter] = useState<string>('all');
  const [currencyFilter, setCurrencyFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<StakeEvent | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);

  const { data, isLoading, refetch } = useAdminEvents(limit);

  // Filter and search data
  const filteredData = useMemo(() => {
    if (!data) return [];
    
    return data.filter((event) => {
      const matchesSearch = 
        event.id.toLowerCase().includes(searchText.toLowerCase()) ||
        event.stakeId.toLowerCase().includes(searchText.toLowerCase()) ||
        event.uid.toLowerCase().includes(searchText.toLowerCase()) ||
        event.memberId.toLowerCase().includes(searchText.toLowerCase());
      
      const matchesEventType = eventTypeFilter === 'all' || event.eventType === eventTypeFilter;
      const matchesCurrency = currencyFilter === 'all' || event.currencyId === currencyFilter;
      
      const matchesDateRange = !dateRange || (
        dayjs(event.effectiveAt).isAfter(dayjs(dateRange[0].toISOString())) && 
        dayjs(event.effectiveAt).isBefore(dayjs(dateRange[1].toISOString()))
      );
      
      return matchesSearch && matchesEventType && matchesCurrency && matchesDateRange;
    });
  }, [data, searchText, eventTypeFilter, currencyFilter, dateRange]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (!filteredData.length) return { totalEvents: 0, totalVolume: 0, eventTypes: {} };
    
    const totalVolume = filteredData.reduce((sum, event) => sum + parseFloat(event.amount), 0);
    const eventTypes = filteredData.reduce((acc, event) => {
      acc[event.eventType] = (acc[event.eventType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return {
      totalEvents: filteredData.length,
      totalVolume,
      eventTypes
    };
  }, [filteredData]);

  const getEventTypeColor = (eventType: string) => {
    switch (eventType) {
      case 'deposit':
        return 'blue';
      case 'stake_confirmed':
        return 'green';
      case 'reward_accrued':
        return 'gold';
      case 'reward_claimed':
        return 'purple';
      case 'redeem':
        return 'red';
      case 'adjustment':
        return 'orange';
      default:
        return 'default';
    }
  };

  const getEventTypeIcon = (eventType: string) => {
    switch (eventType) {
      case 'deposit':
        return <ArrowDownOutlined />;
      case 'stake_confirmed':
        return <TrophyOutlined />;
      case 'reward_accrued':
        return <DollarOutlined />;
      case 'reward_claimed':
        return <BankOutlined />;
      case 'redeem':
        return <ArrowUpOutlined />;
      case 'adjustment':
        return <HistoryOutlined />;
      default:
        return <HistoryOutlined />;
    }
  };

  const formatEventType = (eventType: string) => {
    const typeMap = {
      'deposit': 'Deposit',
      'stake_confirmed': 'Stake Confirmed',
      'reward_accrued': 'Reward Accrued',
      'reward_claimed': 'Reward Claimed',
      'redeem': 'Redeemed',
      'adjustment': 'Manual Adjustment'
    };
    return typeMap[eventType as keyof typeof typeMap] || eventType;
  };

  const columns = useMemo(
    () => [
      {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
        width: 80,
        fixed: 'left' as const,
        render: (id: string) => (
          <span className="font-mono text-xs">{id}</span>
        ),
      },
      {
        title: 'Event Type',
        dataIndex: 'eventType',
        key: 'eventType',
        width: 150,
        render: (eventType: string) => (
          <Tag 
            color={getEventTypeColor(eventType)} 
            icon={getEventTypeIcon(eventType)}
          >
            {formatEventType(eventType)}
          </Tag>
        ),
      },
      {
        title: 'Amount',
        dataIndex: 'amount',
        key: 'amount',
        width: 120,
        render: (amount: string, record: StakeEvent) => (
          <div className="text-right">
            <div className="font-semibold">
              {parseFloat(amount).toFixed(6)}
            </div>
            <div className="text-xs text-gray-500 uppercase">
              {record.currencyId}
            </div>
          </div>
        ),
      },
      {
        title: 'User',
        key: 'user',
        width: 120,
        render: (_: unknown, record: StakeEvent) => (
          <div>
            <div className="font-mono text-xs">UID: {record.uid}</div>
            <div className="text-xs text-gray-500">Member ID: {record.memberId}</div>
          </div>
        ),
      },
      {
        title: 'Stake ID',
        dataIndex: 'stakeId',
        key: 'stakeId',
        width: 100,
        render: (stakeId: string) => (
          <span className="font-mono text-xs">{stakeId}</span>
        ),
      },
      {
        title: 'Product',
        key: 'product',
        width: 120,
        render: (_: unknown, record: StakeEvent) => (
          <div>
            <div className="font-semibold">Product ID: {record.productId || 'N/A'}</div>
            <div className="text-xs text-gray-500">
                <ul>
                    <li>Lock Days: {record.product ? `${record.product.lockDays} days` : 'N/A'}</li>
                    <li>APR: {record.product ? `${parseFloat(record.product.aprBase).toFixed(2)}%` : 'N/A'}</li>
                </ul>
            </div>
          </div>
        ),
      },
      {
        title: 'Effective At',
        dataIndex: 'effectiveAt',
        key: 'effectiveAt',
        width: 150,
        render: (date: string) => (
          <div>
            <div>{dayjs(date).format('MMM DD, YYYY')}</div>
            <div className="text-xs text-gray-500">
              {dayjs(date).format('HH:mm:ss')}
            </div>
          </div>
        ),
      },
      {
        title: 'Actions',
        key: 'actions',
        width: 80,
        fixed: 'right' as const,
        render: (_: unknown, record: StakeEvent) => (
          <Space size="small">
            <Tooltip title="View Details">
              <Button
                size="small"
                icon={<EyeOutlined />}
                onClick={() => {
                  setSelectedEvent(record);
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
        <h2 className="text-2xl font-bold text-gray-900">Stake Events Management</h2>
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
              title="Total Events"
              value={stats.totalEvents}
              prefix={<HistoryOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Volume"
              value={stats.totalVolume}
              precision={6}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Confirmed Stakes"
              value={stats.eventTypes.stake_confirmed || 0}
              prefix={<TrophyOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Rewards Accrued"
              value={stats.eventTypes.reward_accrued || 0}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Search</label>
            <Input
              placeholder="Search by ID, UID, or Member ID"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              prefix={<SearchOutlined />}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Event Type</label>
            <Select
              value={eventTypeFilter}
              onChange={setEventTypeFilter}
              className="w-full"
            >
              <Option value="all">All Types</Option>
              <Option value="deposit">Deposit</Option>
              <Option value="stake_confirmed">Stake Confirmed</Option>
              <Option value="reward_accrued">Reward Accrued</Option>
              <Option value="reward_claimed">Reward Claimed</Option>
              <Option value="redeem">Redeemed</Option>
              <Option value="adjustment">Manual Adjustment</Option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Currency</label>
            <Select
              value={currencyFilter}
              onChange={setCurrencyFilter}
              className="w-full"
            >
              <Option value="all">All Currencies</Option>
              <Option value="usdt">USDT</Option>
              <Option value="btc">BTC</Option>
              <Option value="eth">ETH</Option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date Range</label>
            <RangePicker
              value={dateRange}
              onChange={(dates) => setDateRange(dates as [moment.Moment, moment.Moment] | null)}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Events Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          loading={isLoading}
          scroll={{ x: 1200 }}
          pagination={{
            pageSize: 20,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} events`,
          }}
        />
      </Card>

      {/* Event Detail Modal */}
      <Modal
        title="Event Details"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedEvent && (
          <div className="space-y-4">
            <Descriptions bordered column={2}>
              <Descriptions.Item label="Event ID" span={2}>
                <span className="font-mono">{selectedEvent.id}</span>
              </Descriptions.Item>
              <Descriptions.Item label="Event Type">
                <Tag color={getEventTypeColor(selectedEvent.eventType)}>
                  {formatEventType(selectedEvent.eventType)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Amount">
                <span className="font-semibold">
                  {parseFloat(selectedEvent.amount).toFixed(6)} {selectedEvent.currencyId.toUpperCase()}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label="Stake ID">
                <span className="font-mono">{selectedEvent.stakeId}</span>
              </Descriptions.Item>
              <Descriptions.Item label="User UID">
                <span className="font-mono">{selectedEvent.uid}</span>
              </Descriptions.Item>
              <Descriptions.Item label="Member ID">
                <span className="font-mono">{selectedEvent.memberId}</span>
              </Descriptions.Item>
              <Descriptions.Item label="Effective At">
                {dayjs(selectedEvent.effectiveAt).format('YYYY-MM-DD HH:mm:ss')}
              </Descriptions.Item>
              <Descriptions.Item label="Created At">
                {dayjs(selectedEvent.createdAt).format('YYYY-MM-DD HH:mm:ss')}
              </Descriptions.Item>
              <Descriptions.Item label="Idempotency Key" span={2}>
                <span className="font-mono text-xs">{selectedEvent.idempotencyKey}</span>
              </Descriptions.Item>
              {selectedEvent.notes && (
                <Descriptions.Item label="Notes" span={2}>
                  {selectedEvent.notes}
                </Descriptions.Item>
              )}
            </Descriptions>

            {selectedEvent.product && (
              <div className="mt-6">
                <h4 className="font-semibold mb-2">Associated Product</h4>
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="Product Code">
                    {selectedEvent.product.code}
                  </Descriptions.Item>
                  <Descriptions.Item label="Lock Days">
                    {selectedEvent.product.lockDays} days
                  </Descriptions.Item>
                  <Descriptions.Item label="APR">
                    {parseFloat(selectedEvent.product.aprBase).toFixed(2)}%
                  </Descriptions.Item>
                  <Descriptions.Item label="Status">
                    <Badge 
                      status={selectedEvent.product.status === 'active' ? 'success' : 'default'}
                      text={selectedEvent.product.status}
                    />
                  </Descriptions.Item>
                </Descriptions>
              </div>
            )}

            {selectedEvent.stake && (
              <div className="mt-6">
                <h4 className="font-semibold mb-2">Associated Stake</h4>
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="Stake Status">
                    <Badge 
                      status={selectedEvent.stake.status === 'staked' ? 'success' : 'default'}
                      text={selectedEvent.stake.status}
                    />
                  </Descriptions.Item>
                  <Descriptions.Item label="Stake Amount">
                    {parseFloat(selectedEvent.stake.amount).toFixed(6)} {selectedEvent.stake.currencyId.toUpperCase()}
                  </Descriptions.Item>
                  <Descriptions.Item label="Started At">
                    {dayjs(selectedEvent.stake.startedAt).format('YYYY-MM-DD HH:mm:ss')}
                  </Descriptions.Item>
                  <Descriptions.Item label="Unlock At">
                    {dayjs(selectedEvent.stake.unlockAt).format('YYYY-MM-DD HH:mm:ss')}
                  </Descriptions.Item>
                </Descriptions>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StakeEventsList;
