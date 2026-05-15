import { useMutation, useQueryClient } from 'react-query';
import apiLending from '../apiLending';
import { EDIT_LENDING, LENDING_DETAIL } from '../constants';
import { Lending } from './type';

export function editLending(body: Lending, id: number) {
  return apiLending('put')('/lending/' + id, body);
}

export function useEditLending(id: number) {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    EDIT_LENDING,
    (body: Lending) => {
      return editLending(body, id);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [LENDING_DETAIL] });
      },
    }
  );

  return mutation;
}
