import { getCurrencyIcon } from '@/helpers/getCurrencyIcon';
import { currenciesState } from '@/recoils';
import { Button, Input, Space, Table, Tag, notification, Switch, Tooltip, Dropdown, Menu, Modal } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { useDeleteEmailCurrency, useFetchEmailCurrencies, useUpdateEmailCurrency } from 'hooks/wallet/email-currencies';
import { toLower } from 'lodash';
import React, { useState } from 'react';
import { BsSearch } from 'react-icons/bs';
import { useRecoilValue } from 'recoil';
import { AddEmailCurrency, UpdateEmailCurrency } from 'views/wallet/components';

export interface IEmailCurrencyRow {
  key: number;
  id: number;
  currencyId: string;
  allowDepositEmail: boolean;
  allowWithdrawEmail: boolean;
  createdAt: string;
  updatedAt: string;
}

const PAGE = 1;
const SIZE = 10;

const EmailCurrenciesPage = () => {
  // API
  const currencies = useRecoilValue(currenciesState);
  const queryAllEmailCurrencies = useFetchEmailCurrencies();
  const mutationDelete = useDeleteEmailCurrency();
  const mutationUpdate = useUpdateEmailCurrency();

  // init state
  const [pagination, SetPagination] = useState({
    current: PAGE,
    pageSize: SIZE,
  });
  const [selectedEmailCurrency, setSelectedEmailCurrency] = useState<IEmailCurrencyRow>();
  const [openModalAdd, setOpenModalAdd] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // ! Handle data render
  const dataRender = React.useMemo(() => {
    const emailCurrencies = queryAllEmailCurrencies.data || [];
    return emailCurrencies.map((item, index) => ({
      key: item.id, // Use actual ID as key for better selection
      id: item.id,
      currencyId: item.currencyId,
      allowDepositEmail: item.allowDepositEmail,
      allowWithdrawEmail: item.allowWithdrawEmail,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [queryAllEmailCurrencies.data]);

  // Get existing email currency IDs for filtering
  const existingEmailCurrencyIds = React.useMemo(() => {
    return new Set(dataRender.map(item => item.currencyId));
  }, [dataRender]);

  // Bulk actions
  const handleBulkEnableDeposit = () => {
    selectedRowKeys.forEach((key) => {
      const item = dataRender.find((row) => row.key === key);
      if (item && !item.allowDepositEmail) {
        mutationUpdate.mutate({
          id: Number(item.id),
          allow_deposit_email: true,
          allow_withdraw_email: Boolean(item.allowWithdrawEmail),
        });
      }
    });
    setSelectedRowKeys([]);
  };

  const handleBulkDisableDeposit = () => {
    selectedRowKeys.forEach((key) => {
      const item = dataRender.find((row) => row.key === key);
      if (item && item.allowDepositEmail) {
        mutationUpdate.mutate({
          id: Number(item.id),
          allow_deposit_email: false,
          allow_withdraw_email: Boolean(item.allowWithdrawEmail),
        });
      }
    });
    setSelectedRowKeys([]);
  };

  const handleBulkEnableWithdraw = () => {
    selectedRowKeys.forEach((key) => {
      const item = dataRender.find((row) => row.key === key);
      if (item && !item.allowWithdrawEmail) {
        mutationUpdate.mutate({
          id: Number(item.id),
          allow_deposit_email: Boolean(item.allowDepositEmail),
          allow_withdraw_email: true,
        });
      }
    });
    setSelectedRowKeys([]);
  };

  const handleBulkDisableWithdraw = () => {
    selectedRowKeys.forEach((key) => {
      const item = dataRender.find((row) => row.key === key);
      if (item && item.allowWithdrawEmail) {
        mutationUpdate.mutate({
          id: Number(item.id),
          allow_deposit_email: Boolean(item.allowDepositEmail),
          allow_withdraw_email: false,
        });
      }
    });
    setSelectedRowKeys([]);
  };

  const handleBulkDelete = () => {
    Modal.confirm({
      title: 'Confirm Bulk Delete',
      content: `Are you sure you want to delete ${selectedRowKeys.length} email currency configuration${selectedRowKeys.length !== 1 ? 's' : ''}? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: () => {
        selectedRowKeys.forEach((key) => {
          const item = dataRender.find((row) => row.key === key);
          if (item) {
            mutationDelete.mutate({ id: Number(item.id) });
          }
        });
        setSelectedRowKeys([]);
      },
    });
  };

  const columns: ColumnsType<IEmailCurrencyRow> = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      key: 'serial',
      render: (_1: any, _2: any, index: number) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
      render: (currencyId: string, record: IEmailCurrencyRow) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={getCurrencyIcon(currencies, currencyId)} alt={currencyId} style={{ width: '24px', height: '24px' }} />
          <div>
            <div style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
              {currencyId.toUpperCase()}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.allowDepositEmail && record.allowWithdrawEmail ? 'All emails enabled' :
                record.allowDepositEmail ? 'Deposit emails only' :
                  record.allowWithdrawEmail ? 'Withdraw emails only' : 'No emails enabled'}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Deposit Email',
      dataIndex: 'allowDepositEmail',
      key: 'allowDepositEmail',
      render: (allowDepositEmail: boolean, record: IEmailCurrencyRow) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tooltip title={allowDepositEmail ? 'Disable deposit emails' : 'Enable deposit emails'}>
            <Switch
              checked={allowDepositEmail}
              size="small"
              loading={mutationUpdate.isLoading}
              onChange={(checked) => {
                mutationUpdate.mutate({
                  id: Number(record.id),
                  allow_deposit_email: Boolean(checked),
                  allow_withdraw_email: Boolean(record.allowWithdrawEmail),
                });
              }}
            />
          </Tooltip>
          <Tag color={allowDepositEmail ? 'green' : 'red'} style={{ margin: 0 }}>
            {allowDepositEmail ? 'Enabled' : 'Disabled'}
          </Tag>
        </div>
      ),
    },
    {
      title: 'Withdraw Email',
      dataIndex: 'allowWithdrawEmail',
      key: 'allowWithdrawEmail',
      render: (allowWithdrawEmail: boolean, record: IEmailCurrencyRow) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tooltip title={allowWithdrawEmail ? 'Disable withdraw emails' : 'Enable withdraw emails'}>
            <Switch
              checked={allowWithdrawEmail}
              size="small"
              loading={mutationUpdate.isLoading}
              onChange={(checked) => {
                mutationUpdate.mutate({
                  id: Number(record.id),
                  allow_deposit_email: Boolean(record.allowDepositEmail),
                  allow_withdraw_email: Boolean(checked),
                });
              }}
            />
          </Tooltip>
          <Tag color={allowWithdrawEmail ? 'green' : 'red'} style={{ margin: 0 }}>
            {allowWithdrawEmail ? 'Enabled' : 'Disabled'}
          </Tag>
        </div>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt: string) => new Date(createdAt).toLocaleDateString(),
    },
    {
      title: 'Updated At',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (updatedAt: string) => new Date(updatedAt).toLocaleDateString(),
    },
    {
      title: 'Action',
      dataIndex: 'Action',
      key: 'Action',
      render: (_, emailCurrency) => {
        return (
          <div className='d-flex justify-content-start'>
            <Button
              type='primary'
              onClick={() => {
                setSelectedEmailCurrency(emailCurrency);
              }}
            >
              Update
            </Button>
            <Button
              type='ghost'
              style={{
                marginLeft: '1rem',
              }}
              onClick={() => {
                mutationDelete.mutate({ id: Number(emailCurrency.id) });
              }}
            >
              Remove
            </Button>
          </div>
        );
      },
    },
  ];

  React.useEffect(() => {
    if (mutationDelete.isSuccess) {
      notification.success({
        message: 'Delete email currency success',
      });
    }
    if (mutationDelete.error) {
      notification.warn({
        message: 'Delete email currency failed',
      });
    }
  }, [mutationDelete.isSuccess, mutationDelete.error]);

  React.useEffect(() => {
    if (mutationUpdate.isSuccess) {
      notification.success({
        message: 'Update email currency success',
      });
    }
    if (mutationUpdate.error) {
      notification.warn({
        message: 'Update email currency failed',
      });
    }
  }, [mutationUpdate.isSuccess, mutationUpdate.error]);

  return (
    <div className='wallet-email-currencies'>
      {/* Summary Stats */}
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '16px',
        padding: '16px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
            {dataRender.length}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>Total Currencies</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
            {dataRender.filter(item => item.allowDepositEmail).length}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>Deposit Emails</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fa8c16' }}>
            {dataRender.filter(item => item.allowWithdrawEmail).length}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>Withdraw Emails</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#722ed1' }}>
            {dataRender.filter(item => item.allowDepositEmail && item.allowWithdrawEmail).length}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>All Enabled</div>
        </div>
      </div>

      <div
        className='d-flex w-100 mb-3'
        style={{
          justifyContent: 'space-between',
        }}
      >
        <Space direction='vertical'>
          <Input
            placeholder='Search currency in here .....'
            addonAfter={<BsSearch cursor='pointer' />}
            onChange={(event) => setSearchValue(event.target.value)}
          />
        </Space>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {selectedRowKeys.length > 0 && (
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item key="enable-deposit" onClick={handleBulkEnableDeposit}>
                    Enable Deposit Emails ({selectedRowKeys.length})
                  </Menu.Item>
                  <Menu.Item key="disable-deposit" onClick={handleBulkDisableDeposit}>
                    Disable Deposit Emails ({selectedRowKeys.length})
                  </Menu.Item>
                  <Menu.Item key="enable-withdraw" onClick={handleBulkEnableWithdraw}>
                    Enable Withdraw Emails ({selectedRowKeys.length})
                  </Menu.Item>
                  <Menu.Item key="disable-withdraw" onClick={handleBulkDisableWithdraw}>
                    Disable Withdraw Emails ({selectedRowKeys.length})
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item
                    key="delete"
                    onClick={handleBulkDelete}
                    style={{ color: '#ff4d4f' }}
                  >
                    Delete Selected ({selectedRowKeys.length})
                  </Menu.Item>
                </Menu>
              }
            >
              <Button>
                Bulk Actions ({selectedRowKeys.length})
              </Button>
            </Dropdown>
          )}
          <Button type='primary' onClick={() => setOpenModalAdd(true)}>
            + ADD EMAIL CURRENCY
          </Button>
        </div>
      </div>
      <Table
        rowSelection={{
          selectedRowKeys,
          onChange: (newSelectedRowKeys) => {
            setSelectedRowKeys(newSelectedRowKeys);
          },
          getCheckboxProps: (record) => ({
            disabled: false,
            name: record.currencyId,
          }),
        }}
        columns={columns}
        loading={queryAllEmailCurrencies.isLoading || mutationDelete.isLoading || mutationUpdate.isLoading}
        dataSource={dataRender
          .filter((emailCurrency) =>
            toLower(emailCurrency.currencyId).includes(toLower(searchValue))
          )
          .sort((prev, next) => +next.id - +prev.id)}
        pagination={{
          ...pagination,
          total: dataRender.length || 0,
        }}
        onChange={(pagination) => {
          SetPagination({
            current: pagination.current || PAGE,
            pageSize: pagination.pageSize || SIZE,
          });
        }}
      />
      {selectedEmailCurrency && (
        <UpdateEmailCurrency
          id={selectedEmailCurrency.id}
          currencyId={selectedEmailCurrency.currencyId}
          allowDepositEmail={selectedEmailCurrency.allowDepositEmail}
          allowWithdrawEmail={selectedEmailCurrency.allowWithdrawEmail}
          reset={() => setSelectedEmailCurrency(undefined)}
        />
      )}
      {openModalAdd && (
        <AddEmailCurrency
          close={() => setOpenModalAdd(false)}
          existingEmailCurrencies={dataRender.map(item => item.currencyId)}
        />
      )}
    </div>
  );
};

export default EmailCurrenciesPage; 