import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { EmailJob } from '../model';
import { FETCH_EMAIL_JOBS } from './constant';

export const fetchEmailJobs = () => {
  return API.get(config)('/admin/email-jobs');
};

export const useFetchEmailJobs = (options = {}) => {
  return useQuery<EmailJob[]>([FETCH_EMAIL_JOBS], () => fetchEmailJobs(), {
    refetchOnWindowFocus: false,
    refetchInterval: 3000, 
    retry: 2,
    keepPreviousData: true,
    ...options,
  });
};
