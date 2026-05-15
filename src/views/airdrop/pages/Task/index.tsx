import React, { useCallback, useMemo, useState } from 'react';
import { useFetchAllTask } from '@/hooks/airdrop/hooks/task/useFetchAllTask';
import { Button, Image, Input, Select, Space, Table } from 'antd';
import { BsSearch } from 'react-icons/bs';
import { BiAddToQueue, BiEdit, BiRefresh } from 'react-icons/bi';
import EditTaskModal from './modals/EditTaskModal';
import {
  useDeleteTaskById,
} from '@/hooks/airdrop/hooks/task/useDeleteTaskById';
import moment from 'moment';

type Search = 'id' | 'name';

const { Option } = Select;

const Task: React.FC = (props) => {
  const { data: tasks, refetch: refetchTask } = useFetchAllTask();
  const { mutateAsync: deleteAirdropTask } = useDeleteTaskById();
  const [searchState, setSearchState] = useState<{
    type: Search;
    value: string;
    submit: boolean;
  }>({
    type: 'name',
    value: '',
    submit: false,
  });
  const [modalState, setModalState] = useState<{
    taskId: string;
    open: boolean;
  }>({
    taskId: '',
    open: false,
  });
  const { type, value, submit } = searchState;

  const handleSearch = useCallback(() => {
    setSearchState({
      ...searchState,
      submit: true,
    });
  }, [type, value, submit]);

  const handleToggleModal = useCallback(
    (taskId) => {
      setModalState({
        taskId: taskId,
        open: !modalState.open,
      });
    },
    [modalState.open, modalState.taskId]
  );

  const TaskData = useMemo(() => {
    if (submit) {
      const filteredTasks =
        type === 'id'
          ? tasks?.filter((item) => item?.taskId?.includes(value))
          : tasks?.filter((item) => item.taskName.includes(value));

      return filteredTasks ?? [];
    }
    return tasks ?? [];
  }, [tasks, type, value, submit]);

  const TaskSource = useMemo(
    () =>
      TaskData?.map((item) => ({
        key: item.taskId,
        taskId: item.taskId,
        taskName: item.taskName,
        taskType: item.taskType,
        amount: item.amount,
        marketIds: item.marketIds || '',
        currencyId: (
          <div className='flex items-center gap-3'>
            <Image
              width={30}
              height={30}
              src={item?.iconUrl}
              alt={item?.taskId}
            />
            <span>{item?.currencyId?.toUpperCase()}</span>
          </div>
        ),
        remove: (
          <Button
            type='ghost'
            style={{width:"100%"}}
            onClick={async () => {         
              await deleteAirdropTask(`${item?.taskId || ''}`);
              refetchTask();
            }}
          >
            Remove
          </Button>
        ),
        edit: (
          <Button
            type='default'
            className='d-flex items-center gap-2'
            icon={<BiEdit size={15} />}
            onClick={() => handleToggleModal(item.taskId)}
          >
            Edit
          </Button>
        ),
        createdAt: (
          <>{moment.utc(item.createdAt).local().format('DD-MM-YYYY')}</>
        ),
        startedAt: (
          <>
            {moment.utc(item.startedAt).local().format('HH:mm:ss DD-MM-YYYY')}
          </>
        ),
      })) || [],
    [TaskData, modalState, refetchTask]
  );

  const selectBefore = useMemo(
    () => (
      <Select
        defaultValue='name'
        className='select-before max-content'
        dropdownMatchSelectWidth={100}
        onChange={(value) => {
          setSearchState({ ...searchState, type: value as Search });
        }}
      >
        <Option value='name'>Name</Option>
      </Select>
    ),
    [searchState]
  );

  return (
    <div>
      <div className='header'>
        <div className='d-flex gap-3 items-center justify-between mx-0 my-2 bg-white p-2 rounded-md '>
          <Space direction='horizontal'>
            <Input
              placeholder='Search tags here .....'
              addonBefore={selectBefore}
              value={value}
              onChange={(e) =>
                setSearchState({
                  ...searchState,
                  value: e?.target?.value?.toUpperCase(),
                })
              }
              addonAfter={<BsSearch cursor='pointer' onClick={handleSearch} />}
            />
          </Space>
          <div className='d-flex gap-2 justify-content-end w-50'>
            <Button
              type='primary'
              className='d-flex justify-content-center align-items-center'
              onClick={() => handleToggleModal(null)}
            >
              <BiAddToQueue fontSize='1.25rem' /> New Task
            </Button>
            <Button
              type='primary'
              className='d-flex justify-content-center align-items-center'
              onClick={handleSearch}
            >
              <BiRefresh fontSize='1.25rem' /> Refresh
            </Button>
          </div>
        </div>
      </div>
      <div className='body'>
        <Table
          pagination={{
            pageSize: 50,
          }}
          dataSource={TaskSource}
          columns={TaskColumns}
        />
      </div>
      <EditTaskModal
        open={modalState.open}
        setOpen={setModalState}
        handleOk={() => {}}
        handleCancel={() => setModalState({ ...modalState, open: false })}
        taskId={modalState.taskId}
        confirmLoading={false}
        refetch={refetchTask}
        record={tasks?.find((item) => item.taskId === modalState.taskId)}
      />
    </div>
  );
};

const TaskColumns = [
  { title: 'Currency ID', dataIndex: 'currencyId', key: 'currencyId' },
  { title: 'Task Name', dataIndex: 'taskName', key: 'taskName' },
  { title: 'Task Type', dataIndex: 'taskType', key: 'taskType' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount' },
  {
    title: 'CreatedAt',
    dataIndex: 'createdAt',
    key: 'createdAt',
  },
  {
    title: 'StartedAt',
    dataIndex: 'startedAt',
    key: 'startedAt',
  },
  { title: 'MarketIds', dataIndex: 'marketIds', key: 'marketIds' },
  { title: 'Edit', dataIndex: 'edit', key: 'edit', width: 100 },
  { title: 'Remove', dataIndex: 'remove', key: 'remove', width: 100 },
];

export default Task;
