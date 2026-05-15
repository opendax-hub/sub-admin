import { useQuery } from 'react-query';
import { API } from 'api';
import { config } from '../config';
import { CleanupPreviewResponse } from '../model';



export const fetchCleanupPreview = (before: string): Promise<CleanupPreviewResponse> => {
  return API.get(config)(`/email-sent-logs/cleanup-preview?before=${encodeURIComponent(before)}`);
};

export const useCleanupPreview = (before: string, enabled = true) => {
  return useQuery<CleanupPreviewResponse>(
    ['cleanup-preview', before],
    () => fetchCleanupPreview(before),
    {
      enabled: !!before && enabled,
      refetchOnWindowFocus: false,
    }
  );
};
