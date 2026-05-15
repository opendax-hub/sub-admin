import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { RecipientFilter, RecipientFilterpayload } from '../model';
import { FETCH_RECIPIENT_FILTERS } from './constant';

export const createRecipientFilter = (filterData: RecipientFilterpayload) => {
  return API.post(config)('/admin/recipient-filters', filterData);
};

export const useCreateRecipientFilter = () => {
  const queryClient = useQueryClient();

  return useMutation<RecipientFilter, Error, RecipientFilterpayload>(
    (filterData: RecipientFilterpayload) => createRecipientFilter(filterData),
    {
      // When the mutation succeeds, invalidate the recipient filters query
      onSuccess: () => {
        queryClient.invalidateQueries([FETCH_RECIPIENT_FILTERS]);
      },
    }
  );
};
