import { useMutation } from 'react-query';
import { UPDATE_MEMBER } from '../constants';
import apiOurTeam from '../apiOurTeam';
import { memberDto } from '../ourTeam.dto';

export const updateMember = (id: string, body: memberDto) => {
  return apiOurTeam('put')(`/edit/member/${id}`, body);
};

export const useUpdateMember = () => {
  const mutation = useMutation(
    [UPDATE_MEMBER],
    (params: { id: string; body: memberDto }) => {
      return updateMember(params.id, params.body);
    }
  );
  return mutation;
};
