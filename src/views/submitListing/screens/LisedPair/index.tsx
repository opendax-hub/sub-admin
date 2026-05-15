import { useDeleteListedPair } from '@/hooks/submitListing/hooks/ListedPairs/useDeleteListedPair';
import { useFetchLisedPairs } from '@/hooks/submitListing/hooks/ListedPairs/useFetchLisedPairs';
import { useSwapLisedPairs } from '@/hooks/submitListing/hooks/ListedPairs/useSwapFetchLisedPairs';
import { Button, Image, notification, Popconfirm, Table } from 'antd';
import { format } from 'date-fns';
import { useCallback, useMemo, useState } from 'react';
import { AiOutlineArrowDown, AiOutlineArrowUp } from 'react-icons/ai';
import { BiAddToQueue, BiRefresh } from 'react-icons/bi';
import AddListedPairModal from './modals/AddListedPairModal';
import { SwapPosition } from '@/hooks/submitListing/models/SwapPosition';

enum Direction {
  Up = 'up',
  Down = 'down',
}

const LisedPair = () => {
  const { data, isLoading, refetch } = useFetchLisedPairs();
  const { mutateAsync: handleDeleteListedPair } = useDeleteListedPair();
  const [modelState, setModelState] = useState<boolean>(false);

  const { mutateAsync: handleSwapLisedPairs } = useSwapLisedPairs();

  const handleDelete = useCallback(
    async (id: string) => {
      await handleDeleteListedPair(id);
      await refetch();
      notification.success({
        message: 'Listed Pair Deleted',
        description: 'The listed pair has been successfully deleted.',
      });
    },
    [handleDeleteListedPair, refetch]
  );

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
            await handleSwapLisedPairs(position);
            break;
          case Direction.Down:
            if (position.targetPositionId === data?.length) return;
            notification.warning({
              message: 'Warning',
              description: 'Pleses waiting',
            });
            await handleSwapLisedPairs(position);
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

  const dataSource = useMemo(()=>{
    return data?.map((item, index) => {
      return {
        ...item,
        createdAt: format(new Date(item?.createAt || ''), 'yyyy-MM-dd'),
        currencyId: (
          <div className='d-flex items-center gap-2'>
            <Image width={20} height={20} src={item?.iconUrl || ''}></Image>
            <span className='font-bold'>{item.currencyId}</span>
          </div>
        ),
        action: (
          <Popconfirm
            title='Delete the Listed Pair?'
            okText='Yes'
            cancelText='No'
            onConfirm={() => handleDelete(`${item?.id}` || '0')}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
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
                  targetPositionId: data[index + 1]?.id || 0,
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
                  targetPositionId: data[index - 1]?.id || 0,
                })
              }
            />
          </div>
        ),
        key: index,
      };
    })
  },[data]);

  return (
    <div>
      <div className='header bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='header__search '>
          <div className='d-flex justify-content-end w-50'></div>
        </div>

        <div className='flex gap-2 items-center'>
        <div className=''>
            <div className='font-bold p-2'>Add listedPairs</div>
            <Button
              onClick={() => setModelState(true)}
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiAddToQueue fontSize='1.25rem' /> listedPairs
            </Button>
          </div>
          <div className=''>
            <div className='font-bold p-2'>Refesh</div>
            <Button
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiRefresh fontSize='1.25rem' /> Refresh
            </Button>
          </div>
          
        </div>
      </div>
      <div className=''>
        <Table dataSource={dataSource} columns={columns} loading={isLoading} />;
        <AddListedPairModal
          handleCancel={() => setModelState(false)}
          open={modelState}
          refetchLisedPairs={refetch}
        />
      </div>
    </div>
  );
};

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },

  {
    title: 'Currency ID',
    dataIndex: 'currencyId',
    key: 'currencyId',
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

export default LisedPair;
