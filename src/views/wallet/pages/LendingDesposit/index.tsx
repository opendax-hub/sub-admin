import React, { useState, useCallback, useMemo } from 'react';
import {
  Button,
  Input,
  Table,
  notification,
  Modal,
  Form,
  Select,
  InputNumber,
  Space,
  DatePicker,
  Row,
  Col,
  Card,
  Collapse,
} from 'antd';
import { BsSearch, BsPencil, BsTrash, BsFilter, BsX } from 'react-icons/bs';
import { useFetchListLending } from '@/hooks/wallet/lendingDeposits/useFetchListLending';
import { useFetchListDepositLending } from '@/hooks/wallet/lendingDeposits/useFetchListDepositLending';
import { useDeleteDepositLending } from '@/hooks/wallet/lendingDeposits/useDeleteDepositLending';
import { DepositLending } from '@/hooks/wallet/types/lending';
import AddDepositLendingModal from '../../components/AddDepositLendingModal';
import UpdateDepositLendingModal from '../../components/UpdateDepositLendingModal';
import _toLower from 'lodash/toLower';
import type { RangeValue } from 'rc-picker/lib/interface';
import type { Moment } from 'moment';
import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';
import { useRecoilValue } from 'recoil';
import { currenciesState } from '@/recoils';
const { RangePicker } = DatePicker;

interface FilterState {
  searchValue: string;
  selectedCurrency: string | null;
  selectedLending: number | null;
  priorityRange: [number | null, number | null];
  dateRange: RangeValue<Moment>;
}

