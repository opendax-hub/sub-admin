export interface QueueStatus {
  emailNow: {
    count: number;
    active: number;
    completed: number;
    failed: number;
  };
  emailOnly: {
    count: number;
    active: number;
    completed: number;
    failed: number;
  };
  emailSchedule: {
    count: number;
    active: number;
    completed: number;
    failed: number;
  };
}

export type emailJobType = 'now' | 'only' | 'schedule';
export type emailJobStatus = 'pending' | 'processing' | 'sent' | 'failed';

export interface Template {
  id?: string;
  title: string;
  isActive: number;
  createdAt?: string ;
  updatedAt?: string;
}

export interface TemplateTranslation {
  id?: string;
  templateId?: string;
  lang: string;
  subject: string;
  contentHtml: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EmailTemplate{
  template: Template;
  translations: TemplateTranslation[];
}

export type CreateTemplatePayload  = EmailTemplate;

export interface EmailJob {
  id: string;
  type: emailJobType;
  name?: string;
  filterId?: string;
  templateId: string;
  scheduledAt?: string;
  status: emailJobStatus;
  errorMsg: string | null;
  createdAt: string;
  updateAt: string;
  template: EmailTemplate;
  filter?: RecipientFilter;
  sheet?: string;
}

export interface RecipientFilter {
  name: any;
  id: string;
  role: string;
  state: string;
  level: number;
  group: string;
  excludedEmails: string;
  createdAt: string;
  updatedAt: string;
}

export interface RecipientFilterpayload {
  role: string;
  state: string;
  level: number;
  group: string;
  excludedEmails: string[];
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface User {
  uid: string;
  email: string;
}

export interface FilterUsersResponse {
  filter: RecipientFilter;
  users: PaginatedResult<User>;
}

export interface CreateEmailJobPayload {
  type: emailJobType;
  templateId: string;
  scheduledAt?: string;
  name?: string;
  filterId?: string;
  recipients?: string[];
}

export interface EmailLog {
  id: string;
  jobId: string;
  email: string;
  status: 'success' | 'failed';
  errorMsg?: string | null;
  createdAt: string;
  updatedAt: string;
}


export interface DeleteLogsResponse {
  deletedCount: number;
  deletedBefore: string;
}

export interface CleanupPreviewResponse {
  deleteBefore: string;
  count: number;
  minCreatedAt?: string;
  maxCreatedAt?: string;
}
