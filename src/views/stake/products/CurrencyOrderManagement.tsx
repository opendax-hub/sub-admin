import { 
  Button, 
  Card, 
  Space, 
  message, 
  Modal, 
  Typography,
  Row,
  Col,
  Statistic,
  Tag,
  Tooltip,
  Alert
} from 'antd';
import { 
  useMemo, 
  useState, 
  useCallback 
} from 'react';
import { 
  DragOutlined, 
  SaveOutlined, 
  ReloadOutlined,
  InfoCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons';
import DraggableTable from './components/DraggableTable';
import { useAdminProducts, useUpdateAdminProduct, AdminProduct } from '@/hooks/stake/admin/products';
import { useFetchCurrencies } from '@/hooks/currencies/list/useFetchCurrencies';

const { Title, Text } = Typography;

interface CurrencyWithOrder {
  id: string;
  name: string;
  icon_url: string;
  tablePosition: number;
  originalPosition: number;
  isChanged: boolean;
  products: AdminProduct[];
}

const CurrencyOrderManagement = () => {
  const { data: stakeProducts, isLoading, refetch } = useAdminProducts();
  const { data: allCurrencies } = useFetchCurrencies();
  const { mutate: updateProduct } = useUpdateAdminProduct();
  
  const [currenciesWithOrder, setCurrenciesWithOrder] = useState<CurrencyWithOrder[]>([]);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);

  // Initialize currencies with order tracking - focus on stake-relevant currencies
  useMemo(() => {
    if (stakeProducts && allCurrencies) {
      // Get unique currencies from stake products
      const uniqueCurrencies = Array.from(
        new Set(stakeProducts.map(product => product.currencyId))
      );
      
      const currenciesWithOrderData = uniqueCurrencies
        .map(currencyId => {
          const currency = allCurrencies.find(c => c.id === currencyId);
          const products = stakeProducts.filter(p => p.currencyId === currencyId);
          const tablePosition = products[0]?.tablePosition || 0;

          return {
            id: currencyId,
            name: currency?.name || currencyId,
            icon_url: currency?.icon_url || '',
            tablePosition,
            originalPosition: tablePosition,
            isChanged: false,
            products
          };
        })
        .sort((a, b) => a.tablePosition - b.tablePosition);
      
      setCurrenciesWithOrder(currenciesWithOrderData);
    }
  }, [stakeProducts, allCurrencies]);

  // Calculate statistics focused on stake products
  const stats = useMemo(() => {
    const totalStakeCurrencies = currenciesWithOrder.length;
    const changedCurrencies = currenciesWithOrder.filter(c => c.isChanged).length;
    const totalProducts = currenciesWithOrder.reduce((sum, c) => sum + c.products.length, 0);
    
    return {
      totalStakeCurrencies,
      changedCurrencies,
      totalProducts
    };
  }, [currenciesWithOrder]);

  // Handle drag end
  const handleDragEnd = useCallback((result: { source: { index: number }; destination: { index: number } }) => {
    if (result.source.index === result.destination.index) return;

    const items = Array.from(currenciesWithOrder);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update positions and mark as changed
    const updatedItems = items.map((item, index) => ({
      ...item,
      tablePosition: index + 1,
      isChanged: item.originalPosition !== index + 1
    }));

    setCurrenciesWithOrder(updatedItems);
    setHasChanges(updatedItems.some(item => item.isChanged));
  }, [currenciesWithOrder]);

  // Move currency up
  const moveUp = useCallback((index: number) => {
    if (index === 0) return;
    
    const items = [...currenciesWithOrder];
    [items[index], items[index - 1]] = [items[index - 1], items[index]];
    
    const updatedItems = items.map((item, idx) => ({
      ...item,
      tablePosition: idx + 1,
      isChanged: item.originalPosition !== idx + 1
    }));

    setCurrenciesWithOrder(updatedItems);
    setHasChanges(updatedItems.some(item => item.isChanged));
  }, [currenciesWithOrder]);

  // Move currency down
  const moveDown = useCallback((index: number) => {
    if (index === currenciesWithOrder.length - 1) return;
    
    const items = [...currenciesWithOrder];
    [items[index], items[index + 1]] = [items[index + 1], items[index]];
    
    const updatedItems = items.map((item, idx) => ({
      ...item,
      tablePosition: idx + 1,
      isChanged: item.originalPosition !== idx + 1
    }));

    setCurrenciesWithOrder(updatedItems);
    setHasChanges(updatedItems.some(item => item.isChanged));
  }, [currenciesWithOrder]);

  // Reset to original order
  const handleReset = useCallback(() => {
    const originalOrder = currenciesWithOrder
      .sort((a, b) => a.originalPosition - b.originalPosition)
      .map((item, index) => ({
        ...item,
        tablePosition: index + 1,
        isChanged: false
      }));
    
    setCurrenciesWithOrder(originalOrder);
    setHasChanges(false);
    message.info('Order reset to original');
  }, [currenciesWithOrder]);

  // Save changes
  const handleSave = useCallback(async () => {
    setSaveLoading(true);
    try {
      // Update table positions for all products
      const updatePromises = currenciesWithOrder.flatMap(currency => 
        currency.products.map(product => 
          updateProduct({
            id: product.id,
            body: { tablePosition: currency.tablePosition }
          })
        )
      );

      await Promise.all(updatePromises);
      
      // Update original positions to current positions
      const updatedCurrencies = currenciesWithOrder.map(item => ({
        ...item,
        originalPosition: item.tablePosition,
        isChanged: false
      }));
      
      setCurrenciesWithOrder(updatedCurrencies);
      setHasChanges(false);
      message.success('Currency order saved successfully');
    } catch (error) {
      message.error('Failed to save currency order');
    } finally {
      setSaveLoading(false);
      setConfirmModalVisible(false);
    }
  }, [currenciesWithOrder, updateProduct]);

  const columns = [
    {
      title: 'Order',
      dataIndex: 'tablePosition',
      key: 'tablePosition',
      width: 80,
      render: (position: number, record: CurrencyWithOrder) => (
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-semibold">#{position}</span>
          {record.isChanged && (
            <Tag color="orange" >Changed</Tag>
          )}
        </div>
      ),
    },
    {
      title: 'Currency',
      key: 'currency',
      render: (_: unknown, record: CurrencyWithOrder) => (
        <div className="flex items-center gap-3">
          <img
            src={record.icon_url}
            alt={record.id}
            className="w-8 h-8 rounded-full"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div>
            <div className="font-semibold text-lg">{record.id.toUpperCase()}</div>
            <div className="text-sm text-gray-500">{record.name}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Products',
      key: 'products',
      width: 100,
      render: (_: unknown, record: CurrencyWithOrder) => (
        <div className="text-center">
          <div className="font-semibold text-lg">{record.products.length}</div>
          <div className="text-xs text-gray-500">stake products</div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: CurrencyWithOrder, index: number) => (
        <Space size="small">
          <Tooltip title="Move Up">
            <Button
              size="small"
              icon={<ArrowUpOutlined />}
              disabled={index === 0}
              onClick={() => moveUp(index)}
            />
          </Tooltip>
          <Tooltip title="Move Down">
            <Button
              size="small"
              icon={<ArrowDownOutlined />}
              disabled={index === currenciesWithOrder.length - 1}
              onClick={() => moveDown(index)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <Title level={2} className="mb-2">Stake Product Currency Order</Title>
          <Text type="secondary">
            Manage the display order of currencies in stake products. This order affects how currencies appear in the stake product creation and selection interface.
          </Text>
        </div>
        <Space>
          <Button 
            icon={<ReloadOutlined />}
            onClick={() => refetch()}
            loading={isLoading}
          >
            Refresh
          </Button>
          <Button 
            onClick={handleReset}
            disabled={!hasChanges}
          >
            Reset
          </Button>
          <Button 
            type="primary"
            icon={<SaveOutlined />}
            onClick={() => setConfirmModalVisible(true)}
            disabled={!hasChanges}
            loading={saveLoading}
          >
            Save Changes
          </Button>
        </Space>
      </div>

      {/* Statistics */}
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Stake Currencies"
              value={stats.totalStakeCurrencies}
              prefix={<DragOutlined />}
              suffix="currencies"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Order Changes"
              value={stats.changedCurrencies}
              valueStyle={{ color: stats.changedCurrencies > 0 ? '#faad14' : undefined }}
              suffix="pending"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Products"
              value={stats.totalProducts}
              valueStyle={{ color: '#1890ff' }}
              suffix="products"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Save Status"
              value={hasChanges ? 'Unsaved' : 'Saved'}
              valueStyle={{ 
                color: hasChanges ? '#faad14' : '#52c41a',
                fontSize: '16px'
              }}
            />
          </Card>
        </Col>
      </Row>

      {/* Draggable Table */}
      <Card>
        <DraggableTable
          dataSource={currenciesWithOrder}
          columns={columns}
          onDragEnd={handleDragEnd}
          loading={isLoading}
          rowKey="id"
        />
      </Card>

      {/* Save Confirmation Modal */}
      <Modal
        title="Save Stake Product Currency Order"
        open={confirmModalVisible}
        onOk={handleSave}
        onCancel={() => setConfirmModalVisible(false)}
        confirmLoading={saveLoading}
        okText="Save Order Changes"
        cancelText="Cancel"
        width={600}
      >
        <div className="space-y-4">
          <p>Are you sure you want to save the new currency order for stake products?</p>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <Text strong className="text-blue-800">This will affect:</Text>
            <ul className="mt-2 space-y-1 text-sm text-blue-700">
              <li>• Currency order in stake product creation forms</li>
              <li>• Currency selection dropdowns in stake products</li>
              <li>• Display order in all stake product interfaces</li>
            </ul>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <Text strong>Currency position changes:</Text>
            <ul className="mt-2 space-y-1">
              {currenciesWithOrder
                .filter(c => c.isChanged)
                .map(currency => (
                  <li key={currency.id} className="text-sm">
                    <span className="font-medium">{currency.id.toUpperCase()}</span>: Position {currency.originalPosition} → {currency.tablePosition}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CurrencyOrderManagement;
