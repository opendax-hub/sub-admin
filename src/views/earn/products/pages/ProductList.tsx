import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, InputNumber, Select, message, Dropdown, Row, Col } from 'antd';
import { useGetProducts, useCreateProduct, useUpdateProductStatus, useUpdateProductRate, useUpdateProductMinAmount, useUpdateHostUid } from '@/hooks/earn/products/useAdminProducts';
import { IProduct } from '@/hooks/earn/products/types';
import { CurrencyIcon } from '@/components';
import { PlusOutlined, MoreOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { APP_BASE_URL } from '@/constants';
import { useFetchCurrencies } from '@/hooks/currencies';
import _get from 'lodash/get';

const { Option } = Select;

type ProductStatus = 'active' | 'inactive' | 'coming_soon';

const ProductList = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const { data: currencies } = useFetchCurrencies();
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
  const [isUpdateMinAmountModalVisible, setIsUpdateMinAmountModalVisible] = useState(false);
  const [isUpdateHostUidModalVisible, setIsUpdateHostUidModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);
  const [form] = Form.useForm();
  const [updateForm] = Form.useForm();
  const [updateMinAmountForm] = Form.useForm();
  const [updateHostUidForm] = Form.useForm();

  const { data: productsData, isLoading, refetch } = useGetProducts(page, limit);
  const createProduct = useCreateProduct();
  const updateProductStatus = useUpdateProductStatus();
  const updateProductRate = useUpdateProductRate();
  const updateProductMinAmount = useUpdateProductMinAmount();
  const updateHostUid = useUpdateHostUid();

  const handleCreateProduct = async (values: any) => {
    try {
      await createProduct.mutateAsync(values);
      message.success('Product created successfully');
      setIsCreateModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error(_get(error, 'message', 'Failed to create product'));
    }
  };

  const handleUpdateStatus = async (id: string, status: ProductStatus) => {
    try {
      await updateProductStatus.mutateAsync({ id, data: { status } });
      message.success('Product status updated successfully');
    } catch (error) {
      message.error('Failed to update product status');
    }
  };

  const handleUpdateRate = async (values: any) => {
    if (!selectedProduct) return;
    try {
      await updateProductRate.mutateAsync({
        id: selectedProduct.id,
        data: { annualRate: values.annualRate },
      });
      message.success('Product rate updated successfully');
      setIsUpdateModalVisible(false);
      updateForm.resetFields();
      refetch();
    } catch (error) {
      message.error('Failed to update product rate');
    }
  };

  const handleUpdateMinAmount = async (values: any) => {
    if (!selectedProduct) return;
    try {
      await updateProductMinAmount.mutateAsync({
        id: selectedProduct.id,
        data: { minAmount: values.minAmount },
      });
      message.success('Product minimum amount updated successfully');
      setIsUpdateMinAmountModalVisible(false);
      updateMinAmountForm.resetFields();
      refetch();
    } catch (error) {
      message.error('Failed to update product minimum amount');
    }
  };

  const handleUpdateHostUid = async (values: any) => {
    if (!selectedProduct) return;
    try {
      await updateHostUid.mutateAsync({ id: selectedProduct.id, data: { hostUid: values.hostUid } });
      message.success('Host UID updated successfully');
      setIsUpdateHostUidModalVisible(false);
      updateHostUidForm.resetFields();
      refetch();
    } catch (error) {
      message.error('Failed to update host UID');
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
      render: (currencyId: string) => <CurrencyIcon currency_id={currencyId} />,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Min Amount',
      dataIndex: 'minAmount',
      key: 'minAmount',
      render: (minAmount: string) => Number(minAmount) || 'N/A',
    },
    {
      title: 'Host UID',
      dataIndex: 'hostUid',
      key: 'hostUid',
      render: (hostUid: string) => hostUid || 'N/A',
    },
    {
      title: 'Lock Period',
      dataIndex: 'lockPeriod',
      key: 'lockPeriod',
      render: (lockPeriod: number) => lockPeriod ? `${lockPeriod} hours` : 'Flexible',
    },
    {
      title: 'Annual Rate',
      dataIndex: 'annualRate',
      key: 'annualRate',
      render: (annualRate: string) => `${Number(annualRate).toFixed(2)}%`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: IProduct) => {
        const items = [
          {
            key: 'updateRate',
            label: 'Update Rate',
            onClick: () => {
              setSelectedProduct(record);
              setIsUpdateModalVisible(true);
            },
          },
          {
            key: 'updateMinAmount',
            label: 'Update Min Amount',
            onClick: () => {
              setSelectedProduct(record);
              setIsUpdateMinAmountModalVisible(true);
            },
          },
          {
            key: 'withdrawRequests',
            label: 'Withdraw Requests',
            onClick: () => navigate(`/${APP_BASE_URL}/earn/withdraws?currency=${record.currencyId.toLowerCase()}`),
          },
          {
            key: 'updateHostUid',
            label: 'Update Host UID',
            onClick: () => {
              setSelectedProduct(record);
              setIsUpdateHostUidModalVisible(true);
            },
          },
        ];

        return (
          <Space>
            <Dropdown
              menu={{ items }}
              trigger={['click']}
              placement="bottomRight"
            >
              <Button type="text" icon={<MoreOutlined />} />
            </Dropdown>
            <Select
              defaultValue={record.status as ProductStatus}
              style={{ width: 120 }}
              onChange={(value: ProductStatus) => handleUpdateStatus(record.id, value)}
            >
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
              <Option value="coming_soon">Coming Soon</Option>
            </Select>
          </Space>
        );
      },
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-4">
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsCreateModalVisible(true)}
        >
          Create Product
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={productsData?.data}
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: limit,
          total: productsData?.meta.total,
          onChange: (page) => setPage(page),
        }}
        rowKey="id"
      />

      <Modal
        title="Create Product"
        open={isCreateModalVisible}
        onCancel={() => setIsCreateModalVisible(false)}
        footer={null}
        width={800}
      >
        <Form form={form} onFinish={handleCreateProduct} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Name"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="currencyId"
                label="Currency"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Select currency"
                  showSearch
                 
                >
                  {currencies?.map((currency) => (
                    <Select.Option key={currency.id} value={currency.id}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CurrencyIcon
                          currency_id={currency.id}
                          isCircle={true}
                          style={{ width: '20px', height: '20px' }}
                        />
                        <span>{currency.id.toUpperCase()}</span>
                      </div>
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="Type"
                rules={[{ required: true }]}
              >
                <Select>
                  <Option value="flexible">Flexible</Option>
                  <Option value="locked">Locked</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true }]}
              >
                <Select>
                  <Option value="active">Active</Option>
                  <Option value="inactive">Inactive</Option>
                  <Option value="coming_soon">Coming Soon</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="minAmount"
                label="Minimum Amount"
                rules={[{ required: true }]}
              >
                <InputNumber 
                  style={{ width: '100%' }} 
                  min={0} 
                  step={0.01}
                  placeholder="Enter minimum amount"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lockPeriod"
                label="Lock Period (hours)"
                rules={[{ required: true }]}
              >
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="annualRate"
                label="Annual Rate (%)"
                rules={[{ required: true }]}
              >
                <InputNumber 
                  style={{ width: '100%' }} 
                  min={0} 
                  step={0.01}
                  addonAfter="%"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="hostUid"
                label="Host UID"
                rules={[{ required: true, message: 'Please enter host UID' }]}
              >
                <Input 
                  placeholder="Enter host UID"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Create
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Update Product Rate"
        open={isUpdateModalVisible}
        onCancel={() => setIsUpdateModalVisible(false)}
        footer={null}
      >
        <Form form={updateForm} onFinish={handleUpdateRate} layout="vertical">
          <Form.Item
            name="annualRate"
            label="Annual Rate (%)"
            rules={[{ required: true }]}
          >
            <InputNumber 
              style={{ width: '100%' }} 
              min={0} 
              step={0.01}
              addonAfter="%"
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Update
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Update Product Minimum Amount"
        open={isUpdateMinAmountModalVisible}
        onCancel={() => setIsUpdateMinAmountModalVisible(false)}
        footer={null}
      >
        <Form form={updateMinAmountForm} onFinish={handleUpdateMinAmount} layout="vertical">
          <Form.Item
            name="minAmount"
            label="Minimum Amount"
            rules={[{ required: true }]}
          >
            <InputNumber 
              style={{ width: '100%' }} 
              min={0} 
              step={0.01}
              placeholder="Enter minimum amount"
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Update
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Update Host UID"
        open={isUpdateHostUidModalVisible}
        onCancel={() => setIsUpdateHostUidModalVisible(false)}
        footer={null}
      >
        <Form form={updateHostUidForm} onFinish={handleUpdateHostUid} layout="vertical">
          <Form.Item
            name="hostUid"
            label="Host UID"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Update
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductList;
