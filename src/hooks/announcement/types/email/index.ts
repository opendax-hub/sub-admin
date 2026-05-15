export type EmailStatus = 'pending' | 'sent' | 'failed';

export type EmailRole = 'member' | 'broker' | 'trader';

export interface EmailQueue {
  id: number;
  status: EmailStatus;
  role: EmailRole;
  htmlTemplate: string | null;
  headline: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export type CreateEmailQueueDto = Pick<
  EmailQueue,
  'role' | 'htmlTemplate' | 'headline'
>;
