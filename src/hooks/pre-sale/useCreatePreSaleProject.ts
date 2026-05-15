import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from './config';
import { CREATE_FREE_SALE_PROJECT, GET_FREE_SALE_LIST } from './constants';
import { ICreateProject } from './types/pre-sale';

export const useCreatePreSaleProject = () => {
    const queryClient = useQueryClient();
  
  const mutation = useMutation(
    [CREATE_FREE_SALE_PROJECT],
    (body: ICreateProject) => {
      return API.post(config)(`/admin/projects`, body);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(GET_FREE_SALE_LIST);
      },
      onError: (error) => {
        console.error('Failed to create bot configuration:', error);
      },
    }
  );
  return mutation;
};
