import { useQuery } from 'react-query';
import { API } from 'api';
import { EmailLog } from '../model';
import { config } from '../config';
import { FETCH_EMAIL_LOGS_BY_JOB } from './constant';

export interface EmailLogsResponse {
  data: EmailLog[];
  total: number;
  page: number;
}

interface UseFetchEmailLogsByJobProps {
  jobId: string;
  page?: number;
  limit?: number;
}

export const fetchEmailLogsByJob = (
  jobId: string,
  page = 1,
  limit = 20
): Promise<EmailLogsResponse> => {
  return API.get(config)(`/email-sent-logs/by-job/${jobId}?page=${page}&limit=${limit}`);
};

export const useFetchEmailLogsByJob = ({
  jobId,
  page = 1,
  limit = 20,
}: UseFetchEmailLogsByJobProps) => {
  return useQuery<EmailLogsResponse>(
    [FETCH_EMAIL_LOGS_BY_JOB, jobId, page, limit],
    () => fetchEmailLogsByJob(jobId, page, limit),
    {
      enabled: !!jobId,
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      refetchInterval: 3000,
      retry: 1,
    }
  );
};
