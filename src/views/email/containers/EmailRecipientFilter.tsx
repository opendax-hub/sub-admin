import { useCreateRecipientFilter } from '@/hooks/email/list/useCreateRecipientFilter';
import { useFetchFilterUsers } from '@/hooks/email/list/useFetchFilterUsers';
import { useFetchRecipientFilters } from '@/hooks/email/list/useFetchRecipientFilters';
import { RecipientFilter, RecipientFilterpayload } from '@/hooks/email/model';
import {
  FilterOutlined,
  MailOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  message,
  Modal,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import React, { useCallback, useState } from 'react';
import FilterUsersDrawer from '../components/FilterUsersDrawer';
import EmailTagInput from '../components/EmailTagInput';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

/**
 * Main component for managing email recipient filters
 */
const EmailRecipientFilter: React.FC = () => {
  // State management
  const [form] = Form.useForm();
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [userDrawerVisible, setUserDrawerVisible] = useState(false);
  const [excludedEmails, setExcludedEmails] = useState<string[]>([]);
  const [userPage, setUserPage] = useState(1);
  const [userPageSize, setUserPageSize] = useState(10);

  // Fetch data using custom hooks
  const {
    data: filters,
    isLoading: isLoadingFilters,
    error: filtersError,
  } = useFetchRecipientFilters();

  const { data: userData, isLoading: isLoadingUsers } = useFetchFilterUsers(
    selectedFilter,
    userPage,
    userPageSize
  );

  const { mutate: createFilter, isLoading: isCreating } =
    useCreateRecipientFilter();

  // Modal handlers
  const showCreateModal = useCallback(() => {
    form.resetFields();
    setExcludedEmails([]);
    setCreateModalVisible(true);
  }, [form]);

  const handleCancel = useCallback(() => {
    setCreateModalVisible(false);
  }, []);

  // Form submission handler
  const handleCreate = useCallback(
    (values: any) => {
      const filterData: RecipientFilterpayload = {
        ...values,
        excludedEmails,
      };

      createFilter(filterData, {
        onSuccess: () => {
          message.success('Filter created successfully');
          setCreateModalVisible(false);
        },
        onError: (error) => {
          message.error(`Failed to create filter: ${error.message}`);
        },
      });
    },
    [createFilter, excludedEmails]
  );

  // User drawer handlers
  const showUserDrawer = useCallback((filterId: string) => {
    setSelectedFilter(filterId);
    setUserPage(1);
    setUserDrawerVisible(true);
  }, []);

  const closeUserDrawer = useCallback(() => {
    setUserDrawerVisible(false);
    setSelectedFilter(null);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setUserPage(page);
  }, []);

  const handlePageSizeChange = useCallback((_: number, size: number) => {
    setUserPageSize(size);
    setUserPage(1);
  }, []);

  // Filter Table Columns
  const filterColumns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: '10%',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: '15%',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      width: '8%',
      render: (role: string) => (
        <Tag
          color={
            role === 'admin'
              ? 'blue'
              : role === 'superadmin'
              ? 'purple'
              : 'green'
          }
        >
          {role.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'State',
      dataIndex: 'state',
      key: 'state',
      width: '8%',
      render: (state: string) => (
        <Tag
          color={
            state === 'active'
              ? 'green'
              : state === 'pending'
              ? 'orange'
              : 'red'
          }
        >
          {state.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Excluded Emails',
      dataIndex: 'excludedEmails',
      key: 'excludedEmails',
      width: '25%',
      render: (emails: string) => {
        try {
          const parsedEmails = JSON.parse(emails || '[]');
          return (
            <div style={{ maxWidth: 300, overflow: 'hidden' }}>
              {parsedEmails.length > 0 ? (
                <Tooltip title={parsedEmails.join(', ')}>
                  <div
                    style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                  >
                    {parsedEmails
                      .slice(0, 3)
                      .map((email: string, index: number) => (
                        <Tag key={index} color='blue'>
                          <MailOutlined style={{ marginRight: 4 }} />
                          {email}
                        </Tag>
                      ))}
                    {parsedEmails.length > 3 && (
                      <Tag>+{parsedEmails.length - 3} more</Tag>
                    )}
                  </div>
                </Tooltip>
              ) : (
                <Text type='secondary'>No excluded emails</Text>
              )}
            </div>
          );
        } catch (e) {
          return <Text type='secondary'>Invalid format</Text>;
        }
      },
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: '20%',
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: 'Actions',
      key: 'action',
      width: '10%',
      render: (_: any, record: RecipientFilter) => (
        <Space>
          <Button
            type='primary'
            size='small'
            icon={<UserOutlined />}
            onClick={() => showUserDrawer(record.id)}
          >
            Users
          </Button>
        </Space>
      ),
    },
  ];
  console.log(userData);
  
  // Handle error states
  if (filtersError) {
    return (
      <Alert
        message='Error Loading Filters'
        description='Failed to load recipient filters. Please try again later.'
        type='error'
        showIcon
      />
    );
  }

  return (
    <div className='recipient-filter-container' style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Title level={2}>
          <FilterOutlined /> Recipient Filters
        </Title>
        <Button
          type='primary'
          icon={<PlusOutlined />}
          onClick={showCreateModal}
        >
          Create Filter
        </Button>
      </div>

      <Card>
        <Table
          columns={filterColumns}
          dataSource={filters}
          rowKey='id'
          loading={isLoadingFilters}
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            pageSizeOptions: ['10', '20', '50'],
          }}
          bordered
        />
      </Card>

      {/* Create Filter Modal */}
      <Modal
        title={
          <>
            <PlusOutlined /> Create Recipient Filter
          </>
        }
        visible={createModalVisible}
        onCancel={handleCancel}
        footer={[
          <Button key='back' onClick={handleCancel}>
            Cancel
          </Button>,
          <Button
            key='submit'
            type='primary'
            loading={isCreating}
            onClick={() => form.submit()}
          >
            Create
          </Button>,
        ]}
        width={600}
      >
        <Form form={form} layout='vertical' onFinish={handleCreate}>
          <Form.Item
            name='role'
            label='Role'
            rules={[{ required: true, message: 'Please select a role' }]}
          >
            <Select placeholder='Select user role'>
              <Option value='admin'>Admin</Option>
              <Option value='member'>Member</Option>
              <Option value='superadmin'>Super Admin</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name='state'
            label='State'
            rules={[{ required: true, message: 'Please select a state' }]}
          >
            <Select placeholder='Select user state'>
              <Option value='active'>Active</Option>
              <Option value='pending'>Pending</Option>
              <Option value='banned'>Banned</Option>
            </Select>
          </Form.Item>

          <Form.Item name='name' label='Filter Name (Optional)'>
            <Input placeholder='Enter a descriptive name for this filter' />
          </Form.Item>

          <Form.Item
            label='Excluded Emails'
            tooltip='Emails that will be excluded from the filter'
          >
            <EmailTagInput
              emails={excludedEmails}
              onChange={setExcludedEmails}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Users Matching Filter Drawer - Extracted as a component */}
      <FilterUsersDrawer
        visible={userDrawerVisible}
        onClose={closeUserDrawer}
        filter={userData?.filter}
        users={userData?.members}
        loading={isLoadingUsers}
        page={userPage}
        pageSize={userPageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
};

export default EmailRecipientFilter;
