
import { useMutation, useQueryClient } from 'react-query';
import { DELETE_MEMBER, FETCH_MEMBER } from '../constants';
import apiOurTeam from '../apiOurTeam';

export const deleteMember = (id: string) => {
  return  apiOurTeam('delete')(`/delete/member/${id}`);
};

export const useDeleteMember = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation(DELETE_MEMBER, (id: string) => {
    return  deleteMember(id);
  },{
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FETCH_MEMBER] });
    },
  });
  return mutation;
};
