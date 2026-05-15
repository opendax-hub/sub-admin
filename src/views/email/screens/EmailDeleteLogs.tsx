import React, { useState } from 'react';
import { Input, Button, Spin, Alert, Typography, Modal, message } from 'antd';
import { useCleanupPreview } from '@/hooks/email/list/useCleanupPreview';
import { useDeleteEmailLogs } from '@/hooks/email/list/useDeleteEmailLogs';

const EmailDeleteLogs: React.FC = () => {
  const [before, setBefore] = useState(() => new Date()?.toISOString());
  const [submittedDate, setSubmittedDate] = useState('');

  const { data, isLoading, error, refetch } = useCleanupPreview(
    submittedDate,
    !!submittedDate
  );
  const { mutate: deleteLogs, isLoading: isDeleting } = useDeleteEmailLogs();

  const handleCheck = () => {
    setSubmittedDate(before);
  };

  const handleDelete = () => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: `Are you sure you want to delete ${data?.count} records before ${submittedDate}?`,
      okText: 'Yes, delete',
      cancelText: 'Cancel',
      onOk: () => {
        deleteLogs(submittedDate, {
          onSuccess: (res) => {
            message.success(
              `Deleted ${res.deletedCount} records before ${res.deletedBefore}`
            );
            refetch();
          },
          onError: (err) => {
            message.error(`Failed to delete logs: ${(err as Error).message}`);
          },
        });
      },
    });
  };

  return (
    <div style={{ maxWidth: 600, margin: '24px auto' }}>
      <Typography.Title level={4}>Cleanup Email Logs</Typography.Title>

      <Input.Search
        placeholder='Enter a date (e.g. 2025-05-26T09:58:03)'
        value={before}
        onChange={(e) => setBefore(e.target.value)}
        onSearch={handleCheck}
        enterButton='Preview'
        loading={isLoading}
      />

      {isLoading && <Spin tip='Loading preview...' style={{ marginTop: 16 }} />}
      {error && (
        <Alert
          type='error'
          message='Error'
          description={(error as Error).message}
          showIcon
          style={{ marginTop: 16 }}
        />
      )}

      {data && (
        <div style={{ marginTop: 24 }}>
          <Typography.Paragraph>
            <strong>Records to delete:</strong> {data.count}
          </Typography.Paragraph>
          <Typography.Paragraph>
            <strong>Earliest created:</strong> {data.minCreatedAt}
          </Typography.Paragraph>
          <Typography.Paragraph>
            <strong>Latest created:</strong> {data.maxCreatedAt}
          </Typography.Paragraph>

          <Button
            type='primary'
            danger
            onClick={handleDelete}
            loading={isDeleting}
            disabled={data.count === 0}
          >
            Delete Logs
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmailDeleteLogs;
