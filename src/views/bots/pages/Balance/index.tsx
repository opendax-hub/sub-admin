import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { useGetHostBalance } from '@/hooks/bot/hooks/host/useGetBalance';
import { IChart } from '@/hooks/bot/model/host-balance';
import { Button, Input, Select, Space, Table, Tag } from 'antd';
import { toLower } from 'lodash';
import { BiRefresh } from 'react-icons/bi';
import { BsSearch } from 'react-icons/bs';
import { FaChartLine } from 'react-icons/fa';
import { PiChartLineDownBold } from 'react-icons/pi';
import { getDefaultProfitHostId } from "../../helpers";

type Search = 'currencyId';
const { Option } = Select;

const BalancePage = () => {
  const [searchState, setSearchState] = useState<{
    type: Search;
    value: string;
    submit: boolean;
  }>({
    type: 'currencyId',
    value: '',
    submit: false,
  });
  const [filter, setFilter] = useState<IChart>('default');
  const hostId = getDefaultProfitHostId();
  const { data, isLoading, refetch } = useGetHostBalance(hostId);
  const handleBalance = useCallback((value) => {
    const initValue = parseFloat(value);

    if (isNaN(initValue)) {
      return 'balance';
    } else if (initValue > 0) {
      return 'up';
    } else if (initValue < 0) {
      return 'down';
    } else {
      return 'balance';
    }
  }, []);

  const handleReset = useCallback(() => {
    refetch();
  }, []);

  const selectBefore = useMemo(
    () => (
      <Select
        defaultValue='currencyId'
        className='select-before max-content'
        dropdownMatchSelectWidth={100}
        onChange={(value) => {
          setSearchState({ ...searchState, type: value as Search, value: '' });
        }}
      >
        <Option value='currencyId'>Currency</Option>
      </Select>
    ),
    [searchState]
  );
  const balanceData = useMemo(() => {
    let initBalance = data || [];
    if (searchState.submit) {
      initBalance = initBalance.filter((item) =>
        String(item[searchState.type]).toLowerCase().includes(searchState.value)
      );
    }
    if (filter !== 'default') {
      initBalance = initBalance.filter(
        (item) => handleBalance(item.balance) === filter
      );
    }
    return initBalance;
  }, [filter, data, searchState.submit, searchState.type, searchState.value]);

  const balanceSourcer = useMemo(
    () =>
      balanceData
        .map((item) => {
          const initBalance = handleBalance(item.balance);
          if (initBalance === 'balance') {
            return null;
          }
          return {
            ...item,
            chart: (
              <div className='flex items-center gap-3'>
                {initBalance === 'up' ? (
                  <div className='flex items-center gap-3 text-green-700'>
                    <FaChartLine className='text-2xl' />
                    {initBalance.toUpperCase()}
                  </div>
                ) : (
                  <div className='flex items-center gap-3 text-red-600 '>
                    <PiChartLineDownBold className='text-2xl' />
                    {initBalance.toUpperCase()}
                  </div>
                )}
              </div>
            ),
            currencyId: (
              <div className='flex items-center gap-3'>
                <img
                  width={30}
                  height={30}
                  src={item?.iconUrl}
                  alt={item?.currencyId}
                />
                <span>{item?.currencyId.toUpperCase()}</span>
              </div>
            ),
            balance: <div className=''>{item?.balance}</div>,
          };
        })
        .filter((item): item is Exclude<typeof item, null> => item !== null),
    [balanceData]
  );

  return (
    <div>
      <h3>HOST UID: {hostId}</h3>
      <div className='header bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='header__search '>
          <div className='font-bold p-2'>Search</div>
          <Space direction='vertical'>
            <Input
              addonBefore={selectBefore}
              placeholder='Enter uid bot search.....'
              addonAfter={
                <BsSearch
                  onClick={() =>
                    setSearchState({ ...searchState, submit: true })
                  }
                  cursor='pointer'
                />
              }
              onChange={(e) =>
                setSearchState({
                  ...searchState,
                  value: toLower(e.target.value),
                })
              }
            />
          </Space>
          <div className='d-flex justify-content-end w-50'></div>
        </div>
        <div className='d-flex items-center gap-2'>
          <div className='d-flex flex-col  items-center'>
            <Tag color='green' className='p-3 font-bold'>
              ToTal {data ? data.length : 0}{' '}
            </Tag>
          </div>
          <div className=''>
            <div className='font-bold p-2'>Filter status</div>
            <Select
              value={filter}
              onChange={(value) => setFilter(value)}
              style={{ width: 120 }}
            >
              {balanceOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div>
          <div className=''>
            <div className='font-bold p-2'>ReFetch</div>
            <Button
              type='primary'
              size='small'
              className='d-flex gap-1 justify-content-center align-items-center'
              onClick={handleReset}
            >
              <BiRefresh fontSize='1.2rem' /> refetch
            </Button>
          </div>
        </div>
      </div>
      <Table
        columns={blanceColumns}
        loading={isLoading}
        dataSource={balanceSourcer}
        pagination={{
          pageSize: 50,
        }}
      />
    </div>
  );
};
const blanceColumns = [
  {
    title: 'Currency',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'chart',
    dataIndex: 'chart',
    key: 'chart',
  },
  {
    title: 'Balance',
    dataIndex: 'balance',
    key: 'balance',
  },
];
const balanceOptions: { value: IChart; label: string }[] = [
  { value: 'default', label: 'default' },
  { value: 'up', label: 'Up' },
  { value: 'down', label: 'Down' },
];
export default BalancePage;
