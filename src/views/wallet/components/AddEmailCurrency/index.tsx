import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';
import { Button, Form, Modal, notification, Checkbox, Switch, List, Space } from 'antd';
import { useCreateEmailCurrency } from 'hooks/wallet/email-currencies';
import { toUpper } from 'lodash';
import React from 'react';
import { useRecoilValue } from 'recoil';
import { currenciesState } from 'recoils';

interface AddEmailCurrencyProps {
  close: () => void;
  existingEmailCurrencies?: string[];
}

interface CurrencyOption {
  id: string;
  selected: boolean;
  allowDepositEmail: boolean;
  allowWithdrawEmail: boolean;
}

export const AddEmailCurrency = (props: AddEmailCurrencyProps) => {
  const { close, existingEmailCurrencies = [] } = props;
  const mutation = useCreateEmailCurrency();

  // recoils
  const currencies = useRecoilValue(currenciesState);

  // State for selected currencies
  const [selectedCurrencies, setSelectedCurrencies] = React.useState<CurrencyOption[]>([]);

  // Initialize currencies when component mounts
  React.useEffect(() => {
    if (currencies) {
      // Filter out currencies that already have email configurations
      const availableCurrencies = currencies.filter(currency => 
        !existingEmailCurrencies.includes(currency.id)
      );
      
      setSelectedCurrencies(
        availableCurrencies.map(currency => ({
          id: currency.id,
          selected: false,
          allowDepositEmail: true,
          allowWithdrawEmail: true,
        }))
      );
    }
  }, [currencies, existingEmailCurrencies]);

  React.useEffect(() => {
    if (mutation.isSuccess) {
      close();
      notification.success({
        message: 'Add email currencies success',
      });
    }
    if (mutation.error) {
      notification.warn({
        message: 'Add email currencies failed',
      });
    }
  }, [mutation.isSuccess, mutation.error, close]);

  const handleCurrencyToggle = (currencyId: string, checked: boolean) => {
    setSelectedCurrencies(prev => 
      prev.map(currency => 
        currency.id === currencyId 
          ? { ...currency, selected: checked }
          : currency
      )
    );
  };

  const handleDepositToggle = (currencyId: string, checked: boolean) => {
    setSelectedCurrencies(prev => 
      prev.map(currency => 
        currency.id === currencyId 
          ? { ...currency, allowDepositEmail: checked }
          : currency
      )
    );
  };

  const handleWithdrawToggle = (currencyId: string, checked: boolean) => {
    setSelectedCurrencies(prev => 
      prev.map(currency => 
        currency.id === currencyId 
          ? { ...currency, allowWithdrawEmail: checked }
          : currency
      )
    );
  };

  const handleSubmit = () => {
    const currenciesToAdd = selectedCurrencies.filter(currency => currency.selected);
    
    if (currenciesToAdd.length === 0) {
      notification.warn({
        message: 'Please select at least one currency',
      });
      return;
    }

    // Create multiple email currencies
    currenciesToAdd.forEach(currency => {
      mutation.mutate({
        currency_id: currency.id,
        allow_deposit_email: currency.allowDepositEmail,
        allow_withdraw_email: currency.allowWithdrawEmail,
      });
    });
  };

    const selectedCount = selectedCurrencies.filter(currency => currency.selected).length;

  return (
    <Modal
      title='Add Email Currencies'
      visible={true}
      footer={[
        <Button key="cancel" onClick={close}>
          Cancel
        </Button>,
        <Button 
          key="submit" 
          type="primary" 
          onClick={handleSubmit}
          disabled={mutation.isLoading || selectedCount === 0}
        >
          {mutation.isLoading ? 'Adding...' : `Add ${selectedCount} Currency${selectedCount !== 1 ? 's' : ''}`}
        </Button>
      ]}
      onCancel={close}
      maskClosable={false}
      width={800}
    >
      <div>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <p style={{ margin: 0, color: '#666' }}>
              Select currencies to add email configurations. All settings default to enabled.
            </p>
            <Space>
              <Button 
                size="small" 
                onClick={() => {
                  setSelectedCurrencies(prev => 
                    prev.map(currency => ({ ...currency, selected: true }))
                  );
                }}
              >
                Select All
              </Button>
              <Button 
                size="small" 
                onClick={() => {
                  setSelectedCurrencies(prev => 
                    prev.map(currency => ({ ...currency, selected: false }))
                  );
                }}
              >
                Clear All
              </Button>
            </Space>
          </div>
        </div>
        
        <div style={{ 
          maxHeight: '400px', 
          overflowY: 'auto',
          border: '1px solid #f0f0f0',
          borderRadius: '8px',
          padding: '8px'
        }}>
          <List
            dataSource={selectedCurrencies}
            renderItem={(currency) => (
            <List.Item
              style={{
                padding: '12px',
                border: '1px solid #f0f0f0',
                borderRadius: '8px',
                marginBottom: '8px',
                backgroundColor: currency.selected ? '#f6ffed' : '#fff'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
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
                  <Space>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '12px', color: '#666' }}>Deposit:</span>
                      <Switch
                        size="small"
                        checked={currency.allowDepositEmail}
                        onChange={(checked) => handleDepositToggle(currency.id, checked)}
                      />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '12px', color: '#666' }}>Withdraw:</span>
                      <Switch
                        size="small"
                        checked={currency.allowWithdrawEmail}
                        onChange={(checked) => handleWithdrawToggle(currency.id, checked)}
                      />
                    </div>
                  </Space>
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