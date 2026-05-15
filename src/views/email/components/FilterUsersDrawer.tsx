import { PaginatedResult, RecipientFilter, User } from '@/hooks/email/model';
import {
    CloseCircleOutlined,
    FilterOutlined,
    MailOutlined,
    SearchOutlined,
    UserOutlined,
} from '@ant-design/icons';
import {
    Button,
    Card,
    Col,
    Divider,
    Drawer,
    Empty,
    Form,
    Input,
    Pagination,
    Row,
    Space,
    Spin,
    Statistic,
    Table,
    Tag,
    Tooltip,
    Typography
} from 'antd';
import type { SortOrder } from 'antd/lib/table/interface';
import React, { memo, useCallback, useMemo, useState } from 'react';

const { Title, Text } = Typography;

const FilterUsersDrawer: React.FC<{
  visible: boolean;
  onClose: () => void;
  filter?: RecipientFilter;
  users?: PaginatedResult<User>;
  loading: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (current: number, size: number) => void;
}> = memo(
  ({
    visible,
    onClose,
    filter,
    users,
    loading,
    page,
    pageSize,
    onPageChange,
    onPageSizeChange,
  }) => {
    // Local filter state
    const [emailFilter, setEmailFilter] = useState('');
    const [uidFilter, setUidFilter] = useState('');
    const [filtersVisible, setFiltersVisible] = useState(false);

    // Filter handling
    const handleEmailFilterChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmailFilter(e.target.value.toLowerCase());
      },
      []
    );

    const handleUidFilterChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setUidFilter(e.target.value.toLowerCase());
      },
      []
    );

    const clearFilters = useCallback(() => {
      setEmailFilter('');
      setUidFilter('');
    }, []);

    const toggleFilters = useCallback(() => {
      setFiltersVisible((prev) => !prev);
    }, []);

    // Apply filters to user data
    const filteredUsers = useMemo(() => {
      if (!users?.data) return [];

      return users.data.filter((user) => {
        const emailMatch =
          !emailFilter || user.email.toLowerCase().includes(emailFilter);
        const uidMatch =
          !uidFilter || user.uid.toLowerCase().includes(uidFilter);
        return emailMatch && uidMatch;
      });
    }, [users?.data, emailFilter, uidFilter]);

    // Get filter status text
    const filterStatus = useMemo(() => {
      if (!users?.data) return '';

      const isFiltered = emailFilter || uidFilter;
      if (isFiltered) {
        return `${filteredUsers.length} of ${users.data.length} shown`;
      }
      return '';
    }, [users?.data, filteredUsers.length, emailFilter, uidFilter]);

    // User Table Columns
    const userColumns = [
      {
        title: 'UID',
        dataIndex: 'uid',
        key: 'uid',
        width: '40%',
        render: (uid: string) => (
          <Tooltip title={uid}>
            <span className='uid-cell' style={{ fontFamily: 'monospace' }}>
              {uid}
            </span>
          </Tooltip>
        ),
        sortDirections: ['ascend', 'descend'] as SortOrder[],
      },
      {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
        width: '60%',
        render: (email: string) => (
          <Space>
            <MailOutlined />
            <span>{email}</span>
          </Space>
        ),
        sorter: (a: User, b: User) => a.email.localeCompare(b.email),
        sortDirections: ['ascend', 'descend'] as SortOrder[],
      },
    ];

    return (
      <Drawer
        title={
          <Space>
            <UserOutlined />
            <span>Users Matching Filter</span>
            {users && (
              <Tag color='blue'>
                {users.total} Users {filterStatus && `(${filterStatus})`}
              </Tag>
            )}
          </Space>
        }
        width={650}
        onClose={onClose}
        visible={visible}
        className='filter-users-drawer'
        headerStyle={{
          padding: '16px 24px',
          borderBottom: '1px solid #f0f0f0',
        }}
        bodyStyle={{ padding: '20px 24px' }}
        footer={
          users && (
            <div style={{ textAlign: 'right', padding: '10px 16px' }}>
              <Pagination
                current={page}
                pageSize={pageSize}
                total={users.total}
                onChange={onPageChange}
                onShowSizeChange={(current, size) =>
                  onPageSizeChange(current, size)
                }
                showSizeChanger
                showTotal={(total, range) =>
                  `${range[0]}-${range[1]} of ${total} users`
                }
                size='small'
                style={{ marginRight: 8 }}
              />
            </div>
          )
        }
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size='large' />
            <div style={{ marginTop: 16 }}>Loading users...</div>
          </div>
        ) : (
          <>
            {filter && (
              <Card
                style={{ marginBottom: 20 }}
                bordered={false}
                className='filter-details-card'
              >
                <Title level={5} style={{ marginBottom: 16 }}>
                  {filter.name ? (
                    <span>{filter.name}</span>
                  ) : (
                    <span>Filter Details</span>
                  )}
                </Title>
                <Row gutter={[24, 16]}>
                  <Col span={8}>
                    <Statistic
                      title={<Text strong>Role</Text>}
                      value={filter.role}
                      valueStyle={{ fontSize: 16 }}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title={<Text strong>State</Text>}
                      value={filter.state}
                      valueStyle={{ fontSize: 16 }}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title={<Text strong>Level</Text>}
                      value={filter.level}
                      valueStyle={{ fontSize: 16 }}
                    />
                  </Col>
                </Row>

                {filter.excludedEmails && (
                  <>
                    <Divider style={{ margin: '12px 0' }} />
                    <div>
                      <Text
                        strong
                        style={{ display: 'block', marginBottom: 8 }}
                      >
                        Excluded Emails:
                      </Text>
                      <div>
                        {(() => {
                          try {
                            const parsedEmails = JSON.parse(
                              filter.excludedEmails
                            );
                            return parsedEmails.length > 0 ? (
                              parsedEmails.map((email: string) => (
                                <Tag
                                  key={email}
                                  color='blue'
                                  style={{ margin: '0 4px 4px 0' }}
                                >
                                  {email}
                                </Tag>
                              ))
                            ) : (
                              <Text type='secondary'>None</Text>
                            );
                          } catch (e) {
                            return <Text type='secondary'>None</Text>;
                          }
                        })()}
                      </div>
                    </div>
                  </>
                )}
              </Card>
            )}

            {/* User Filtering Section */}
            {users?.data && users.data.length > 0 && (
              <>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}
                >
                  <Button
                    type={filtersVisible ? 'primary' : 'default'}
                    icon={<FilterOutlined />}
                    onClick={toggleFilters}
                  >
                    {filtersVisible ? 'Hide Filters' : 'Show Filters'}
                  </Button>

                  {(emailFilter || uidFilter) && (
                    <Button onClick={clearFilters}>Clear Filters</Button>
                  )}
                </div>

                {filtersVisible && (
                  <Card style={{ marginBottom: 16 }} size='small'>
                    <Form layout='vertical'>
                      <Row gutter={16}>
                        <Col span={12}>
                          <Form.Item label='Filter by Email'>
                            <Input
                              placeholder='Search by email'
                              prefix={<MailOutlined />}
                              value={emailFilter}
                              onChange={handleEmailFilterChange}
                              allowClear
                            />
                          </Form.Item>
                        </Col>
                        <Col span={12}>
                          <Form.Item label='Filter by UID'>
                            <Input
                              placeholder='Search by UID'
                              prefix={<SearchOutlined />}
                              value={uidFilter}
                              onChange={handleUidFilterChange}
                              allowClear
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Form>
                  </Card>
                )}
              </>
            )}

            {users?.data && users.data.length > 0 ? (
              <Table
                columns={userColumns}
                dataSource={filteredUsers}
                rowKey='uid'
                pagination={false}
                size='middle'
                bordered
                className='users-table'
                scroll={{ y: 400 }}
                footer={() =>
                  filteredUsers.length !== users.data.length ? (
                    <Text type='secondary'>
                      Showing {filteredUsers.length} of {users.data.length}{' '}
                      users
                    </Text>
                  ) : null
                }
              />
            ) : (
              <Empty
                description='No users match this filter'
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                style={{ marginTop: 40 }}
              />
            )}
          </>
        )}
      </Drawer>
    );
  }
);

export default FilterUsersDrawer;
