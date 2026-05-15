import { useDeleteBlockChainType } from '@/hooks/submitListing/hooks/BlockChainTypes/useDeleteBlockChainType';
import { useFetchBlockChainType } from '@/hooks/submitListing/hooks/BlockChainTypes/useFetchBlockChainType';
import { useSwapBlockChainType } from '@/hooks/submitListing/hooks/BlockChainTypes/useSwapBlockChainType';
import { IBlockchainType } from '@/hooks/submitListing/models/BlockChainType';
import { SwapPosition } from '@/hooks/submitListing/models/SwapPosition';
import { Button, Input, notification, Popconfirm, Space, Table } from 'antd';
import { useCallback, useMemo, useState } from 'react';
import { AiOutlineArrowDown, AiOutlineArrowUp } from 'react-icons/ai';
import { BiAddToQueue } from 'react-icons/bi';
import { BsSearch } from 'react-icons/bs';
import { BlockchainTypeModal } from './modals/BlockchainTypeModal';

enum Direction {
  Up = 'up',
  Down = 'down',
}

const BlockchainType = () => {
  const { data, isLoading, refetch } = useFetchBlockChainType();
  const { mutateAsync: handleDeleteBlockChainType } = useDeleteBlockChainType();
  const { mutateAsync: handleSwapBlockChainType } = useSwapBlockChainType();
  const [modalState, setModalState] = useState<{
    visible: boolean;
    blockChainType?: IBlockchainType;
  }>({
    visible: false,
    blockChainType: undefined,
  });

  const [searchState, setSearchState] = useState<{
    open: boolean;
    value: string;
    data: IBlockchainType[];
  }>({
    open: false,
    value: '',
    data: [],
  });

  const handleDelete = useCallback(async (id: string) => {
    await handleDeleteBlockChainType(id);
    refetch();
  }, []);

  const handleSearch = useCallback(() => {
    const SearchData =
      data?.filter((item) =>
        item.name
          ?.toLocaleLowerCase()
          .includes(searchState.value?.toLocaleLowerCase())
      ) || [];
    setSearchState({ ...searchState, data: SearchData, open: true });
  }, [searchState, data]);

  const handleSwapPosition = useCallback(
    async (index: number, direction: Direction, position: SwapPosition) => {
      try {
        switch (direction) {
          case Direction.Up:
            if (position.currentPositionId === 0) return;
            notification.warning({
              message: 'Warning',
              description: 'Pleses waiting',
            });
            await handleSwapBlockChainType(position);
            break;
          case Direction.Down:
            if (position.targetPositionId === data?.length) return;
            notification.warning({
              message: 'Warning',
              description: 'Pleses waiting',
            });
            await handleSwapBlockChainType(position);
            break;
          default:
            break;
        }
      } catch (error) {
        notification.error({
          message: 'Error',
          description: 'Failed to swap position',
        });
      } finally {
        refetch();
      }
    },
    [data]
  );

  const filterData = useMemo(() => {
    if (searchState.open) return searchState.data;
    return data;
  }, [searchState, data]);

  const dataSource = useMemo(() => {
    return filterData?.map((item, index) => {
      return {
        ...item,
        action: (
          <div className='d-flex items-center gap-3'>
            <Button
              type='primary'
              onClick={() => {
                setModalState({ visible: true, blockChainType: item });
              }}
            >
              Edit
            </Button>
            <Popconfirm
              title='Delete the BlockchainType'
              okText='Yes'
              cancelText='No'
              onConfirm={() => handleDelete(`${item?.id}` || '0')}
            >
              <Button danger>Delete</Button>
            </Popconfirm>
          </div>
        ),
        position: (
          <div className='d-flex items-center justify-center gap-2'>
            <Button
              type='ghost'
              shape='circle'
              icon={<AiOutlineArrowDown />}
              onClick={() =>
                handleSwapPosition(index, Direction.Up, {
                  currentPositionId: Number(item.id),
                  targetPositionId: filterData[index + 1]?.id || 0,
                })
              }
            />
            <Button
              type='ghost'
              shape='circle'
              icon={<AiOutlineArrowUp />}
              onClick={() =>
                handleSwapPosition(index, Direction.Down, {
                  currentPositionId: Number(item.id),
                  targetPositionId: filterData[index - 1]?.id || 0,
                })
              }
            />
          </div>
        ),
      };
    });
  }, [data, modalState, filterData]);

  return (
    <div>
      <div className='header bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='header__search '>
          <div className='font-bold p-2'>Search</div>
          <Space direction='vertical'>
            <Input
              placeholder='Enter uid bot search.....'
              value={searchState.value}
              onChange={(e) => {
                setSearchState({
                  ...searchState,
                  value: e.target.value,
                });
              }}
              addonAfter={
                <BsSearch cursor='pointer' onClick={() => handleSearch()} />
              }
            />
          </Space>
          <div className='d-flex justify-content-end w-50'></div>
        </div>

        <div className='flex gap-2 items-center'>
          <div className=''>
            <div className='font-bold p-2'>New BlockChainType</div>
            <Button
              onClick={() => {
                setModalState({ visible: true, blockChainType: undefined });
              }}
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiAddToQueue fontSize='1.25rem' /> blockChain
            </Button>
          </div>

          <div className=''></div>
        </div>
      </div>
      <Table
        dataSource={dataSource}
        columns={columns}
        loading={isLoading}
        pagination={{ pageSize: 50 }}
      />
      ;
      <BlockchainTypeModal
        blockchainType={modalState.blockChainType}
        visible={modalState.visible}
        feFetch={refetch}
        onCancel={() => {
          setModalState({ visible: false, blockChainType: undefined });
        }}
      />
    </div>
  );
};

export default BlockchainType;

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
  },
  {
    title: 'Label',
    dataIndex: 'label',
    key: 'label',
  },
  {
    title: 'Created At',
    dataIndex: 'createAt',
    key: 'createAt',
  },
  {
    title: 'Position',
    dataIndex: 'position',
    key: 'position',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];
