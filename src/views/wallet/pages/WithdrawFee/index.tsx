import { Button, Input, Space, Table, Tag, notification, Modal, Card, Row, Col, Statistic, Tooltip, Select, DatePicker } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { 
  useFetchAllWithdrawFees,
  useCreateWithdrawFee,
  useUpdateWithdrawFee,
  useDeleteWithdrawFee,
  WithdrawFee,
  CreateWithdrawFeePayload,
  UpdateWithdrawFeePayload,
  DeleteWithdrawFeePayload
} from 'hooks';
import { toLower } from 'lodash';
import React, { useState, useMemo, useCallback } from 'react';
import { BsSearch, BsPlus, BsPencil, BsTrash, BsCurrencyExchange } from 'react-icons/bs';
import { AddWithdrawFeeModal, UpdateWithdrawFeeModal } from 'views/wallet/components';
import moment from 'moment';
import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';
import { useRecoilValue } from 'recoil';
import { currenciesState } from '@/recoils';

export interface IWithdrawFeeRow {
  key: number;
  id: number;
  currencyId: string;
  feeAmount: string;
  feeCurrency: string;
  createdAt: string;
  updatedAt: string;
}

const PAGE = 1;
const SIZE = 10;

const WithdrawFeePage = () => {
  // API hooks
  const { data: withdrawFees, isLoading, error, refetch } = useFetchAllWithdrawFees();
  const createWithdrawFee = useCreateWithdrawFee();
  const updateWithdrawFee = useUpdateWithdrawFee();
  const deleteWithdrawFee = useDeleteWithdrawFee();
  const currencies = useRecoilValue(currenciesState);
  
  // State
  const [pagination, setPagination] = useState({
    current: PAGE,
    pageSize: SIZE,
  });
  const [selectedFee, setSelectedFee] = useState<WithdrawFee | null>(null);
  const [openModalAdd, setOpenModalAdd] = useState(false);
  const [openModalUpdate, setOpenModalUpdate] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState<string>('');
  const [feeCurrencyFilter, setFeeCurrencyFilter] = useState<string>('');
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);

  // Memoized data render
  const dataRender = useMemo(() => {
    if (!withdrawFees) return [];
    
    return withdrawFees.map((fee, index) => ({
      key: index,
      ...fee,
    }));
  }, [withdrawFees]);

  // Memoized statistics
  const stats = useMemo(() => {
    if (!withdrawFees) return { total: 0, uniqueCurrencies: 0, uniqueFeeCurrencies: 0, totalFees: 0 };
    
    const uniqueCurrencies = new Set(withdrawFees.map(fee => fee.currencyId)).size;
    const uniqueFeeCurrencies = new Set(withdrawFees.map(fee => fee.feeCurrency)).size;
    const totalFees = withdrawFees.reduce((sum, fee) => sum + parseFloat(fee.feeAmount), 0);
    
    return {
      total: withdrawFees.length,
      uniqueCurrencies,
      uniqueFeeCurrencies,
      totalFees: totalFees.toFixed(6)
    };
  }, [withdrawFees]);

  // Memoized unique currencies for filters
  const uniqueCurrencies = useMemo(() => {
    if (!withdrawFees) return [];
    return Array.from(new Set(withdrawFees.map(fee => fee.currencyId))).sort();
  }, [withdrawFees]);

  const uniqueFeeCurrencies = useMemo(() => {
    if (!withdrawFees) return [];
    return Array.from(new Set(withdrawFees.map(fee => fee.feeCurrency))).sort();
  }, [withdrawFees]);

  // Memoized filtered data
  const filteredData = useMemo(() => {
    if (!dataRender) return [];
    
    return dataRender.filter(fee => {
      // Search filter
      const searchMatch = !searchValue || 
        toLower(fee.currencyId).includes(toLower(searchValue)) ||
        toLower(fee.feeCurrency).includes(toLower(searchValue));
      
      // Currency filter
      const currencyMatch = !currencyFilter || fee.currencyId === currencyFilter;
      
      // Fee currency filter
      const feeCurrencyMatch = !feeCurrencyFilter || fee.feeCurrency === feeCurrencyFilter;
      
      // Date range filter
      const dateMatch = !dateRange || !dateRange[0] || !dateRange[1] || 
        (moment(fee.createdAt).isSameOrAfter(dateRange[0], 'day') && 
         moment(fee.createdAt).isSameOrBefore(dateRange[1], 'day'));
      
      return searchMatch && currencyMatch && feeCurrencyMatch && dateMatch;
    });
  }, [dataRender, searchValue, currencyFilter, feeCurrencyFilter, dateRange]);

  // Memoized handlers
  const handleDelete = useCallback((fee: WithdrawFee) => {
    Modal.confirm({
      title: 'Delete Withdraw Fee',
      content: `Are you sure you want to delete the withdraw fee for ${fee.currencyId.toUpperCase()}?`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: () => {
        const payload: DeleteWithdrawFeePayload = { id: fee.id };
        deleteWithdrawFee.mutate(payload, {
          onSuccess: () => {
            notification.success({
              message: 'Withdraw fee deleted successfully',
            });
            refetch();
          },
          onError: (error) => {
            notification.error({
              message: 'Failed to delete withdraw fee',
              description: (error as Error)?.message || 'Unknown error occurred',
            });
          },
        });
      },
    });
  }, [deleteWithdrawFee, refetch]);

  const handleUpdate = useCallback((fee: WithdrawFee) => {
    setSelectedFee(fee);
    setOpenModalUpdate(true);
  }, []);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  }, []);

  const handleCurrencyFilterChange = useCallback((value: string) => {
    setCurrencyFilter(value);
  }, []);

  const handleFeeCurrencyFilterChange = useCallback((value: string) => {
    setFeeCurrencyFilter(value);
  }, []);

  const handleDateRangeChange = useCallback((dates: any) => {
    setDateRange(dates);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchValue('');
    setCurrencyFilter('');
    setFeeCurrencyFilter('');
    setDateRange(null);
  }, []);

  const handleOpenAddModal = useCallback(() => {
    setOpenModalAdd(true);
  }, []);

  const handleCloseAddModal = useCallback(() => {
    setOpenModalAdd(false);
  }, []);

  const handleCloseUpdateModal = useCallback(() => {
    setOpenModalUpdate(false);
    setSelectedFee(null);
  }, []);

  const handlePaginationChange = useCallback((pagination: any) => {
    setPagination({
      current: pagination.current || PAGE,
      pageSize: pagination.pageSize || SIZE,
    });
  }, []);

  // Memoized success/error notifications
  React.useEffect(() => {
    if (createWithdrawFee.isSuccess) {
      notification.success({
        message: 'Withdraw fee created successfully',
      });
      setOpenModalAdd(false);
      refetch();
    }
    if (createWithdrawFee.error) {
      notification.error({
        message: 'Failed to create withdraw fee',
        description: (createWithdrawFee.error as Error)?.message || 'Unknown error occurred',
      });
    }
  }, [createWithdrawFee.isSuccess, createWithdrawFee.error, refetch]);

  React.useEffect(() => {
    if (updateWithdrawFee.isSuccess) {
      notification.success({
        message: 'Withdraw fee updated successfully',
      });
      setOpenModalUpdate(false);
      setSelectedFee(null);
      refetch();
    }
    if (updateWithdrawFee.error) {
      notification.error({
        message: 'Failed to update withdraw fee',
        description: (updateWithdrawFee.error as Error)?.message || 'Unknown error occurred',
      });
    }
  }, [updateWithdrawFee.isSuccess, updateWithdrawFee.error, refetch]);

  // Memoized table columns
  const columns: ColumnsType<IWithdrawFeeRow> = useMemo(() => [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id: number) => (
        <Tag color="blue" style={{ fontWeight: 'bold' }}>
          #{id}
        </Tag>
      ),
    },
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
      width: 150,
      render: (currencyId: string) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={getCurrencyIcon(currencies, currencyId)} alt={currencyId} style={{ width: '24px', height: '24px' }} />
          <span style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
            {currencyId.toUpperCase()}
          </span>
        </div>
      ),
    },
    {
      title: 'Fee Amount',
      dataIndex: 'feeAmount',
      key: 'feeAmount',
      width: 180,
      render: (feeAmount: string, record: IWithdrawFeeRow) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ 
            fontWeight: 'bold', 
            fontSize: '16px',
            color: '#ff4d4f',
            fontFamily: 'monospace'
          }}>
            {feeAmount}
          </span>
          <img src={getCurrencyIcon(currencies, record.feeCurrency)} alt={record.feeCurrency} style={{ width: '24px', height: '24px' }} />
          <span style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
            {record.feeCurrency.toUpperCase()}
          </span>
        </div>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (createdAt: string) => (
        <Tooltip title={moment(createdAt).format('YYYY-MM-DD HH:mm:ss')}>
          <span style={{ color: '#666' }}>
            {moment(createdAt).format('YYYY-MM-DD')}
          </span>
        </Tooltip>
      ),
    },
    {
      title: 'Updated At',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 150,
      render: (updatedAt: string) => (
        <Tooltip title={moment(updatedAt).format('YYYY-MM-DD HH:mm:ss')}>
          <span style={{ color: '#666' }}>
            {moment(updatedAt).format('YYYY-MM-DD')}
          </span>
        </Tooltip>
      ),
    },
    {
      title: 'Action',
      dataIndex: 'Action',
      key: 'Action',
      width: 150,
      render: (_: any, record: IWithdrawFeeRow) => {
        return (
          <Space>
            <Button
              type='primary'
              size="small"
              onClick={() => handleUpdate(record)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BsPencil />
                Edit
              </div>
            </Button>
            <Button
              type='ghost'
              danger
              size="small"
              onClick={() => handleDelete(record)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BsTrash />
                Delete
              </div>
            </Button>
          </Space>
        );
      },
    },
  ], [currencies, handleUpdate, handleDelete]);

  // Memoized currency option renderer
  const renderCurrencyOption = useCallback((currency: string) => (
    <Select.Option key={currency} value={currency}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <img src={getCurrencyIcon(currencies, currency)} alt={currency} style={{ width: '24px', height: '24px' }} />
        <span>{currency.toUpperCase()}</span>
      </div>
    </Select.Option>
  ), [currencies]);

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h3>Error loading withdraw fees</h3>
        <p>{(error as Error)?.message || 'Unknown error occurred'}</p>
        <Button type="primary" onClick={() => refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className='wallet-withdraw-fees'>
      {/* Statistics Cards */}
      <Row gutter={16} style={{ marginBottom: '24px' }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Fees"
              value={stats.total}
              valueStyle={{ color: '#1890ff' }}
              prefix={<BsCurrencyExchange />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Unique Currencies"
              value={stats.uniqueCurrencies}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Fee Currencies"
              value={stats.uniqueFeeCurrencies}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Search and Actions */}
      <Card style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Input
              placeholder='Search by currency or fee currency...'
              prefix={<BsSearch style={{ color: '#bfbfbf' }} />}
              onChange={handleSearchChange}
              style={{ width: '300px' }}
              allowClear
            />
            <span style={{ color: '#666', fontSize: '14px' }}>
              {filteredData.length} fee{filteredData.length !== 1 ? 's' : ''} found
            </span>
          </div>
          <Button 
            type='primary' 
            size="large"
            onClick={handleOpenAddModal}
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BsPlus />
              ADD WITHDRAW FEE
            </div>
          </Button>
        </div>

        {/* Filters */}
        <Row gutter={16}>
          <Col span={6}>
            <div>
              <div style={{ marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                Currency Filter
              </div>
              <Select
                placeholder="Select currency"
                allowClear
                value={currencyFilter}
                onChange={handleCurrencyFilterChange}
                style={{ width: '100%' }}
                showSearch
              >
                {uniqueCurrencies.map(renderCurrencyOption)}
              </Select>
            </div>
          </Col>
          <Col span={6}>
            <div>
              <div style={{ marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                Fee Currency Filter
              </div>
              <Select
                placeholder="Select fee currency"
                allowClear
                value={feeCurrencyFilter}
                onChange={handleFeeCurrencyFilterChange}
                style={{ width: '100%' }}
                showSearch
              >
                {uniqueFeeCurrencies.map(renderCurrencyOption)}
              </Select>
            </div>
          </Col>
          <Col span={6}>
            <div>
              <div style={{ marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                Date Range Filter
              </div>
              <DatePicker.RangePicker
                placeholder={['From', 'To']}
                value={dateRange}
                onChange={handleDateRangeChange}
                style={{ width: '100%' }}
                allowClear
              />
            </div>
          </Col>
          <Col span={6}>
            <div>
              <div style={{ marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                Actions
              </div>
              <Button 
                onClick={handleClearFilters}
                style={{ width: '100%' }}
              >
                Clear All Filters
              </Button>
            </div>
          </Col>
        </Row>
      </Card>
      
      {/* Table */}
      <Card>
        <Table
          columns={columns}
          loading={isLoading || deleteWithdrawFee.isLoading}
          dataSource={filteredData.sort((prev, next) => +next.id - +prev.id)}
          pagination={{
            ...pagination,
            total: filteredData.length || 0,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
            position: ['bottomCenter'],
          }}
          onChange={handlePaginationChange}
          rowKey="id"
          scroll={{ x: 800 }}
          size="middle"
        />
      </Card>

      {/* Add Modal */}
      {openModalAdd && (
        <AddWithdrawFeeModal 
          close={handleCloseAddModal}
          onSubmit={(payloads: CreateWithdrawFeePayload[]) => {
            // Create multiple withdraw fees
            payloads.forEach(payload => {
              createWithdrawFee.mutate(payload);
            });
          }}
          isLoading={createWithdrawFee.isLoading}
        />
      )}

      {/* Update Modal */}
      {openModalUpdate && selectedFee && (
        <UpdateWithdrawFeeModal
          fee={selectedFee}
          close={handleCloseUpdateModal}
          onSubmit={(payload: UpdateWithdrawFeePayload) => {
            updateWithdrawFee.mutate(payload);
          }}
          isLoading={updateWithdrawFee.isLoading}
        />
      )}
    </div>
  );
};

export default WithdrawFeePage;