const LendingDeposit = () => {
  const currencies = useRecoilValue(currenciesState);
  // State variables
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
  const [currentItem, setCurrentItem] = useState<DepositLending | null>(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Combined filter state
  const [filters, setFilters] = useState<FilterState>({
    searchValue: '',
    selectedCurrency: null,
    selectedLending: null,
    priorityRange: [null, null],
    dateRange: null,
  });

  // API hooks
  const {
    data: depositList,
    isLoading: isDepositLoading,
    refetch,
  } = useFetchListDepositLending();

  const { data: lendings, isLoading: lendingLoading } = useFetchListLending();

  const deleteDepositMutation = useDeleteDepositLending();

  const isLoading = useMemo(
    () =>
      isDepositLoading || lendingLoading || deleteDepositMutation.isLoading,
    [isDepositLoading, lendingLoading, deleteDepositMutation.isLoading]
  );

  const uniqueCurrencies = React.useMemo(() => {
    if (!depositList) return [];

    const currencySet = new Set<string>();
    depositList.forEach((deposit) =>
      currencySet.add(deposit.currencyId.toUpperCase())
    );

    return Array.from(currencySet).sort();
  }, [depositList]);

  // Memoize reset filters function
  const resetFilters = useCallback(() => {
    setFilters({
      searchValue: '',
      selectedCurrency: null,
      selectedLending: null,
      priorityRange: [null, null],
      dateRange: null,
    });
  }, []);

  // Memoize handle delete function
  const handleDelete = useCallback((id: string) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this deposit lending?',
      content: 'This action cannot be undone.',
      okText: 'Yes, delete it',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: () => {
        deleteDepositMutation.mutate(
          { id },
          {
            onSuccess: () => {
              notification.success({
                message: 'Deposit lending deleted successfully',
              });
              refetch();
            },
            onError: (error) => {
              notification.error({
                message: 'Failed to delete deposit lending',
                description: error instanceof Error ? error.message : undefined,
              });
            },
          }
        );
      },
    });
  }, [deleteDepositMutation, refetch]);

  // Memoize filter handlers
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev: FilterState) => ({
      ...prev,
      searchValue: e.target.value,
    }));
  }, []);

  const handleCurrencyChange = useCallback((value: string | null) => {
    setFilters((prev: FilterState) => ({
      ...prev,
      selectedCurrency: value,
    }));
  }, []);

  const handleLendingChange = useCallback((value: number | null) => {
    setFilters((prev: FilterState) => ({
      ...prev,
      selectedLending: value,
    }));
  }, []);

  const handlePriorityMinChange = useCallback((val: number | null) => {
    setFilters((prev: FilterState) => ({
      ...prev,
      priorityRange: [val, prev.priorityRange[1]],
    }));
  }, []);

  const handlePriorityMaxChange = useCallback((val: number | null) => {
    setFilters((prev: FilterState) => ({
      ...prev,
      priorityRange: [prev.priorityRange[0], val],
    }));
  }, []);

  const handleDateRangeChange = useCallback((values: RangeValue<Moment>) => {
    setFilters((prev: FilterState) => ({
      ...prev,
      dateRange: values,
    }));
  }, []);

  const filteredDeposits = React.useMemo(() => {
    if (!depositList) return [];

    return depositList.filter((deposit) => {
      // Basic text search
      const matchesSearch =
        !filters.searchValue ||
        _toLower(deposit.currencyId).includes(_toLower(filters.searchValue)) ||
        deposit.lendingId.toString().includes(filters.searchValue);

      if (!matchesSearch) return false;

      // Currency filter
      if (
        filters.selectedCurrency &&
        _toLower(deposit.currencyId) !== _toLower(filters.selectedCurrency)
      ) {
        return false;
      }

      // Lending filter
      if (
        filters.selectedLending &&
        Number(deposit.lendingId) !== filters.selectedLending
      ) {
        return false;
      }

      // Priority range filter
      if (
        filters.priorityRange[0] !== null &&
        deposit.priority < filters.priorityRange[0]
      ) {
        return false;
      }

      if (
        filters.priorityRange[1] !== null &&
        deposit.priority > filters.priorityRange[1]
      ) {
        return false;
      }

      // Date range filter
      if (filters.dateRange && filters.dateRange[0] && filters.dateRange[1] && deposit.createdAt) {
        const createdDate = new Date(deposit.createdAt);
        const startDate = filters.dateRange[0]?.toDate();
        const endDate = filters.dateRange[1]?.toDate();

        if (startDate && endDate && (createdDate < startDate || createdDate > endDate)) {
          return false;
        }
      }

      return true;
    });
  }, [depositList, filters]);

  const columns = useMemo(() => [
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
      sorter: (a: DepositLending, b: DepositLending) =>
        a.currencyId.localeCompare(b.currencyId),
      render: (_: unknown, record: DepositLending) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={getCurrencyIcon(currencies, record.currencyId)} alt={record.currencyId} style={{ width: '24px', height: '24px' }} />  
          <span style={{ textTransform: 'uppercase' }}>
            {record.currencyId}
          </span>
        </div>
      ),
    },
    {
      title: 'Lending',
      dataIndex: 'lending',
      key: 'lending',
      sorter: (a: DepositLending, b: DepositLending) =>
        Number(a.lendingId) - Number(b.lendingId),
      render: (_: unknown, record: DepositLending) => {
        const lending = lendings?.find(
          (lending) => lending.id === Number(record.lendingId)
        );

        return (
          <span>{lending ? `${lending.id} - ${lending.name}` : 'N/A'}</span>
        );
      },
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      sorter: (a: DepositLending, b: DepositLending) => a.priority - b.priority,
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      sorter: (a: DepositLending, b: DepositLending) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      },
      render: (_: unknown, record: DepositLending) =>
        record.createdAt ? new Date(record.createdAt).toLocaleString() : 'N/A',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: DepositLending) => (
        <Space>
          <Button
            icon={<BsPencil />}
            onClick={() => {
              setCurrentItem(record);
              setIsUpdateModalVisible(true);
            }}
            disabled={isLoading}
          >
            Update
          </Button>
          <Button
            danger
            icon={<BsTrash />}
            onClick={() => handleDelete(record.id)}
            disabled={isLoading}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ], [lendings, isLoading, handleDelete]);

  // Memoize modal handlers
  const handleAddModalClose = useCallback(() => {
    setIsAddModalVisible(false);
  }, []);

  const handleUpdateModalClose = useCallback(() => {
    setIsUpdateModalVisible(false);
    setCurrentItem(null);
  }, []);

  return (
    <div className='lending-deposit-container'>
      <Card style={{ marginBottom: '1rem' }}>
        <Row gutter={16} align='middle'>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Input
              placeholder='Search by currency or lending ID'
              value={filters.searchValue}
              onChange={handleSearchChange}
              prefix={<BsSearch />}
              disabled={isLoading}
              allowClear
            />
          </Col>
          <Col>
            <Button
              icon={<BsFilter />}
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            >
              {showAdvancedFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </Col>
          <Col>
            <Button icon={<BsX />} onClick={resetFilters}>
              Clear Filters
            </Button>
          </Col>
          <Col flex='auto' style={{ textAlign: 'right' }}>
            <Button
              type='primary'
              onClick={() => setIsAddModalVisible(true)}
              disabled={isLoading}
            >
              + Add Deposit Lending
            </Button>
          </Col>
        </Row>

        {showAdvancedFilters && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#f9f9f9',
              borderRadius: '5px',
            }}
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={6}>
                <Form.Item label='Currency' style={{ marginBottom: 0 }}>
                  <Select
                    allowClear
                    placeholder='Select Currency'
                    value={filters.selectedCurrency}
                    onChange={handleCurrencyChange}
                    disabled={isLoading}
                    style={{ width: '100%' }}
                  >
                    {uniqueCurrencies.map((currency) => (
                      <Select.Option key={currency} value={currency}>
                        {currency}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item label='Lending' style={{ marginBottom: 0 }}>
                  <Select
                    allowClear
                    placeholder='Select Lending'
                    value={filters.selectedLending}
                    onChange={handleLendingChange}
                    disabled={isLoading}
                    style={{ width: '100%' }}
                  >
                    {lendings?.map((lending) => (
                      <Select.Option key={lending.id} value={lending.id}>
                        {lending.id} - {lending.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item label='Priority Range' style={{ marginBottom: 0 }}>
                  <Space>
                    <InputNumber
                      placeholder='Min'
                      value={filters.priorityRange[0]}
                      onChange={handlePriorityMinChange}
                      disabled={isLoading}
                      style={{ width: '90px' }}
                    />
                    <span>-</span>
                    <InputNumber
                      placeholder='Max'
                      value={filters.priorityRange[1]}
                      onChange={handlePriorityMaxChange}
                      disabled={isLoading}
                      style={{ width: '90px' }}
                    />
                  </Space>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item
                  label='Created Date Range'
                  style={{ marginBottom: 0 }}
                >
                  <RangePicker
                    value={filters.dateRange}
                    onChange={handleDateRangeChange}
                    disabled={isLoading}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>
        )}
      </Card>

      <Table
        columns={columns}
        dataSource={filteredDeposits}
        rowKey='id'
        loading={isLoading}
        pagination={{ pageSize: 100 }}
        scroll={{ x: 'max-content' }}
      />

      <AddDepositLendingModal
        isVisible={isAddModalVisible}
        depositList={depositList}
        lendings={lendings}
        onCancel={handleAddModalClose}
      />

      <UpdateDepositLendingModal
        isVisible={isUpdateModalVisible}
        currentItem={currentItem || undefined}
        lendings={lendings}
        onCancel={handleUpdateModalClose}
      />
    </div>
  );
};

export default LendingDeposit;
