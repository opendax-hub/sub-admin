import { formatDate } from '@/helpers/formatDate';
import { ENDED, PAGESIZE, RUNNING, UPCOMING } from '../../constants';
import { formatNumber } from '@/helpers/formatNumber';
import { APP_BASE_URL } from '@/constants';
import { Button, Input, Radio, Table } from 'antd';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { useEffect, useState } from 'react';
import {
  LendingAttribute,
  useFetchLendingList,
} from '@/hooks/lending/handleLending/useFetchListLending';
import { useFetchHistoriesToday } from '@/hooks/lending/histories/useFetchTotalHistoriesToday';
import { addDays } from 'date-fns';
const statusColor = (status: string) => {
  switch (status.toUpperCase()) {
    case RUNNING:
      return '#32CD32';
    case UPCOMING:
      return '#cb7f14';
    case ENDED:
      return '#FF0000';
  }
};
const ListLending = () => {
  const navigate = useAppNavigate();
  const { data: registerData, isLoading: registerLoading } =
    useFetchHistoriesToday(new Date().toDateString());
  const { data, isLoading } = useFetchLendingList();
  let lendings = data?.data?.lendings;
  const [lendingsData, setLendingsData] = useState<LendingAttribute[]>([]);
  useEffect(() => {
    setLendingsData(lendings as LendingAttribute[]);
  }, [lendings]);
  const onSearch = (id: string) => {
    const filteredData = id
      ? lendings?.filter((item) => String(item.id) === id.trim())
      : (lendings as LendingAttribute[]);
    setLendingsData(filteredData as LendingAttribute[]);
  };
  const onFilterStatus = (status: string) => {
    setLendingsData(lendings as LendingAttribute[]);
    const filteredData = status
      ? lendings?.filter((item) => item.status === status)
      : (lendings as LendingAttribute[]);
    setLendingsData(filteredData as LendingAttribute[]);
  };

  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Lending ID',
      dataIndex: 'lendingId',
      key: 'lendingId',
    },
    {
      title: 'Lending name',
      dataIndex: 'lendingName',
      key: 'lendingName',
    },
    {
      title: 'Currency',
      dataIndex: 'currencyId',
      key: 'currencyId',
    },

    {
      title: 'Total',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
    },
    {
      title: 'Active',
      dataIndex: 'active',
      key: 'active',
    },
    {
      title: 'Start Time',
      dataIndex: 'startTime',
      key: 'startTime',
    },
    {
      title: 'End Time',
      dataIndex: 'endTime',
      key: 'endTime',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      dataIndex: 'detail',
      key: 'detail',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
  ];
  const list = lendingsData?.map((item, index) => {
    return {
      key: index,
      serial: index + 1,
      lendingId: item.id,
      lendingName: item.name,
      currencyId: item.currencyId.toLocaleUpperCase(),
      startTime: formatDate(item.startTime),
      endTime: formatDate(item.endTime),
      totalAmount: formatNumber(Number(item.totalAmount)),
      status: (
        <span style={{ color: statusColor(item.status) }}>{item.status}</span>
      ),
      active:
        Number(item.active) === 1 ? (
          <span style={{ color: '#32CD32' }}>Active</span>
        ) : (
          <span style={{ color: '#cb7f14' }}>UnActive</span>
        ),

      detail: (
        <span
          className='text-blue-500 cursor-pointer'
          onClick={() =>
            navigate(`/${APP_BASE_URL}/lending/detail/${item?.id}`, {
              state: 'Lending Detail',
            })
          }
        >
          Detail
        </span>
      ),

      action: (
        <div className='flex items-center gap-2'>
          <Button
            onClick={() =>
              navigate(`/${APP_BASE_URL}/lending/edit/${item.id}`, {
                state: 'Edit Lending',
              })
            }
            type='primary'
          >
            Edit
          </Button>
        </div>
      ),
    };
  });

  const renderListLending = () => {
    return (
      <>
        <div style={{ overflowX: 'auto' }}>
          <Table
            loading={isLoading}
            dataSource={list}
            columns={columns}
            pagination={{ pageSize: PAGESIZE }}
          />
        </div>
      </>
    );
  };

  return (
    <div>
      <div className=' flex justify-between items-center  gap-2 mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onSearch={onSearch}
          placeholder='Enter lending id to search'
          enterButton
          allowClear
        />

        <div>
          <span className='font-bold mr-3 p-3 bg-white rounded'>
            New lendings:{' '}
            {registerLoading ? (
              'loading...'
            ) : (
              <Button
                type='link'
                onClick={() =>
                  navigate(
                    `/${APP_BASE_URL}/lending/histories/all?startDate=${addDays(
                      new Date(),
                      -1
                    ).toDateString()}&endDate=${new Date().toDateString()}`,
                    { state: 'Histories of day' }
                  )
                }
              >
                {registerData?.data?.totalHistoriesToday}
              </Button>
            )}{' '}
          </span>
          <Radio.Group
            onChange={(e) => {
              onFilterStatus(e.target.value);
            }}
          >
            <Radio.Button value=''>Lendings</Radio.Button>
            <Radio.Button style={{ color: '#cb7f14' }} value={UPCOMING}>
              Upcoming
            </Radio.Button>
            <Radio.Button style={{ color: '#32CD32' }} value={RUNNING}>
              Running
            </Radio.Button>
            <Radio.Button style={{ color: '#FF0000	' }} value={ENDED}>
              Ended
            </Radio.Button>
          </Radio.Group>
        </div>
      </div>
      {renderListLending()}
    </div>
  );
};

export default ListLending;
