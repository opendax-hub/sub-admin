import React, { useState, useMemo, useCallback } from 'react';
import {
  Card,
  Table,
  Typography,
  Input,
  Button,
  Row,
  Col,
  Alert,
  Modal,
  Divider,
  Tabs,
  Tag,
} from 'antd';
import {
  SearchOutlined,
  MailOutlined,
  FilterOutlined,
  ReloadOutlined,
  EyeOutlined,
} from '@ant-design/icons';

import { useFetchTemplates } from '@/hooks/email/list/useFetchTemplates';
import type { EmailTemplate } from '@/hooks/email/model';
import type { TableProps } from 'antd';

const { Title, Text } = Typography;

type TemplateRow = {
  key: string;
  id?: string;
  title?: string;
  createdAt?: string;
  translationsCount: number;
  langs: string[];     // e.g. ['en','ko','zh']
  subjects: string[];  // subjects across translations (for filtering)
  raw: EmailTemplate;
};

const fmtDate = (s?: string) => (s ? new Date(s).toLocaleString() : '—');

const EmailTemplates: React.FC = () => {
  // Filters
  const [subjectFilter, setSubjectFilter] = useState<string>('');

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);

  // Fetch data
  const {
    data: templates,
    isLoading,
    error,
    refetch,
  } = useFetchTemplates<EmailTemplate[]>();

  // Build table rows at template level
  const rows: TemplateRow[] = useMemo(() => {
    if (!templates?.length) return [];
    return templates.map((t, idx) => {
      const tr = t.translations || [];
      const langs = tr.map(x => x.lang).filter(Boolean);
      const subjects = tr.map(x => x.subject || '').filter(Boolean);
      return {
        key: t.template?.id || `tpl-${idx}`,
        id: t.template?.id,
        title: t.template?.title,
        createdAt: t.template?.createdAt,
        translationsCount: tr.length,
        langs,
        subjects,
        raw: t,
      };
    });
  }, [templates]);

  // Apply subject filter across all translations of the template
  const filteredRows = useMemo(() => {
    const q = subjectFilter.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(r => r.subjects.some(s => s.toLowerCase().includes(q)));
  }, [rows, subjectFilter]);

  // Handlers
  const handleViewTemplate = useCallback((r: TemplateRow) => {
    setSelectedTemplate(r.raw);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => setModalVisible(false), []);

  const handleSubjectFilterChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setSubjectFilter(e.target.value),
    []
  );

  const handleRefresh = useCallback(() => refetch(), [refetch]);
  const resetFilters = useCallback(() => setSubjectFilter(''), []);

  // Columns (template-level) — no "Updated At"
  const columns = useMemo<TableProps<TemplateRow>['columns']>(
    () => [
      {
        title: 'Title',
        dataIndex: 'title',
        key: 'title',
        render: (text?: string) => <Text ellipsis={{ tooltip: text }}>{text || '—'}</Text>,
        sorter: (a, b) => (a.title || '').localeCompare(b.title || ''),
      },
      {
        title: 'Languages',
        dataIndex: 'langs',
        key: 'langs',
        render: (langs: string[]) =>
          langs.length ? langs.sort().map(l => <Tag key={l}>{l}</Tag>) : '—', // keep lowercase: en ko zh
      },
      {
        title: 'Translations',
        dataIndex: 'translationsCount',
        key: 'translationsCount',
        width: 130,
        sorter: (a, b) => a.translationsCount - b.translationsCount,
      },
      {
        title: 'Created At',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: 170,
        render: (d?: string) => fmtDate(d),
        sorter: (a, b) =>
          new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime(),
        defaultSortOrder: 'descend',
      },
      {
        title: 'Actions',
        key: 'actions',
        width: 120,
        render: (_, record) => (
          <Button
            type="primary"
            icon={<EyeOutlined />}
            size="small"
            onClick={() => handleViewTemplate(record)}
          >
            View
          </Button>
        ),
      },
    ],
    [handleViewTemplate]
  );

  if (error) {
    return (
      <Alert
        message="Error Loading Templates"
        description="Failed to load email templates. Please try again later."
        type="error"
        showIcon
      />
    );
  }

  const isResetDisabled = !subjectFilter;
  const totalTemplates = rows.length;
  const totalFiltered = filteredRows.length;

  return (
    <div className="email-templates-container" style={{ padding: 24 }}>
      {/* Header - short title */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Title level={2}>
          <MailOutlined /> Templates
        </Title>
        <Button icon={<ReloadOutlined />} onClick={handleRefresh} loading={isLoading}>
          Refresh
        </Button>
      </div>

      {/* Filters */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col xs={24} sm={24} md={21} lg={21}>
            <Input
              placeholder="Filter by subject"
              value={subjectFilter}
              onChange={handleSubjectFilterChange}
              prefix={<SearchOutlined />}
              allowClear
            />
          </Col>
          <Col xs={24} sm={24} md={3} lg={3} style={{ textAlign: 'right' }}>
            <Button icon={<FilterOutlined />} onClick={resetFilters} disabled={isResetDisabled}>
              Reset
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Table (template-level) */}
      <Card>
        <Table<TemplateRow>
          columns={columns}
          dataSource={filteredRows}
          rowKey="key"
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            pageSizeOptions: ['10', '20', '50'],
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} templates`,
          }}
          loading={isLoading}
          bordered
          size="middle"
          scroll={{ x: 'max-content' }}
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={5}>
                  <Text type="secondary">
                    Showing {totalFiltered} template(s)
                    {totalTemplates !== totalFiltered && ` (filtered from ${totalTemplates})`}
                  </Text>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </Card>

      {/* Modal: all translations in tabs */}
      <Modal
        title={selectedTemplate?.template?.title || 'Template Preview'}
        open={modalVisible}
        onCancel={handleCloseModal}
        footer={[
          <Button key="close" onClick={handleCloseModal}>
            Close
          </Button>,
        ]}
        width={960}
      >
        {selectedTemplate ? (
          <div className="template-details">
            {/* Template meta */}
            <div className="template-info" style={{ marginBottom: 16 }}>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Text strong>Template ID: </Text>
                  <Text>{selectedTemplate.template?.id || '—'}</Text>
                </Col>
                <Col span={12}>
                  <Text strong>Created: </Text>
                  <Text>{fmtDate(selectedTemplate.template?.createdAt)}</Text>
                </Col>
              </Row>
            </div>

            <Divider />

            {/* Tabs per translation */}
            <Tabs
              defaultActiveKey={selectedTemplate.translations?.[0]?.lang || '0'}
              items={(selectedTemplate.translations || [])
                .sort((a, b) => (a.lang || '').localeCompare(b.lang || ''))
                .map((tr) => ({
                  key: tr.lang || tr.id || Math.random().toString(36).slice(2),
                  label: (
                    <span>
                      <Tag>{tr.lang || '—'}</Tag> {/* keep lowercase */}
                    
                    </span>
                  ),
                  children: (
                    <div>
                      <div style={{ marginBottom: 12 }}>
                        <Row gutter={[16, 16]}>
                          <Col span={24}>
                            <Text strong>Subject: </Text>
                            <Text>{tr.subject || '—'}</Text>
                          </Col>
                          <Col span={12}>
                            <Text strong>Created: </Text>
                            <Text>{fmtDate(tr.createdAt)}</Text>
                          </Col>
                        </Row>
                      </div>
                      <div
                        style={{
                          border: '1px solid #e5e7eb',
                          borderRadius: 8,
                          overflow: 'auto',
                          maxHeight: 600,
                          background: '#fff',
                        }}
                      >
                        <div
                          dangerouslySetInnerHTML={{
                            __html: tr.contentHtml || '',
                          }}
                        />
                      </div>
                    </div>
                  ),
                }))}
            />
          </div>
        ) : null}
      </Modal>
    </div>
  );
};

export default EmailTemplates;
