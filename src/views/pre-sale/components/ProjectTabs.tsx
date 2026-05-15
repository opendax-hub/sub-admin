import React, { useState } from 'react';
import { Button, Modal, Form, InputNumber, Select, message } from 'antd';
import { useGetBotConfigs } from '@/hooks/pre-sale/bots/useBotConfig';
import BotConfigForm from './BotConfigForm';
import { useCreateBotConfig } from '@/hooks/pre-sale/bots/useCreateBotConfig';

const { Option } = Select;

const ProjectTabs: React.FC<{ projectId: number }> = ({ projectId }) => {
  const { data, isLoading } = useGetBotConfigs(projectId);
  const createBotConfig = useCreateBotConfig();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleCreateBotConfig = (values: {
    numberBots: number;
    status: string;
    maxUsdt: number;
  }) => {
    createBotConfig.mutate(
      {
        projectId,
        numberBots: values.numberBots,
        maxUsdt: values.maxUsdt,
        status: values.status as 'active' | 'paused' | 'stopped',
      },
      {
        onSuccess: () => {
          message.success('Bot configuration created successfully');
          setIsModalVisible(false);
          form.resetFields();
        },
        onError: () => {
          message.error('Failed to create bot configuration');
        },
      }
    );
  };

  if (isLoading) return <p>Loading bots...</p>;

  return (
    <div>
      {data ? (
        <BotConfigForm key={data?.projectId} botConfig={data} />
      ) : (
        <>
          <Button type='primary' onClick={() => setIsModalVisible(true)}>
            + Create Bot Config
          </Button>
          <Modal
            title='Create Bot Configuration'
            visible={isModalVisible}
            onCancel={() => setIsModalVisible(false)}
            onOk={() => form.submit()}
          >
            <Form
              form={form}
              onFinish={handleCreateBotConfig}
              layout='vertical'
            >
              <Form.Item
                name='numberBots'
                label='Number of Bots'
                rules={[{ required: true, message: 'Enter number of bots' }]}
              >
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item
                name='maxUsdt'
                label='Max USDT per Bot'
                rules={[
                  { required: true, message: 'Enter max usdt for every bot' },
                ]}
              >
                <InputNumber min={1} max={1000} style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item
                name='status'
                label='Status'
                rules={[{ required: true }]}
              >
                <Select style={{ width: '100%' }}>
                  <Option value='active'>Active</Option>
                  <Option value='paused'>Paused</Option>
                  <Option value='stopped'>Stopped</Option>
                </Select>
              </Form.Item>
            </Form>
          </Modal>
        </>
      )}
    </div>
  );
};

export default ProjectTabs;
