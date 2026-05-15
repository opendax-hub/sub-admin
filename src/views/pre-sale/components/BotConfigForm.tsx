import React from 'react';
import { Form, InputNumber, Select, Button, message, Divider } from 'antd';
import { IBotConfig } from '@/hooks/pre-sale/types/bot';
import { useUpdateBotConfig } from '@/hooks/pre-sale/bots/useUpdateBotConfig';

const { Option } = Select;

const BotConfigForm: React.FC<{ botConfig: IBotConfig }> = ({ botConfig }) => {
  const [form] = Form.useForm();
  const updateBotConfig = useUpdateBotConfig(botConfig.projectId);

  const handleSubmit = (values: { numberBots: number; status: string; maxUsdt: number }) => {
    updateBotConfig.mutate(values, {
      onSuccess: () => {
        message.success('Bot configuration updated successfully');
      },
      onError: () => {
        message.error('Failed to update bot configuration');
      },
    });
  };

  return (
    <Form
      form={form}
      initialValues={{
        numberBots: botConfig.numberBots,
        status: botConfig.status,
        maxUsdt: botConfig.maxUsdt,
      }}
      onFinish={handleSubmit}
      layout='inline'
      style={{ marginBottom: 16 }}
    >
      <Form.Item
        name='numberBots'
        label='Number of Bots'
        rules={[{ required: true }]}
      >
        <InputNumber min={1} max={100} />
      </Form.Item>
      <Form.Item
        name='maxUsdt'
        label='Max USDT per Bot'
        rules={[{ required: true }]}
      >
        <InputNumber min={1} max={1000} />
      </Form.Item>
      <Form.Item name='status' label='Status' rules={[{ required: true }]}>
        <Select style={{ width: 120 }}>
          <Option value='active'>Active</Option>
          <Option value='paused'>Paused</Option>
          <Option value='stopped'>Stopped</Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Button type='primary' htmlType='submit'>
          Update
        </Button>
      </Form.Item>
      <Divider />
      <p className='text-danger'>
        <strong>
          📌 Description: Automated {botConfig.numberBots} Bot Purchases Every 5 Minutes In this system
        </strong>
        <p>
          Every 5 minutes, each bot configuration will execute a purchase
          transaction based on the defined{' '}
          <strong>{botConfig.numberBots}</strong> value. This process ensures
          that the automated bots participate in buying tokens at regular
          intervals, following these key steps:
        </p>
      </p>
    </Form>
  );
};

export default BotConfigForm;
