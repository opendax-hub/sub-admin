import { Button, Modal, notification, Checkbox, Switch, List, Space, InputNumber, Select, Input, Card, Divider } from 'antd';
import { CreateWithdrawFeePayload } from 'hooks';
import { toUpper } from 'lodash';
import React, { useCallback, useMemo } from 'react';
import { useRecoilValue } from 'recoil';
import { currenciesState } from 'recoils';
import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';
import { BsSearch } from 'react-icons/bs';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';

const { Option } = Select;

interface AddWithdrawFeeModalProps {
  close: () => void;
  onSubmit: (payload: CreateWithdrawFeePayload[]) => void;
  isLoading: boolean;
}

interface FeeOption {
  id: string;
  feeAmount: number;
  feeCurrency: string;
}

interface CurrencyOption {
  id: string;
  selected: boolean;
  fees: FeeOption[];
}

export const AddWithdrawFeeModal = (props: AddWithdrawFeeModalProps) => {
  const { close, onSubmit, isLoading } = props;

  // recoils
  const currencies = useRecoilValue(currenciesState);

  // State for selected currencies
  const [selectedCurrencies, setSelectedCurrencies] = React.useState<CurrencyOption[]>([]);
  const [searchText, setSearchText] = React.useState('');

  // Memoized initial currencies setup
  const initialCurrencies = useMemo(() => {
    if (!currencies) return [];
    
    return currencies.map(currency => ({
      id: currency.id,
      selected: false,
      fees: [{
        id: `fee-${currency.id}-1`,
        feeAmount: 0,
        feeCurrency: currencies.find(c => c.id.includes(currency.id) || currency.id.includes(c.id))?.id || currencies[0]?.id || '',
      }]
    }));
  }, [currencies]);

  // Initialize currencies when component mounts
  React.useEffect(() => {
    setSelectedCurrencies(initialCurrencies);
  }, [initialCurrencies]);

  // Memoized handlers
  const handleCurrencyToggle = useCallback((currencyId: string, checked: boolean) => {
    setSelectedCurrencies(prev =>
      prev.map(currency =>
        currency.id === currencyId
          ? { ...currency, selected: checked }
          : currency
      )
    );
  }, []);

  const handleFeeAmountChange = useCallback((currencyId: string, feeId: string, amount: number) => {
    setSelectedCurrencies(prev =>
      prev.map(currency =>
        currency.id === currencyId
          ? {
              ...currency,
              fees: currency.fees.map(fee =>
                fee.id === feeId
                  ? { ...fee, feeAmount: amount }
                  : fee
              )
            }
          : currency
      )
    );
  }, []);

  const handleFeeCurrencyChange = useCallback((currencyId: string, feeId: string, feeCurrency: string) => {
    setSelectedCurrencies(prev =>
      prev.map(currency =>
        currency.id === currencyId
          ? {
              ...currency,
              fees: currency.fees.map(fee =>
                fee.id === feeId
                  ? { ...fee, feeCurrency }
                  : fee
              )
            }
          : currency
      )
    );
  }, []);

  const addFeeToCurrency = useCallback((currencyId: string) => {
    setSelectedCurrencies(prev =>
      prev.map(currency =>
        currency.id === currencyId
          ? {
              ...currency,
              fees: [
                ...currency.fees,
                {
                  id: `fee-${currencyId}-${Date.now()}`,
                  feeAmount: 0,
                  feeCurrency: currencies.find(c => c.id !== currencyId)?.id || currencies[0]?.id || '',
                }
              ]
            }
          : currency
      )
    );
  }, [currencies]);

  const removeFeeFromCurrency = useCallback((currencyId: string, feeId: string) => {
    setSelectedCurrencies(prev =>
      prev.map(currency =>
        currency.id === currencyId
          ? {
              ...currency,
              fees: currency.fees.filter(fee => fee.id !== feeId)
            }
          : currency
      )
    );
  }, []);

  // Memoized select all/clear all handlers
  const handleSelectAll = useCallback(() => {
    setSelectedCurrencies(prev =>
      prev.map(currency => ({ ...currency, selected: true }))
    );
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedCurrencies(prev =>
      prev.map(currency => ({ ...currency, selected: false }))
    );
  }, []);

  // Memoized search handler
  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  }, []);

  // Memoized filtered currencies
  const filteredCurrencies = useMemo(() => {
    return selectedCurrencies.filter(currency => 
      searchText.length > 0 ? currency.id.toLowerCase().includes(searchText.toLowerCase()) : true
    );
  }, [selectedCurrencies, searchText]);

  // Memoized statistics
  const selectedCount = useMemo(() => 
    selectedCurrencies.filter(currency => currency.selected).length, 
    [selectedCurrencies]
  );

  const totalFeesCount = useMemo(() => 
    selectedCurrencies
      .filter(currency => currency.selected)
      .reduce((total, currency) => total + currency.fees.length, 0),
    [selectedCurrencies]
  );

  // Memoized submit handler
  const handleSubmit = useCallback(() => {
    const currenciesToAdd = selectedCurrencies.filter(currency => currency.selected);

    if (currenciesToAdd.length === 0) {
      notification.warn({
        message: 'Please select at least one currency',
      });
      return;
    }

    // Validate fee amounts
    const allFees = currenciesToAdd.flatMap(currency => 
      currency.fees.map(fee => ({
        currencyId: currency.id,
        feeAmount: fee.feeAmount,
        feeCurrency: fee.feeCurrency
      }))
    );

    const invalidFees = allFees.filter(fee => fee.feeAmount <= 0);
    if (invalidFees.length > 0) {
      notification.warn({
        message: 'Please enter valid fee amounts for all fees',
      });
      return;
    }

    // Check for duplicate currency and fee_currency combinations
    const combinations = allFees.map(fee => `${fee.currencyId}-${fee.feeCurrency}`);
    const uniqueCombinations = new Set(combinations);

    if (combinations.length !== uniqueCombinations.size) {
      notification.warn({
        message: 'Duplicate currency and fee currency combinations detected. Please ensure each combination is unique.',
      });
      return;
    }

    // Create multiple withdraw fees
    const payloads: CreateWithdrawFeePayload[] = allFees.map(fee => ({
      currency_id: fee.currencyId,
      fee_amount: fee.feeAmount,
      fee_currency: fee.feeCurrency,
    }));

    onSubmit(payloads);
  }, [selectedCurrencies, onSubmit]);

  // Memoized modal footer
  const modalFooter = useMemo(() => [
    <Button key="cancel" onClick={close}>
      Cancel
    </Button>,
    <Button
      key="submit"
      type="primary"
      onClick={handleSubmit}
      disabled={isLoading || selectedCount === 0}
    >
      {isLoading ? 'Adding...' : `Add ${totalFeesCount} Fee${totalFeesCount !== 1 ? 's' : ''}`}
    </Button>
  ], [close, handleSubmit, isLoading, selectedCount, totalFeesCount]);

  // Memoized currency option renderer
  const renderCurrencyOption = useCallback((curr: any) => (
    <Option key={curr.id} value={curr.id}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <img src={getCurrencyIcon(currencies, curr.id)} alt={curr.id} style={{ width: '16px', height: '16px' }} />
        <span>{toUpper(curr.id)}</span>
      </div>
    </Option>
  ), [currencies]);

  return (
    <Modal
      title='Add Withdraw Fees'
      visible={true}
      footer={modalFooter}
      onCancel={close}
      maskClosable={false}
      width={1200}
    >
      <div>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <p style={{ margin: 0, color: '#666' }}>
              Select currencies to add withdraw fees. You can add multiple fee amounts with different fee currencies for each selected currency.
            </p>
            <Space>
              <Button
                size="small"
                onClick={handleSelectAll}
              >
                Select All
              </Button>
              <Button
                size="small"
                onClick={handleClearAll}
              >
                Clear All
              </Button>
            </Space>
          </div>
        </div>
        <div>
          <Input
            placeholder='Search by currency...'
            prefix={<BsSearch style={{ color: '#bfbfbf' }} />}
            onChange={handleSearchChange}
            style={{ width: '300px' }}
            allowClear
          />
        </div>

        <div style={{
          maxHeight: '500px',
          overflowY: 'auto',
          border: '1px solid #f0f0f0',
          borderRadius: '8px',
          padding: '8px'
        }}>
          <List
            dataSource={filteredCurrencies}
            renderItem={(currency) => (
              <List.Item
                style={{
                  padding: '16px',
                  border: '1px solid #f0f0f0',
                  borderRadius: '8px',
                  marginBottom: '12px',
                  backgroundColor: currency.selected ? '#f6ffed' : '#fff'
                }}
              >
                <div style={{ width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Checkbox
                        checked={currency.selected}
                        onChange={(e) => handleCurrencyToggle(currency.id, e.target.checked)}
                      />

                      <img src={getCurrencyIcon(currencies, currency.id)} alt={currency.id} style={{ width: '24px', height: '24px' }} />

                      <span style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
                        {currency.id.toUpperCase()}
                      </span>
                    </div>

                    {currency.selected && (
                      <Button
                        size="small"
                        style={{ border: '2px solid green', color: 'green' }}
                        icon={<PlusOutlined />}
                        onClick={() => addFeeToCurrency(currency.id)}
                      >
                        Add Fee
                      </Button>
                    )}
                  </div>

                  {currency.selected && (
                    <div>
                      <Divider style={{ margin: '8px 0' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {currency.fees.map((fee, index) => (
                          <Card
                            key={fee.id}
                            size="small"
                            style={{ 
                              backgroundColor: '#fafafa',
                              border: '1px solid #d9d9d9'
                            }}
                            bodyStyle={{ padding: '12px' }}
                            extra={
                              currency.fees.length > 1 ? (
                                <Button
                                  type="text"
                                  size="small"
                                  danger
                                  icon={<DeleteOutlined />}
                                  onClick={() => removeFeeFromCurrency(currency.id, fee.id)}
                                />
                              ) : null
                            }
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <span style={{ fontSize: '12px', color: '#666', minWidth: '80px' }}>
                                Fee {index + 1}:
                              </span>
                              
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '12px', color: '#666' }}>Amount:</span>
                                <InputNumber
                                  size="small"
                                  value={fee.feeAmount}
                                  onChange={(value) => handleFeeAmountChange(currency.id, fee.id, value || 0)}
                                  precision={18}
                                  min={0}
                                  style={{ width: '320px' }}
                                  placeholder="0.00"
                                />
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '12px', color: '#666' }}>Currency:</span>
                                <Select
                                  size="small"
                                  value={fee.feeCurrency}
                                  onChange={(value) => handleFeeCurrencyChange(currency.id, fee.id, value)}
                                  style={{ width: '150px' }}
                                  showSearch
                                >
                                  {currencies.map(renderCurrencyOption)}
                                </Select>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </List.Item>
            )}
          />
        </div>
      </div>
    </Modal>
  );
}; 