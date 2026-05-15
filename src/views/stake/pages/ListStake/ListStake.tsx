import { useDeleteStake } from '@/hooks/stake/handleStake/useDeleteStake';
import { useFetchStake } from '@/hooks/stake/handleStake/useFetchStakes';
import { Input, Modal, Radio, Table, notification } from 'antd';
import { useState } from 'react';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

import { formatDate } from '@/helpers/formatDate';
import TableAction from '../../components/TableAction';
import { APP_BASE_URL } from '@/constants';
import { ENDED, PAGESIZE, RUNNING, UPCOMING } from '../../constants';
import { formatNumber } from '@/helpers/formatNumber';

export const ListStake = () => {
  const [api, contextHolder] = notification.useNotification();
  const navigate = useAppNavigate();
  const [search, setSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [statusState, setStatusState] = useState<string>('');
  const { data, isLoading } = useFetchStake(search, page, statusState);

  ///deleteStake
  const { mutate } = useDeleteStake();
  const [isDeleteModalVisible, setIsDeleteModalVisible] =
    useState<boolean>(false);
  const [deleteSelectedId, setDeleteSelectedId] = useState<string>('');
  const handleDelete = () => {
    mutate(deleteSelectedId, {
      onSuccess() {
        notification.success({
          message: 'Deleted successfully',
        });
      },
      onError() {
        notification.error({
          message: 'Delete failed',
        });
      },
    });
    setIsDeleteModalVisible(false);
  };
  const handleCancel = () => {
    setIsDeleteModalVisible(false);
  };
  const showModal = (id: string) => {
    setIsDeleteModalVisible(true);
    setDeleteSelectedId(id);
  };

  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Stake ID',
      dataIndex: 'stake_id',
      key: 'stake_id',
    },
    {
      title: 'Staking name',
      dataIndex: 'staking_name',
      key: 'staking_name',
    },
    {
      title: 'Currency',
      dataIndex: 'currency_id',
      key: 'currency_id',
    },

    {
      title: 'Total',
      dataIndex: 'total_amount',
      key: 'total_amount',
    },
    {
      title: 'Active',
      dataIndex: 'active',
      key: 'active',
    },
    {
      title: 'Start Time',
      dataIndex: 'start_time',
      key: 'start_time',
    },
    {
      title: 'End Time',
      dataIndex: 'end_time',
      key: 'end_time',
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
  const list = data?.data.map((item, index) => {
    return {
      key: index,
      serial: (page - 1) * PAGESIZE + index + 1,
      stake_id: item.stake_id,
      staking_name: item.staking_name,
      currency_id: item.currency_id.toLocaleUpperCase(),
      start_time: formatDate(item.start_time),
      end_time: formatDate(item.end_time),
      total_amount: formatNumber(Number(item.total_amount)),
      active: Number(item.active) === 1 ? 'Active' : 'UnActive',

      detail: (
        <span
          className='text-blue-500 cursor-pointer'
          onClick={() =>
            navigate(`/${APP_BASE_URL}/stake/detail/${item?.stake_id}`, {
              state: 'Stake Detail',
            })
          }
        >
          Detail
        </span>
      ),

      action: <TableAction id={item.stake_id} showModal={showModal} />,
    };
  });
  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: data?.total,
    onChange: (page: number) => {
      setPage(page);
    },
  };
  const renderListStake = () => {
    return (
      <>
        <div style={{ overflowX: 'auto' }}>
          <Table
            dataSource={list}
            columns={columns}
            pagination={paginationConfig}
            loading={isLoading}
            scroll={{ x: true }}
          />
        </div>

        <Modal
          title='Confirm Delete'
          open={isDeleteModalVisible}
          onOk={handleDelete}
          onCancel={handleCancel}
        >
          <p>Are you sure you want to delete this stake?</p>
        </Modal>
      </>
    );
  };

  return (
    <>
      {contextHolder}
      <div>
        <div className='flex justify-between items-center  gap-2'>
          <Input.Search
            style={{ width: 300 }}
            placeholder='Enter stake id to search'
            enterButton
            allowClear
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <div>
            <Radio.Group
              value={statusState}
              onChange={(e) => {
                setStatusState(e.target.value);
                setPage(1);
              }}
            >
              <Radio.Button value=''>List Of Stake</Radio.Button>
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
        <div className='mt-3'>{renderListStake()}</div>
      </div>
    </>
  );
};
