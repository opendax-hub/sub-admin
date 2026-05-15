import React, { useCallback, useMemo, useState } from 'react';
import {
  Input,
  Button,
  notification,
  Table,
  Popconfirm,
  Space,
  Select,
  Radio,
} from 'antd';
import moment from 'moment';
import { useParams } from 'react-router-dom';
import { useFetchAirdropById } from '@/hooks/airdrop/hooks/airdropInfo/useFetchAirdropById';
import { IoMdArrowRoundBack } from 'react-icons/io';
import { BiAddToQueue, BiRefresh } from 'react-icons/bi';
import AddTaskModals from './modals/AddTaskModals';
import { useDeleteAirdropTask } from '@/hooks/airdrop/hooks/airdropTask/useDeleteAirdropTask';
import { format } from 'date-fns';
import { useDeleteAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useDeleteAirdrop';
import { toUpper } from 'lodash';
import { BsSearch } from 'react-icons/bs';
import { IAirdrop } from '@/hooks/airdrop/model/airdrop';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const { Option } = Select;
type opinion = 'task' | 'tag';
type search = 'name';

type ISearchState = {
  type: search;
  value: string;
  opinion: opinion;
  submit: boolean;
};
const DEFAULT: ISearchState = {
  type: 'name',
  value: '',
  opinion: 'task',
  submit: false,
};

const AirdropDetail: React.FC = () => {
  const { id } = useParams();
  const [modalstate, setModalState] = useState<{
    modalTask: boolean;
    modalTag: boolean;
    modalEdit: boolean;
  }>({
    modalTask: false,
    modalTag: false,
    modalEdit: false,
  });
  const [searchState, setSearchState] = useState<ISearchState>(DEFAULT);
  const { type, value, opinion, submit } = searchState;
  const navigate = useAppNavigate();
  const { mutateAsync: deleteAirdrop } = useDeleteAirdrop();
  const { data: fetchAirdrop, refetch } = useFetchAirdropById(`${id}`.trim());
  const { mutateAsync: deleteTask } = useDeleteAirdropTask();

  const Fetchtask = useMemo(() => {
    if (!fetchAirdrop) return [];
    return (
      fetchAirdrop?.gifts?.map((item) => {
        return {
          ...item,
          amount: item?.task?.amount || 0,
          taskName: item?.task?.taskName || '',
          taskType: item?.task?.taskType || '',
          taskId: item?.task?.taskId || '',
          createdAt: (
            <div>
              {item?.createdAt
                ? format(new Date(`${item?.createdAt}`), 'dd-MM-yyyy')
                : null}
            </div>
          ),
          depositAt: (
            <>
              {moment
                .utc(item?.task?.depositAt)
                .local()
                .format('HH:mm:ss DD-MM-YYYY')}
            </>
          ),
          currencyId: (
            <div className='flex items-center gap-3'>
              <img
                width={30}
                height={30}
                src={item?.task?.iconUrl || ''}
                alt={item?.task?.currencyId || ''}
              />
              <span>{item?.task?.currencyId?.toUpperCase()}</span>
            </div>
          ),
          remove: (
            <Button
              type='ghost'
              onClick={async () => {
                await deleteTask(`${item.taskId}`.trim());
                await refetch();
                notification.success({
                  message: `remove task ${item.taskId} successfully`,
                });
              }}
            >
              Remove
            </Button>
          ),
        };
      }) ?? []
    );
  }, [deleteTask, fetchAirdrop, refetch]);

  const TaskSource = useMemo(() => {
    const { modalTask } = modalstate;
    if (opinion === 'task' && !modalTask && submit) {
      if (type === 'name') {
        return Fetchtask.filter((item) =>
          item.taskName.toLocaleLowerCase().includes(value.toLocaleLowerCase())
        );
      }
    }
    return Fetchtask;
  }, [Fetchtask, type, value, opinion, submit]);

  const handleDelete = useCallback(async (id: string) => {
    await deleteAirdrop(id);
    notification.success({
      message: `Delete airdrop ${id} successfully`,
    });
    navigate('/airdrop');
  }, []);

  const handleSearch = useCallback(() => {
    setSearchState({
      ...searchState,
      submit: true,
    });
  }, [type, value, opinion, submit]);

  const handleRefetch = useCallback(() => {
    refetch();
    setSearchState(DEFAULT);
  }, []);

  const selectBefore = useMemo(
    () => (
      <Select
        defaultValue='name'
        className='select-before max-content'
        dropdownMatchSelectWidth={100}
        onChange={(value) => {
          setSearchState({ ...searchState, type: value as search, value: '' });
        }}
      >
        <Option value='name'>Name</Option>
      </Select>
    ),
    [searchState]
  );
  return (
    <div>
      <header className='flex items-center justify-between mx-0 my-2 bg-white p-2 rounded-md'>
        <div className='flex items-center gap-2'>
          <div className='flex items-center gap-2'>
            <IoMdArrowRoundBack
              className='text-4xl cursor-pointer mr-3'
              onClick={() => navigate(-1)}
            />
            <h2 className='m-0'>{`uid: ${id ? id : ''}`}</h2>
          </div>
          <div className=''>
            <Space direction='horizontal'>
              <Input
                addonBefore={selectBefore}
                placeholder='Search tags here .....'
                value={value}
                onChange={(e) =>
                  setSearchState({
                    ...searchState,
                    value: toUpper(e.target.value),
                  })
                }
                addonAfter={
                  <BsSearch cursor='pointer' onClick={handleSearch} />
                }
              />
              <div className='d-flex justify-content-end'>
                <Radio.Group
                  value={opinion}
                  onChange={(e) =>
                    setSearchState({ ...searchState, opinion: e.target.value })
                  }
                >
                  <Radio.Button value='task'>Task</Radio.Button>
                  <Radio.Button value='tag'>Tag</Radio.Button>
                  {/* Removed the 'task' option since it's not used in the logic */}
                </Radio.Group>
              </div>
            </Space>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <Popconfirm
            title={`Delete Airdrop ${id ? id : ''}`}
            onConfirm={() => {
              handleDelete(`${id}`.trim());
            }}
          >
            <Button danger>Delete</Button>
          </Popconfirm>

          <Button
            className='d-flex items-center justify-center gap-2 ml-auto'
            type='primary'
            htmlType='submit'
            onClick={handleRefetch}
          >
            <BiRefresh /> Refresh
          </Button>
        </div>
      </header>
      <div className=''>
        <div className='row justify-between '>
          <div className='max-w-3 bg-white rounded-sm '>
            <div className='p-4 d-flex items-center justify-between text-4xl'>
              <h3 className=''>Task</h3>
              <Button
                className='d-flex items-center justify-center gap-2 ml-auto'
                type='primary'
                htmlType='submit'
                onClick={() =>
                  setModalState({
                    ...modalstate,
                    modalTask: !modalstate.modalTask,
                  })
                }
              >
                <BiAddToQueue /> New Task
              </Button>
            </div>
            <Table columns={TaskColumns} dataSource={TaskSource}></Table>
          </div>
        </div>
      </div>
      <AddTaskModals
        open={modalstate.modalTask}
        setOpen={() =>
          setModalState({
            ...modalstate,
            modalTask: !modalstate.modalTask,
          })
        }
        airdropId={`${id}`}
        handleSubmit={() => {}}
        AirdropTaskCollum={TaskColumns}
        AirdropTaskValue={Fetchtask}
        AirdropRefetch={refetch}
      />
    </div>
  );
};
const TaskColumns = [
  {
    title: 'Currency ID',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'Task Name',
    dataIndex: 'taskName',
    key: 'taskName',
  },
  {
    title: 'Task Type',
    dataIndex: 'taskType',
    key: 'taskType',
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: 'CreatedAt',
    dataIndex: 'createdAt',
    key: 'createdAt',
  },
  {
    title: 'DepositAt',
    dataIndex: 'depositAt',
    key: 'depositAt',
  },
  {
    title: 'Remove',
    dataIndex: 'remove',
    key: 'remove',
    width: 100,
  },
];
export default AirdropDetail;
