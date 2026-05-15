import React, { useCallback, useState } from 'react';
import {
  Button,
  Form,
  Input,
  Modal,
  notification,
  Spin,
  Table,
  Tag,
} from 'antd';
import _toNumber from 'lodash/toNumber';
import _toString from 'lodash/toString';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { useGetPreSaleProjects } from '@/hooks/pre-sale/useSaleListFetch';
import { PreSaleProject } from '@/hooks/pre-sale/types/pre-sale';
import AppLink from 'components/appLink';
import toNumber from 'lodash/toNumber';
import { useCreatePreSaleProject } from '@/hooks/pre-sale/useCreatePreSaleProject';

const statusColors: { [key: string]: string } = {
  active: 'green',
  upcoming: 'blue',
  closed: 'red',
};

const PreSaleProjectListScreen = ({}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { data = [], isFetching, isError } = useGetPreSaleProjects();
  const createProjectMutation = useCreatePreSaleProject();

  const columns = [
    {
      title: 'Project Name',
      dataIndex: 'projectName',
      key: 'projectName',
    },
    {
      title: 'Token',
      key: 'token',
      render: (_: string, record: PreSaleProject) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src={record?.tokenIcon}
            alt='token'
            style={{ width: 24, height: 24, marginRight: 8 }}
          />
          {record?.tokenId?.toUpperCase()}
        </div>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Start Time',
      dataIndex: 'startTime',
      key: 'startTime',
      render: (timestamp: string) =>
        timestamp ? (
          new Date(Number(timestamp)).toLocaleString()
        ) : (
          <span style={{ color: 'red' }}>No Value Set</span>
        ),
    },
    {
      title: 'End Time',
      dataIndex: 'endTime',
      key: 'endTime',
      render: (timestamp: string) =>
        timestamp ? (
          new Date(Number(timestamp)).toLocaleString()
        ) : (
          <span style={{ color: 'red' }}>No Value Set</span>
        ),
    },
    {
      title: 'Total Supply',
      dataIndex: 'totalSupply',
      key: 'totalSupply',
    },
    {
      title: 'Price per Token',
      dataIndex: 'pricePerToken',
      key: 'pricePerToken',
      render: (price: string) => `${toNumber(price)} USD`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag
          color={statusColors[status] || 'default'}
          style={{ textTransform: 'capitalize' }}
        >
          {status}
        </Tag>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt: string) =>
        formatDistanceToNow(parseISO(createdAt), { addSuffix: true }),
      sorter: (a: PreSaleProject, b: PreSaleProject) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: 'Links',
      key: 'links',
      render: (_: string, record: PreSaleProject) => (
        <div>
          <a
            href={record?.socialMetaJson?.website_url}
            target='_blank'
            rel='noopener noreferrer'
          >
            Website
          </a>
          {' | '}
          <a
            href={record?.socialMetaJson?.whitepaper_url}
            target='_blank'
            rel='noopener noreferrer'
          >
            Whitepaper
          </a>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: string, record: PreSaleProject) => (
        <div className='d-flex gap-2'>
          <Button type='primary'>
            <AppLink to={`/pre-sale/detail/${record.projectId}`}>Edit</AppLink>
          </Button>
          <Button type='primary'>
            <AppLink to={`/pre-sale/analytics/${record.projectId}`}>
              Analytics
            </AppLink>
          </Button>
        </div>
      ),
    },
  ];

  const [form] = Form.useForm();

  const handleCreate = useCallback(async () => {
    try {
      const values = await form.validateFields();
      console.log('Create project with values:', values);
      // form.resetFields();

      await createProjectMutation.mutateAsync({
        ...values,
        totalSupply: _toNumber(values.totalSupply),
        pricePerToken: _toNumber(values.pricePerToken),
      });

      setIsModalVisible(false);
    } catch (error) {
      notification.error({
        message: 'Failed to create project!',
        description: JSON.stringify(error),
      });
    }
  }, [form]);

  return (
    <Spin spinning={isFetching}>
      <Button
        type='primary'
        style={{ marginBottom: 16 }}
        onClick={() => setIsModalVisible(true)}
      >
        Create Project
      </Button>
      <Modal
        title='Create Project'
        open={isModalVisible}
        onOk={handleCreate}
        onCancel={() => setIsModalVisible(false)}
        okText='Create'
      >
        <Form form={form} layout='vertical'>
          <Form.Item
            name='projectName'
            label='Project Name'
            rules={[
              { required: true, message: 'Please input the project name!' },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name='tokenId'
            label='Token ID'
            rules={[{ required: true, message: 'Please input the token ID!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name='description'
            label='Description'
            rules={[
              { required: true, message: 'Please input the description!' },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name='totalSupply'
            label='Total Supply'
            rules={[
              { required: true, message: 'Please input the total supply!' },
            ]}
          >
            <Input type='number' />
          </Form.Item>
          <Form.Item
            name='pricePerToken'
            label='Price per Token (USDT)'
            rules={[
              { required: true, message: 'Please input the price per token!' },
            ]}
          >
            <Input type='number' />
          </Form.Item>
        </Form>
      </Modal>
      <Table
        columns={columns}
        dataSource={data?.sort(
          (a: PreSaleProject, b: PreSaleProject) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )}
        rowKey='projectId'
      />
      ;
    </Spin>
  );
};

export default React.memo(PreSaleProjectListScreen);
