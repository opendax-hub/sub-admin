import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';

export interface IUpdateStatusPayload {
  listingId: number;
  status: 'accept' | 'reject' | 'completed';
  note?: string;
}

export const updateListingStatus = (
  payload: IUpdateStatusPayload
): Promise<{ message: string }> => {
  return API.post(config)('admin/listing/status', payload);
};

export const useUpdateListingStatus = () => {
  const mutation = useMutation(
    (payload: IUpdateStatusPayload) => {
      return updateListingStatus(payload);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
