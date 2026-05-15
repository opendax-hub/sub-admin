import React, { useMemo, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
  Modal,
  Table,
  Button,
  Image,
  Select,
  Space,
  Input,
  Radio,
  notification,
} from 'antd';
import { useFetchAllTask } from '@/hooks/airdrop/hooks/task/useFetchAllTask';
import { BiRefresh, BiUser, BiUserCheck } from 'react-icons/bi';
import { BsSearch } from 'react-icons/bs';
import { toUpper } from 'lodash';
import { useAddAirdropTask } from '@/hooks/airdrop/hooks/airdropTask/useAddAirdropTask';
import { useDeleteAirdropTask } from '@/hooks/airdrop/hooks/airdropTask/useDeleteAirdropTask';
import moment from 'moment';

interface AddTaskModalProps {
  airdropId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  handleSubmit: Function;
  AirdropTaskCollum?: Array<any>;
  AirdropTaskValue?: Array<any>;
  AirdropRefetch: Function;
}

type Search = 'id' | 'name';
type Opinion = 'airdrop' | 'currencyId' | 'task';

interface ISearchState {
  type: Search;
  value: string;
  opinion: Opinion;
  submit: boolean;
}

const { Option } = Select;

const AddTaskModal: React.FC<AddTaskModalProps> = ({
  open,
  setOpen,
  airdropId,
  AirdropTaskValue,
  AirdropTaskCollum,
  handleSubmit,
  AirdropRefetch,
}) => {
  const { data: fetchTask, isLoading: fetchLoading } = useFetchAllTask();
  const { mutate: addTask } = useAddAirdropTask();

  const [searchState, setSearchState] = useState<ISearchState>({
    type: 'name',
    value: '',
    opinion: 'currencyId',
    submit: false,
  });

  const { type, value, opinion, submit } = searchState;

  const handleSearch = useCallback(() => {
    setSearchState({
      ...searchState,
      submit: true,
    });
  }, [type, value, opinion, submit]);

  const initTasks = useMemo(
    () =>
      fetchTask?.filter((task) =>
        AirdropTaskValue?.every(
          (airdropTask) => airdropTask?.task?.taskId !== task.taskId
        )
      ) || [],
    [fetchTask, AirdropTaskValue]
  );

  const TaskData = useMemo(() => {
    if (submit && opinion === 'task') {
      const filteredTasks =
        type === 'id'
          ? initTasks?.filter(
              (item) =>
                item?.taskId &&
                item.currencyId
                  .toLocaleLowerCase()
                  .includes(value.toLocaleLowerCase())
            )
          : initTasks?.filter((item) =>
              item.taskName
                .toLocaleLowerCase()
                .includes(value.toLocaleLowerCase())
            );

      return filteredTasks || [];
    }
    return initTasks || [];
  }, [initTasks, type, value, opinion, submit]);

  const AirdropSource = useMemo(() => {
    if (submit && opinion === 'currencyId') {
      const filteredTasks =
        type === 'id'
          ? AirdropTaskValue?.filter((item) =>
              item?.task?.currencyId
                ?.toLocaleLowerCase()
                .includes(value.toLocaleLowerCase())
            )
          : AirdropTaskValue?.filter((item) =>
              item.taskName
                .toLocaleLowerCase()
                .includes(value.toLocaleLowerCase())
            );

      return filteredTasks || [];
    }
    return AirdropTaskValue;
  }, [AirdropTaskValue, type, value, opinion, submit]);

  const handleAddTask = useCallback(async (taskId, airdropId) => {
    const createdAt = new Date();
    addTask(
      {
        taskId,
        airdropId,
        createdAt,
      },
      {
        onSuccess: () => {
          notification.success({
            message: `Task added ${taskId}`,
          });
          AirdropRefetch();
        },
        onError: () => {
          notification.error({
            message: `Error add ${taskId}`,
          });
        },
      }
    );
  }, []);

  const TaskSource = useMemo(
    () =>
      TaskData?.map((item) => ({
        key: item.taskId,
        taskId: item.taskId,
        taskName: item.taskName,
        taskType: item.taskType,
        currencyId: (
          <div className='flex items-center gap-3'>
            <Image
              width={30}
              height={30}
              src={item?.iconUrl}
              alt={item?.taskId}
            />
            <span>{item?.currencyId.toUpperCase()}</span>
          </div>
        ),
        amount: item.amount,
        selecte: (
          <Button
            type='primary'
            onClick={() => handleAddTask(item.taskId, airdropId)}
          >
            Select
          </Button>
        ),
        startedAt: (
          <>
            {moment.utc(item?.startedAt).local().format('HH:mm:ss DD-MM-YYYY')}
          </>
        ),
      })) || [],
    [TaskData, airdropId]
  );

  return (
    <Modal
      title='New Task'
      centered
      visible={open}
      footer
      onCancel={() => setOpen(false)}
      width={1600}
    >
      <div className='min-vh-70'>
        <div className='header d-flex items-center justify-between '>
          <Space direction='horizontal'>
            <Input
              addonBefore={
                <SearchSelect
                  searchState={searchState}
                  setSearchState={setSearchState}
                />
              }
              placeholder='Search kyc in here .....'
              value={value}
              onChange={(e) =>
                setSearchState({
                  ...searchState,
                  value: e?.target?.value?.toUpperCase(),
                })
              }
              addonAfter={<BsSearch cursor='pointer' onClick={handleSearch} />}
            />
            <div className='d-flex justify-content-end'>
              <Radio.Group
                value={opinion}
                onChange={(e) =>
                  setSearchState({ ...searchState, opinion: e.target.value })
                }
              >
                <Radio.Button value='currencyId'>Airdrop</Radio.Button>
                <Radio.Button value='task'>Task</Radio.Button>
              </Radio.Group>
            </div>
          </Space>
          <div className='d-flex justify-content-end w-50'>
            <Button
              type='primary'
              className='d-flex justify-content-center align-items-center'
              onClick={handleSearch}
            >
              <BiRefresh fontSize='1.25rem' /> Refresh
            </Button>
          </div>
        </div>
        <div className='row d-flex'>
          <div className='ant-col-full '>
            <h3 className='m-3'>Airdrop task</h3>
            <Table dataSource={AirdropSource} columns={AirdropTaskCollum} />
          </div>
          <div className='ant-col-full'>
            <h3 className='m-3'>Repository task</h3>
            <Table dataSource={TaskSource} columns={TaskColumns} />
          </div>
        </div>
      </div>
    </Modal>
  );
};

const TaskColumns = [
  { title: 'Currency ID', dataIndex: 'currencyId', key: 'currencyId' },
  { title: 'Task Name', dataIndex: 'taskName', key: 'taskName' },
  { title: 'Task Type', dataIndex: 'taskType', key: 'taskType' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount' },
  {
    title: 'StartedAt',
    dataIndex: 'startedAt',
    key: 'startedAt',
  },
  { title: 'selecte', dataIndex: 'selecte', key: 'selecte', width: 100 },
];

const SearchSelect = React.memo(
  ({
    searchState,
    setSearchState,
  }: {
    searchState: ISearchState;
    setSearchState: Function;
  }) => {
    const handleSelectChange = useCallback(
      (value) => {
        setSearchState({ ...searchState, type: value as Search, value: '' });
      },
      [searchState, setSearchState]
    );

    return (
      <Select
        defaultValue='name'
        className='select-before max-content'
        dropdownMatchSelectWidth={100}
        onChange={handleSelectChange}
      >
        <Option value='id'>Currency</Option>
        <Option value='name'>Name</Option>
      </Select>
    );
  }
);

export default AddTaskModal;
