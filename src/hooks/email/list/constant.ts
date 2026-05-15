import { QueueStatus } from "../model";

export const QUEUE_STATUS_MOCK: QueueStatus = {
  emailNow: {
    count: 0,
    active: 0,
    completed: 401,
    failed: 0,
  },
  emailOnly: {
    count: 0,
    active: 0,
    completed: 37,
    failed: 0,
  },
  emailSchedule: {
    count: 0,
    active: 0,
    completed: 0,
    failed: 0,
  },
};

export const FETCH_QUEUE_STATUS = 'FETCH_QUEUE_STATUS';
export const FETCH_EMAIL_JOBS = 'FETCH_EMAIL_JOBS';
export const FETCH_RECIPIENT_FILTERS ='FETCH_RECIPIENT_FILTERS';
export const FETCH_TEMPLATES = 'FETCH_TEMPLATES';
export const FETCH_EMAIL_LOGS_BY_JOB = 'FETCH_EMAIL_LOGS_BY_JOB';
