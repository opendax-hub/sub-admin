import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { CreateEmailJobPayload, EmailJob } from '../model';
import { FETCH_EMAIL_JOBS } from '../list/constant';

/**
 * Creates a new email job
 * @param jobData The job data to create
 * @returns Promise with the created job
 */
export const createEmailJob = (jobData: CreateEmailJobPayload) => {
  return API.post(config)('/admin/email-jobs', jobData);
};

/**
 * Hook for creating email jobs
 * @returns React Query mutation object for job creation
 */
export const useCreateEmailJob = () => {
  const queryClient = useQueryClient();

  return useMutation<EmailJob, Error, CreateEmailJobPayload>(
    (jobData: CreateEmailJobPayload) => createEmailJob(jobData),
    {
      // When the mutation succeeds, invalidate the email jobs query
      onSuccess: () => {
        queryClient.invalidateQueries([FETCH_EMAIL_JOBS]);
      },
    }
  );
};
