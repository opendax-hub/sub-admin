import React from 'react';
import { useParams } from 'react-router-dom';
import { Table, Tag, Spin, Alert, Pagination } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useFetchEmailLogsByJob } from '@/hooks/email/list/useFetchEmailLogsByJob';

const EmailLogs: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = React.useState(1);
  const pageSize = 100;

  const { data, isLoading, error } = useFetchEmailLogsByJob({
    jobId: id || '',
    page,
    limit: pageSize,
  });

  const columns = [
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) =>
        status === 'success' ? (
          <Tag icon={<CheckCircleOutlined />} color='success'>
            Success
          </Tag>
        ) : (
          <Tag icon={<CloseCircleOutlined />} color='error'>
            Failed
          </Tag>
        ),
    },
    {
      title: 'Error Message',
      dataIndex: 'errorMsg',
      key: 'errorMsg',
      render: (msg: string | null) => msg || '-',
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (val: string) => new Date(val).toLocaleString(),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div
        className='d-flex'
        style={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <h2 style={{ fontSize: 20, marginBottom: 16 }}>
          Email Logs for Job ID: {id}
          {data?.total !== undefined && (
            <span style={{ marginLeft: 12, fontSize: 16, color: '#999' }}>
              ({data.total} total)
            </span>
          )}
        </h2>
      </div>

      {isLoading && <Spin tip='Loading email logs...' />}

      {error && (
        <Alert
          type='error'
          message='Failed to load email logs'
          description={(error as Error).message}
          showIcon
        />
      )}

      {!isLoading && data && (
        <>
          <Table
            dataSource={data.data}
            columns={columns}
            rowKey='id'
            pagination={false}
            bordered
          />

          <Pagination
            current={page}
            pageSize={pageSize}
            total={data.total}
            onChange={(newPage) => setPage(newPage)}
            style={{ marginTop: 24, textAlign: 'right' }}
          />
        </>
      )}
    </div>
  );
};

export default EmailLogs;
