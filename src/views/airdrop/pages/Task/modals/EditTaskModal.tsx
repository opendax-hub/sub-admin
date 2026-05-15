import React, { useMemo, useEffect, useCallback, useState } from 'react';
import {
  Modal,
  Form,
  Input,
  Button,
  InputNumber,
  Select,
  notification,
  DatePicker,
} from 'antd';
import { ITask, TaskType } from 'hooks/airdrop/model/task';
import { useFetchIconCurrencies } from 'hooks/airdrop/hooks/currencies/useFetchIconCurrencies';
import { useAddTask } from 'hooks/airdrop/hooks/task/useAddTask';
import { useUpdateTask } from 'hooks/airdrop/hooks/task/useUpdateTask';
import moment from 'moment';
import { format } from 'date-fns';
import { formatMarketAirdrop } from 'helpers/formatMarketAirdrop';

const { Option } = Select;

interface EditTaskModalProps {
  open: boolean;
  setOpen: Function;
  confirmLoading: boolean;
  handleOk: (values: any) => void;
  handleCancel: () => void;
  taskId: string | null;
  record?: ITask | undefined;
  refetch: Function;
}
export interface IFormValues {
  TaskId?: string;
  TaskName: string;
  TaskType: TaskType;
  CurrencyId: string;
  Amount: number;
  StartedAt: Date;
  marketIds: string;
}
const EditTaskModal: React.FC<EditTaskModalProps> = ({
  open,
  taskId,
  confirmLoading,
  handleCancel,
  record,
  refetch,
}) => {
  const isEditMode: boolean = useMemo(() => taskId !== null, [taskId]);
  const [selectedTaskType, setSelectedTaskType] = useState<
    TaskType | 'defauft'
  >('defauft');
  const [form] = Form.useForm();
  const { data: fetchIcon, isLoading: iconLoading } = useFetchIconCurrencies();
  const { mutate: addTaskAirdrop } = useAddTask();
  const { mutate: updateTaskAirdrop } = useUpdateTask();

  useEffect(() => {
    form.setFieldsValue({
      TaskId: record?.taskId || '',
      TaskName: record?.taskName || '',
      TaskType: record?.taskType || '',
      CurrencyId: record?.currencyId || '',
      Amount: record?.amount || 0,
      StartedAt: record?.startedAt ? moment(record?.startedAt) : null,
      marketIds: record?.marketIds || '',
    });
    setSelectedTaskType(record?.taskType ?? 'defauft');
  }, [record, isEditMode, form]);

  const onFinish = useCallback(
    async ({
      TaskId,
      TaskName,
      TaskType,
      CurrencyId,
      Amount,
      StartedAt,
      marketIds,
    }: IFormValues) => {
      const taskData: ITask = {
        taskName: TaskName || '',
        taskType: TaskType || 'DEPOSIT',
        currencyId: CurrencyId || '',
        amount: Amount || 0,
        createdAt: new Date(),
        startedAt: StartedAt,
        marketIds: TaskType === 'TRADE' ? marketIds : '',
      };

      if (isEditMode) {
        await updateTaskAirdrop(
          {
            taskId: `${TaskId}`,
            updatedTaskData: taskData,
          },
          {
            onSuccess: async () => {
              notification.success({
                message: `Task updated ${TaskId} successfully`,
              });
              refetch();
            },
            onError: () => {
              notification.error({
                message: `Task updated error`,
              });
            },
          }
        );
      } else {
        await addTaskAirdrop(taskData, {
          onSuccess: async () => {
            notification.success({
              message: 'Task added successfully',
            });
            await refetch();
          },
          onError: () => {
            notification.error({
              message: 'Task added error',
            });
          },
        });
      }
      handleCancel();
    },
    [addTaskAirdrop, updateTaskAirdrop, refetch, handleCancel, isEditMode]
  );

  const renderCurrencyOptions = useCallback(() => {
    return (
      fetchIcon &&
      fetchIcon.map((currency) => (
        <Option key={currency.id} value={currency.id}>
          <div className='d-flex items-center gap-1'>
            <img
              src={currency.iconUrl}
              alt={currency.id.toUpperCase()}
              className='mr-2 w-5 h-5'
            />
            {currency.id.toUpperCase()}
          </div>
        </Option>
      ))
    );
  }, [fetchIcon]);

  useEffect(() => {
    if (form.getFieldValue('TaskType') === 'DEPOSIT') {
      form.setFieldsValue({
        TaskName: `DEPOSIT-TASK-${format(new Date(), 'yyyy-MM-dd-HH-mm-ss')}`,
      });
    } else if (form.getFieldValue('TaskType') === 'TRADE') {
      form.setFieldsValue({
        TaskName: `TRADE-TASK-${format(new Date(), 'yyyy-MM-dd-HH-mm-ss')}`,
      });
    }
  }, [form, selectedTaskType]);

  const renderTaskTypeOptions = useCallback(() => {
    return task.map((type) => (
      <Option key={type} value={type}>
        {type}
      </Option>
    ));
  }, []);

  const renderFormTask = useCallback(() => {
    if (selectedTaskType === 'defauft') return;
    if (selectedTaskType === 'DEPOSIT') {
      return (
        <>
          <Form.Item
            label='Task Name'
            name='TaskName'
            rules={[{ required: true, message: 'Please input Task Name!' }]}
          >
            <Input />
          </Form.Item>
          <div className='d-flex items-center justify-center gap-2 w-full'>
            <Form.Item
              label='Currency ID'
              name='CurrencyId'
              className='ant-col-18'
              rules={[{ required: true, message: 'Please input Currency ID!' }]}
            >
              <Select
                loading={iconLoading}
                showSearch
                optionFilterProp='value'
                filterOption={(input, option) =>
                  (option?.value as string)
                    .toLowerCase()
                    .indexOf(input.toLowerCase()) >= 0
                }
              >
                {renderCurrencyOptions()}
              </Select>
            </Form.Item>
            <Form.Item
              label='Amount'
              name='Amount'
              className='w-100'
              rules={[{ required: true, message: 'Input Amount!' }]}
            >
              <InputNumber className='w-100' />
            </Form.Item>
          </div>
          <Form.Item
            label='startedAt'
            name='StartedAt'
            rules={[{ required: true, message: 'Please select Started At!' }]}
          >
            <DatePicker
              className='w-full'
              showTime
              format='HH:mm:ss DD-MM-YYYY'
              size='small'
            />
          </Form.Item>
        </>
      );
    } else if (selectedTaskType === 'TRADE') {
      return (
        <>
          <Form.Item
            label='Task Name'
            name='TaskName'
            rules={[{ required: true, message: 'Please input Task Name!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label='marketIds'
            name='marketIds'
            rules={[{ required: true, message: 'Please input marketIds!' }]}
            getValueFromEvent={(event) =>
              formatMarketAirdrop(event.target.value)
            }
          >
            <Input />
          </Form.Item>

          <div className='d-flex items-center justify-center gap-2 w-full'>
            <Form.Item
              label='Currency ID'
              name='CurrencyId'
              className='ant-col-18'
              rules={[{ required: true, message: 'Please input Currency ID!' }]}
            >
              <Select
                loading={iconLoading}
                showSearch
                optionFilterProp='value'
                filterOption={(input, option) =>
                  (option?.value as string)
                    .toLowerCase()
                    .indexOf(input.toLowerCase()) >= 0
                }
              >
                {renderCurrencyOptions()}
              </Select>
            </Form.Item>
            <Form.Item
              label='Amount'
              name='Amount'
              className='w-100'
              rules={[{ required: true, message: 'Input Amount!' }]}
            >
              <InputNumber className='w-100' />
            </Form.Item>
          </div>
          <Form.Item
            label='startedAt'
            name='StartedAt'
            rules={[{ required: true, message: 'Please select Started At!' }]}
          >
            <DatePicker
              className='w-full'
              showTime
              format='HH:mm:ss DD-MM-YYYY'
              size='small'
            />
          </Form.Item>
        </>
      );
    }
  }, [selectedTaskType]);
  return (
    <Modal
      title={`${isEditMode ? 'Edit Task' : 'New Task'}`}
      centered
      open={open}
      onCancel={handleCancel}
      width={600}
      footer={[
        <Button key='cancel' onClick={handleCancel}>
          Cancel
        </Button>,
        <Button
          key='submit'
          type='primary'
          loading={confirmLoading}
          onClick={() => form.submit()}
        >
          Save
        </Button>,
      ]}
    >
      <Form form={form} onFinish={onFinish} layout='vertical'>
        {isEditMode && (
          <Form.Item
            label='Task ID'
            name='TaskId'
            rules={[{ required: true, message: 'Please input Task ID!' }]}
          >
            <Input disabled />
          </Form.Item>
        )}

        <Form.Item
          label='Please select Task Type'
          name='TaskType'
          initialValue={selectedTaskType}
          rules={[{ required: true, message: 'Please select Task Type!' }]}
        >
          <Select
            showSearch
            optionFilterProp='children'
            onChange={(e) => {
              if (e?.toString() !== 'defauft') {
                setSelectedTaskType(e?.toString());
              }
            }}
          >
            {renderTaskTypeOptions()}
          </Select>
        </Form.Item>

        {renderFormTask()}
      </Form>
    </Modal>
  );
};

const task: TaskType[] = ['DEPOSIT', 'TRADE'];
export default EditTaskModal;
