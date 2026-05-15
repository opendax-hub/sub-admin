import React, { useState, useCallback, useMemo } from 'react';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  Modal,
  notification,
  Row,
  Select,
  Tabs,
  Typography,
} from 'antd';
import {
  ClockCircleOutlined,
  SendOutlined,
  UserOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import moment from 'moment';

import { useFetchRecipientFilters } from '@/hooks/email/list/useFetchRecipientFilters';
import { useFetchTemplates } from '@/hooks/email/list/useFetchTemplates';
import { useCreateEmailJob } from '@/hooks/email/list/createEmailJob';
import { useFetchEmailJobs } from '@/hooks/email/list/useFetchEmailJobs';
import {
  CreateEmailJobPayload,
  EmailJob,
  emailJobType,
  EmailTemplate,
  RecipientFilter,
} from '@/hooks/email/model';

import RecentJobsTable from '../components/RecentJobsTable';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;
const { confirm } = Modal;

/* ------------ Form values ------------ */
interface NowFormValues {
  name?: string;
  templateId: string;
  filterId?: string;
}
interface OnlyFormValues {
  name?: string;
  templateId: string;
  recipients: string[];
}
interface ScheduleFormValues {
  name?: string;
  templateId: string;
  filterId: string;
  scheduledAt: moment.Moment;
}
type FormValues = NowFormValues | OnlyFormValues | ScheduleFormValues;

/* ------------ Hooks: forms ------------ */
const useEmailForms = () => {
  const [nowForm] = Form.useForm<NowFormValues>();
  const [onlyForm] = Form.useForm<OnlyFormValues>();
  const [scheduleForm] = Form.useForm<ScheduleFormValues>();
  return { nowForm, onlyForm, scheduleForm };
};

/* ------------ Options helper (mẫu mới) ------------ */
const useEmailOptions = (templates?: EmailTemplate[], filters?: RecipientFilter[]) => {
  const getTemplateMeta = useCallback(
    (id: string):
      | {
          title?: string;
          langs: string[];
        }
      | undefined => {
      const t = templates?.find((x) => x.template?.id === id);
      if (!t) return undefined;
      const langs = (t.translations || [])
        .map((tr) => tr.lang)
        .filter(Boolean);
      return { title: t.template?.title, langs };
    },
    [templates]
  );

  const getFilterName = useCallback(
    (id: string): string | undefined => filters?.find((f) => f.id === id)?.name,
    [filters]
  );

  return { getTemplateMeta, getFilterName };
};

const EmailJobs: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<emailJobType>('now');
  const { nowForm, onlyForm, scheduleForm } = useEmailForms();
  const navigate = useAppNavigate();

  const { data: templates, isLoading: isTemplatesLoading } =
    useFetchTemplates<EmailTemplate[]>();
  const { data: filters, isLoading: isFiltersLoading } = useFetchRecipientFilters();
  const {
    data: jobs,
    isLoading: isJobsLoading,
    refetch: refetchJobs,
  } = useFetchEmailJobs();

  const { mutate: createJob, isLoading: isCreatingJob } = useCreateEmailJob();
  const { getTemplateMeta, getFilterName } = useEmailOptions(templates, filters);

  /* ------------ Confirm & Submit ------------ */
  const handleConfirm = useCallback(
    (type: emailJobType, values: FormValues, form: any) => {
      const payload: CreateEmailJobPayload = {
        type,
        templateId: values.templateId,
        ...(values.name && { name: values.name }),
        ...('filterId' in values && values.filterId && { filterId: values.filterId }),
        ...('recipients' in values && values.recipients && { recipients: values.recipients }),
        ...('scheduledAt' in values &&
          values.scheduledAt && { scheduledAt: values.scheduledAt.toISOString() }),
      };

      const meta = getTemplateMeta(values.templateId);
      const langsText = meta?.langs?.length ? meta.langs.join(' ') : '—';

      const contentItems = [
        values.name && (
          <p key="name">
            <strong>Job Name:</strong> {values.name}
          </p>
        ),
        <p key="template">
          <strong>Template:</strong> {meta?.title || values.templateId}
          {meta?.langs && meta.langs.length ? (
            <>
              {' '}
              <span style={{ color: '#6b7280' }}>({langsText})</span>
            </>
          ) : null}
        </p>,
        'recipients' in values &&
          values.recipients && (
            <p key="recipients">
              <strong>Recipients:</strong> {values.recipients.length} email(s)
            </p>
          ),
        'filterId' in values &&
          values.filterId && (
            <p key="filter">
              <strong>Filter:</strong> {getFilterName(values.filterId)}
            </p>
          ),
        'scheduledAt' in values &&
          values.scheduledAt && (
            <p key="scheduledAt">
              <strong>Scheduled for:</strong> {values.scheduledAt.format('YYYY-MM-DD HH:mm:ss')}
            </p>
          ),
      ];

      let title = 'Confirm Email Job';
      if (type === 'now') title = 'Confirm Send Now';
      else if (type === 'only') title = 'Confirm Send to Recipients';
      else if (type === 'schedule') title = 'Confirm Schedule Email';

      confirm({
        title,
        icon: <ExclamationCircleOutlined />,
        content: <div>{contentItems}</div>,
        onOk: () => submitJob(payload, form),
      });
    },
    [getFilterName, getTemplateMeta]
  );

  const submitJob = useCallback(
    (payload: CreateEmailJobPayload, form: any) => {
      createJob(payload, {
        onSuccess: (data: EmailJob) => {
          notification.success({
            message: 'Email Job Created',
            description: `Job ID: ${data.id} has been successfully created.`,
          });
          form.resetFields();
          refetchJobs();
          navigate('/email/dashboard');
        },
        onError: (error: any) => {
          notification.error({
            message: 'Failed to Create Email Job',
            description: error?.message || 'An unexpected error occurred.',
          });
        },
      });
    },
    [createJob, refetchJobs, navigate]
  );

  /* ------------ Common form items (template select) ------------ */
  const commonFormItems = useMemo(
    () => (
      <>
        <Form.Item name="name" label="Job Name (Optional)">
          <Input placeholder="Enter a name" disabled={isCreatingJob} />
        </Form.Item>

        <Form.Item
          name="templateId"
          label="Email Template"
          rules={[{ required: true, message: 'Please select an email template' }]}
        >
          <Select
            placeholder="Select a template"
            loading={isTemplatesLoading}
            disabled={isCreatingJob}
            showSearch
            optionFilterProp="children"
            filterOption={(input: string, option: any) =>
              option?.children?.toLowerCase().includes(input.toLowerCase())
            }
          >
            {templates?.map((t) => (
              <Option key={t.template?.id} value={t.template?.id || ''}>
                {t.template?.title || t.template?.id}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </>
    ),
    [isCreatingJob, isTemplatesLoading, templates]
  );

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Email Jobs</Title>
      <Text type="secondary">Create and manage email jobs. Choose a job type to get started.</Text>

      <Card style={{ marginTop: 24 }}>
        <Tabs
          activeKey={selectedTab}
          onChange={(key) => setSelectedTab(key as emailJobType)}
          type="card"
          size="large"
        >
          {/* -------- Send Now -------- */}
          <TabPane
            tab={
              <span>
                <SendOutlined /> Send Now
              </span>
            }
            key="now"
          >
            <Form
              form={nowForm}
              layout="vertical"
              onFinish={(v: NowFormValues) => handleConfirm('now', v, nowForm)}
            >
              {commonFormItems}

              <Form.Item name="filterId" label="Recipient Filter (Optional)">
                <Select
                  placeholder="Select a recipient filter"
                  loading={isFiltersLoading}
                  disabled={isCreatingJob}
                  allowClear
                  showSearch
                  optionFilterProp="children"
                  filterOption={(input: string, option: any) =>
                    option?.children?.toLowerCase().includes(input.toLowerCase())
                  }
                >
                  {filters?.map((f) => (
                    <Option key={f.id} value={f.id}>
                      {f.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={isCreatingJob} icon={<SendOutlined />}>
                Send Email Now
              </Button>
            </Form>
          </TabPane>

          {/* -------- Send to specific recipients -------- */}
          <TabPane
            tab={
              <span>
                <UserOutlined /> Send to Specific Recipients
              </span>
            }
            key="only"
          >
            <Form
              form={onlyForm}
              layout="vertical"
              onFinish={(v: OnlyFormValues) => handleConfirm('only', v, onlyForm)}
            >
              {commonFormItems}

              <Form.Item
                name="recipients"
                label="Email Recipients"
                rules={[{ required: true, message: 'Please enter at least one recipient email' }]}
                extra="Type email address and press Enter to add"
              >
                <Select
                  mode="tags"
                  style={{ width: '100%' }}
                  placeholder="Enter recipient emails"
                  disabled={isCreatingJob}
                  tokenSeparators={[',', ' ', ';']}
                />
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={isCreatingJob} icon={<SendOutlined />}>
                Send to Specific Recipients
              </Button>
            </Form>
          </TabPane>

          {/* -------- Schedule -------- */}
          <TabPane
            tab={
              <span>
                <ClockCircleOutlined /> Schedule Email
              </span>
            }
            key="schedule"
          >
            <Form
              form={scheduleForm}
              layout="vertical"
              onFinish={(v: ScheduleFormValues) => handleConfirm('schedule', v, scheduleForm)}
            >
              <Row gutter={16}>
                <Col span={12}>{commonFormItems}</Col>
                <Col span={12}>
                  <Form.Item
                    name="scheduledAt"
                    label="Schedule Date & Time"
                    rules={[{ required: true, message: 'Please select schedule time' }]}
                  >
                    <DatePicker
                      showTime
                      style={{ width: '100%' }}
                      disabledDate={(current) => current && current < moment().startOf('day')}
                      disabled={isCreatingJob}
                    />
                  </Form.Item>

                  <Form.Item
                    name="filterId"
                    label="Recipient Filter"
                    rules={[{ required: true, message: 'Please select a recipient filter' }]}
                  >
                    <Select
                      placeholder="Select a recipient filter"
                      loading={isFiltersLoading}
                      disabled={isCreatingJob}
                      showSearch
                      optionFilterProp="children"
                      filterOption={(input: string, option: any) =>
                        option?.children?.toLowerCase().includes(input.toLowerCase())
                      }
                    >
                      {filters?.map((f) => (
                        <Option key={f.id} value={f.id}>
                          {f.name}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Button
                type="primary"
                htmlType="submit"
                loading={isCreatingJob}
                icon={<ClockCircleOutlined />}
              >
                Schedule Email
              </Button>
            </Form>
          </TabPane>
        </Tabs>
      </Card>

      {/* Recent jobs */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <Title level={3} style={{ margin: 0 }}>
            Recent Email Jobs
          </Title>
          <Button onClick={() => refetchJobs()} disabled={isJobsLoading} icon={<ClockCircleOutlined />}>
            Refresh
          </Button>
        </div>
        <Card>
          <RecentJobsTable jobs={jobs || []} loading={isJobsLoading} pageSize={10} />
        </Card>
      </div>
    </div>
  );
};

export default EmailJobs;
