import { Button, Modal, Table, Tag, message, Badge, Select, Input, Progress } from 'antd';
import { useMemo, useState } from 'react';
import ProductForm, { ProductFormValues } from './ProductForm';
import {
  AdminProduct,
  useAdminProducts,
  useCreateAdminProduct,
  useUpdateAdminProduct,
  useLockAdminProduct,
} from '@/hooks/stake/admin/products';
import { useFetchCurrencies } from '@/hooks/currencies/list/useFetchCurrencies';
import _get from 'lodash/get';

const ProductList = () => {
  const { data, isLoading } = useAdminProducts(true);
  const { data: currencies } = useFetchCurrencies();
  const { mutate: lockMutate, isLoading: locking } = useLockAdminProduct();
  const [lockTarget, setLockTarget] = useState<AdminProduct | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<AdminProduct | null>(null);
  const { mutate: createMutate, isLoading: creating } = useCreateAdminProduct();
  const { mutate: updateMutate, isLoading: updating } = useUpdateAdminProduct();

  const productCurrencies = useMemo(() => {
    return currencies?.filter((c) => data?.some((p) => p.currencyId === c.id));
  }, [currencies, data]);

  // Filters
  const [searchText, setSearchText] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [lockFilter, setLockFilter] = useState<string>('all');
  const [hostUidFilter, setHostUidFilter] = useState<string>('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'green';
      case 'paused':
        return 'orange';
      case 'archived':
        return 'red';
      default:
        return 'default';
    }
  };

  const columns = useMemo(
    () => {
      const getCurrencyIcon = (currencyId: string) => {
        const currency = currencies?.find((c) => c.id.toLowerCase() === currencyId.toLowerCase());
        return currency?.icon_url;
      };

      return [
        { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
        { title: 'Code', dataIndex: 'code', key: 'code', width: 150 },
        {
          title: 'Currency',
          dataIndex: 'currencyId',
          key: 'currencyId',
          width: 120,
          render: (currencyId: string) => (
            <div className='flex items-center gap-2'>
              <img
                src={getCurrencyIcon(currencyId)}
                alt={currencyId}
                className='w-5 h-5 rounded-full'
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className='font-medium'>{currencyId.toUpperCase()}</span>
            </div>
          ),
        },
      {
        title: 'Details',
        key: 'details',
        render: (_: unknown, record: AdminProduct) => (
          <div className='max-w-4xl'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {/* Basic Information Table */}
              <div>
                <h4 className='text-sm font-semibold mb-2 text-gray-700'>Basic Information</h4>
                <Table
                  size='small'
                  pagination={false}
                  showHeader={false}
                  dataSource={[
                    { key: 'Kind', value: (
                      <Badge 
                        status={record.kind === 'locked' ? 'processing' : 'success'} 
                        text={record.kind.charAt(0).toUpperCase() + record.kind.slice(1)}
                      />
                    )},
                    { key: 'Status', value: (
                      <Tag color={getStatusColor(record.status || '')}>
                        {record.status ? record.status.charAt(0).toUpperCase() + record.status.slice(1) : 'Unknown'}
                      </Tag>
                    )},
                    { key: 'Lock Status', value: record.isLocked ? (
                      <Tag color='red'>Locked</Tag>
                    ) : (
                      <Tag color='green'>Open</Tag>
                    )},
                    { key: 'APR', value: <span className='font-medium'>{record.aprBase}%</span> },
                  ]}
                  columns={[
                    { dataIndex: 'key', key: 'key', width: '40%', className: 'font-medium' },
                    { dataIndex: 'value', key: 'value' },
                  ]}
                />
              </div>

              {/* Lock & Timing Table */}
              <div>
                <h4 className='text-sm font-semibold mb-2 text-gray-700'>Lock & Timing</h4>
                <Table
                  size='small'
                  pagination={false}
                  showHeader={false}
                  dataSource={[
                    ...(record.lockDays ? [{ key: 'Lock Days', value: `${record.lockDays} days` }] : []),
                  ]}
                  columns={[
                    { dataIndex: 'key', key: 'key', width: '40%', className: 'font-medium' },
                    { dataIndex: 'value', key: 'value' },
                  ]}
                />

                {/* Pool Progress */}
                <div className='mt-3 border p-2'>
                  <h5 className='text-xs font-medium mb-1 text-gray-600'>Pool Filled</h5>
                  {(() => {
                    const poolSizeNum = Number(record.poolSize || 0);
                    const poolFilledNum = Number(record.poolFilled || 0);
                    const percent = poolSizeNum > 0 ? Math.min(100, (poolFilledNum / poolSizeNum) * 100) : 0;
                    return (
                      <div className='w-full'>
                        <Progress 
                          size='small'
                          className='w-full'
                          percent={Number(percent.toFixed(2))}
                          status={percent >= 100 ? 'success' : undefined}
                        />
                        <p className='text-xs text-gray-600'>{poolFilledNum} / {poolSizeNum}</p>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Stake Amount Limits Table */}
              <div>
                <h4 className='text-sm font-semibold mb-2 text-gray-700'>Stake Amount Limits</h4>
                <Table
                  size='small'
                  pagination={false}
                  showHeader={false}
                  dataSource={[
                    ...(record.minAmount ? [{ key: 'Min Amount', value: record.minAmount }] : []),
                    ...(record.maxAmount ? [{ key: 'Max Amount', value: record.maxAmount }] : []),
                  ]}
                  columns={[
                    { dataIndex: 'key', key: 'key', width: '40%', className: 'font-medium' },
                    { dataIndex: 'value', key: 'value' },
                  ]}
                />
              </div>
            </div>
          </div>
        ),
      },
      {
        title: 'Action',
        key: 'action',
        width: 150,
        render: (_: unknown, record: AdminProduct) => (
          <div className='flex gap-2'>
            <Button size='small' onClick={() => setEditTarget(record)}>Edit</Button>
            <Button
              size='small'
              onClick={() => setLockTarget(record)}
              loading={locking}
            >
              {record.isLocked ? 'Unlock' : 'Lock'}
            </Button>
          </div>
        ),
      },
      ];
    },
    [locking, currencies]
  );

  const onConfirmLock = () => {
    if (!lockTarget) return;
    lockMutate({ id: String(lockTarget.id), body: { isLocked: !lockTarget.isLocked } }, {
      onSuccess: () => {
        message.success(`Product ${lockTarget.isLocked ? 'unlocked' : 'locked'} successfully`);
        setLockTarget(null);
      },
      onError: (error: any) => {
        message.error(`Failed to ${lockTarget.isLocked ? 'unlock' : 'lock'} product: ${error?.message || 'Unknown error'}`);
        setLockTarget(null);
      },
    });
  };

  const transformProduct = (product: Partial<AdminProduct>) => {
    return {
      ...product,
      aprBase: Number(product.aprBase),
      minAmount: Number(product.minAmount),
      maxAmount: Number(product.maxAmount),
    };
  };

  const dataSource = useMemo(() => {
    const rows = (data?.map(transformProduct) || []) as AdminProduct[];
    return rows.filter((p) => {
      const matchesSearch = !searchText
        || p.code?.toLowerCase().includes(searchText.toLowerCase())
        || String(p.id).includes(searchText)
        || p.currencyId?.toLowerCase().includes(searchText.toLowerCase());

      const matchesCurrency = currencyFilter === 'all'
        || p.currencyId?.toLowerCase() === currencyFilter.toLowerCase();

      const matchesStatus = statusFilter === 'all'
        || (p.status || '').toLowerCase() === statusFilter.toLowerCase();

      const matchesLock = lockFilter === 'all'
        || (lockFilter === 'locked' ? Boolean(p.isLocked) : !p.isLocked);

      const matchesHost = !hostUidFilter
        || (p as any).hostUid?.toLowerCase?.().includes(hostUidFilter.toLowerCase());

      return matchesSearch && matchesCurrency && matchesStatus && matchesLock && matchesHost;
    });
  }, [data, searchText, currencyFilter, statusFilter, lockFilter, hostUidFilter]);

  return (
    <div>
      <div className='flex justify-between items-center mb-3'>
        <h2 className='text-lg font-semibold'>Staking Products</h2>
        <Button type='primary' onClick={() => setCreateOpen(true)}>Create</Button>
      </div>

      {/* Filters */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-3'>
        <Input
          allowClear
          placeholder='Search by ID, code, currency'
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <Select
          allowClear={false}
          value={currencyFilter}
          onChange={setCurrencyFilter}
          options={[
            { label: 'All Currencies', value: 'all' },
            ...((productCurrencies || []).map((c) => ({
              label: (
                <div className='flex items-center gap-2'>
                  <img
                    src={c.icon_url}
                    alt={c.id}
                    className='w-5 h-5 rounded-full'
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  />
                  <span>{c.id.toUpperCase()}</span>
                </div>
              ),
              value: c.id.toLowerCase(),
            })))
          ]}
          showSearch
          filterOption={(input, option) => {
            const v = String(option?.value || '').toLowerCase();
            return v.includes(input.toLowerCase());
          }}
        />

        <Select
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { label: 'All Statuses', value: 'all' },
            { label: 'Active', value: 'active' },
            { label: 'Paused', value: 'paused' },
            { label: 'Archived', value: 'archived' },
          ]}
        />

        <Select
          value={lockFilter}
          onChange={setLockFilter}
          options={[
            { label: 'All Lock States', value: 'all' },
            { label: 'Locked', value: 'locked' },
            { label: 'Open', value: 'open' },
          ]}
        />

        <Input
          allowClear
          placeholder='Filter by Host UID'
          value={hostUidFilter}
          onChange={(e) => setHostUidFilter(e.target.value)}
        />
      </div>
      <Table
        rowKey={(r) => String(r.id)}
        dataSource={dataSource as any}
        columns={columns as any}
        loading={isLoading}
        scroll={{ x: 1200 }}
        pagination={{
          pageSize: 100,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        }}
      />

      <Modal
        open={Boolean(lockTarget)}
        title={lockTarget?.isLocked ? 'Unlock Product' : 'Lock Product'}
        onOk={onConfirmLock}
        onCancel={() => setLockTarget(null)}
        confirmLoading={locking}
      >
        {lockTarget?.isLocked
          ? 'Unlock intake/exit for this product?'
          : 'Lock intake/exit for this product?'}
      </Modal>

      <Modal
        open={createOpen}
        title='Create Staking Product'
        footer={null}
        onCancel={() => setCreateOpen(false)}
        width={800}
        destroyOnClose
      >
        <ProductForm
          loading={creating}
          onSubmit={(values: ProductFormValues) =>
            createMutate(transformProduct(values), {
              onSuccess: () => {
                message.success('Product created successfully');
                setCreateOpen(false);
              },
              onError: (error: any) => {
                message.error(_get(error, 'message', 'Failed to create product'));
              },
            })
          }
        />
      </Modal>

      <Modal
        open={Boolean(editTarget)}
        title={`Edit Staking Product #${editTarget?.id ?? ''}`}
        footer={null}
        onCancel={() => setEditTarget(null)}
        width={800}
        destroyOnClose
      >
        <ProductForm
          initialValues={editTarget ?? undefined}
          loading={updating}
          onSubmit={(values: ProductFormValues) =>
            editTarget &&
            updateMutate(
              { id: String(editTarget.id), body: transformProduct(values) },
              {
                onSuccess: () => {
                  message.success('Product updated successfully');
                  setEditTarget(null);
                },
                onError: (error: any) => {
                  message.error(`Failed to update product: ${error?.message || 'Unknown error'}`);
                },
              }
            )
          }
        />
      </Modal>
    </div>
  );
};

export default ProductList;


