import { useMutation } from 'react-query';
import { API } from 'api';
import { config } from '../config';
import { DeleteLogsResponse } from '../model';

/**
 * Deletes email logs before a specific date
 * @param before ISO or short-date string like '2025-04-27'
 * @returns Promise with result { deletedCount, deletedBefore }
 */
export const deleteEmailLogsBeforeDate = (before: string) => {
  return API.delete(config)(
    `/email-sent-logs/cleanup-confirm?before=${encodeURIComponent(before)}`
  );
};

export const useDeleteEmailLogs = () => {
  return useMutation<DeleteLogsResponse, Error, string>((before: string) =>
    deleteEmailLogsBeforeDate(before)
  );
};
