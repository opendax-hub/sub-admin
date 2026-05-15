import { APP_BASE_URL } from '@/constants';
import { COIN_LIST, PAGE_SIZE } from '@/hooks/coinList/constants';
import { useDeleteCoinDetail } from '@/hooks/coinList/handleCoinList/useDeleteCoinDetail';
import { useEditCoinDetail } from '@/hooks/coinList/handleCoinList/useEditCoinDetail';
import { useFetchCoinList } from '@/hooks/coinList/handleCoinList/useFetchCoinList';
import { CoinDetail } from '@/hooks/coinList/type';
import {
  Button,
  Input,
  notification,
  Pagination,
  Popconfirm,
  Table,
} from 'antd';
import { toNumber } from 'lodash';
import { useRef, useState } from 'react';
import { useQueryClient } from 'react-query';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

function CoinList() {
  const navigate = useAppNavigate();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [positionEdit, setPositionEdit] = useState<number>(0);
  const [positionEditValue, setPositionEditValue] = useState<number>(0);
  const [focusTokenId, setFocusTokenId] = useState('');

  const { data, status } = useFetchCoinList({ page, search });
  const { mutate: coinListDelete, error } = useDeleteCoinDetail();
  const { mutate: coinListEdit } = useEditCoinDetail(focusTokenId);
  const coinList: CoinDetail[] = data?.data?.tokens || [];
  const { totalItemCount } = data?.data || {};
  coinList.sort((a, b) => a.position - b.position);

  function handleEditPosition(token: CoinDetail) {
    coinListEdit(
      { ...token, position: positionEditValue },
      {
        onSuccess() {
          queryClient.invalidateQueries({ queryKey: [COIN_LIST] });
          notification.success({
            message: 'Operation success',
          });
        },
        onError() {
          notification.error({
            message: 'Operation failed',
          });
        },
      }
    );
    setPositionEdit(0);
    setPositionEditValue(0);
    setFocusTokenId('');
  }

  const columns = [
    {
      title: 'Position',
      dataIndex: 'position',
      rowScope: 'row',
    },
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Currency Id',
      dataIndex: 'currencyId',
      key: 'currencyId',
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Release date',
      dataIndex: 'releaseDate',
      key: 'releaseDate',
    },
    {
      title: 'Maximum supply',
      dataIndex: 'maximumSupply',
      key: 'maximumSupply',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
  ];

  const list = coinList?.map((item, index: number) => {
    return {
      ...item,
      title: <div style={{ maxWidth: 500 }}>{item.title}</div>,
      maximumSupply: toNumber(item.maximumSupply),
      serial: index + 1,
      releaseDate: item.releaseDate.toString().substring(0, 10),
      action: (
        <>
          <div
            onClick={() =>
              navigate(`/${APP_BASE_URL}/coin-list/detail/${item.currencyId}`, {
                state: 'Coin List Detail',
              })
            }
            className='text-blue-500 cursor-pointer inline-block'
          >
            Detail
          </div>
          <div
            onClick={() =>
              navigate(`/${APP_BASE_URL}/coin-list/edit/${item.currencyId}`, {
                state: 'Coin List Edit',
              })
            }
            className='text-yellow-500 cursor-pointer inline-block ml-4'
          >
            Edit
          </div>
          <Popconfirm
            placement='topRight'
            title={`Are you sure to delete ${item.currencyId.toUpperCase()}?`}
            okText='Yes'
            onConfirm={() =>
              coinListDelete(item.id, {
                onSuccess() {
                  notification.success({
                    message: 'Operation success',
                  });
                },
                onError() {
                  notification.error({
                    message: 'Operation failed',
                  });
                },
              })
            }
          >
            <div className='text-red-500 cursor-pointer inline-block ml-4'>
              Delete
            </div>
          </Popconfirm>
        </>
      ),
      position: (
        <div
          onDoubleClick={() => {
            if (item.position != positionEdit) {
              setPositionEdit(item.position);
              setPositionEditValue(item.position);
              setFocusTokenId(item.id);
            }
          }}
        >
          {positionEdit === item.position ? (
            <Input
              autoFocus
              style={{ width: 65, height: 28, margin: -6 }}
              type='number'
              value={positionEditValue}
              onChange={(e) => setPositionEditValue(toNumber(e.target.value))}
              onPressEnter={() => handleEditPosition(item)}
              onBlur={() => {
                setPositionEdit(0);
                setPositionEditValue(0);
                setFocusTokenId('');
              }}
            />
          ) : (
            item.position
          )}
        </div>
      ),
    };
  });

  return (
    <>
      <div style={{ width: 700, marginBottom: 10, display: 'flex', gap: 20 }}>
        <Input.Search
          placeholder='Search coin'
          allowClear
          onSearch={(value) => setSearch(value)}
        />
        <Button
          onClick={() => queryClient.invalidateQueries(COIN_LIST)}
          type='primary'
        >
          Force refetch list
        </Button>
      </div>
      <Table
        columns={columns}
        loading={status === 'loading'}
        dataSource={list}
        pagination={{ total: totalItemCount, pageSize: PAGE_SIZE }}
        onChange={(pagination) => {
          if (pagination.current) setPage(pagination.current);
        }}
      />
    </>
  );
}

export default CoinList;
