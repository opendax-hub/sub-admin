
import { useMutation } from 'react-query';
import { CREATE_MEMBER } from '../constants';
import apiOurTeam from '../apiOurTeam';
import { memberDto } from '../ourTeam.dto';

export const createMember = (body: memberDto) => {
  return apiOurTeam('post')(`/create/member`, body);
};

export const useCreateMember = () => {
  const mutation = useMutation(CREATE_MEMBER, (body: memberDto) => {
    return createMember (body);
  });
  return mutation;
};
