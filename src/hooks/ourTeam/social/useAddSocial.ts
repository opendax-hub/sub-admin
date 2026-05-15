import { useMutation, useQueryClient } from 'react-query';
import apiOurTeam from '../apiOurTeam';
import { social } from '../ourTeam.type';
import { FETCH_SOCIAL } from '../constants';

export const createSocial = async (body: Omit<social, 'id'>) => {
  return  apiOurTeam('post')(`/create/social`, body);
};

export const useAddSocial = () => {
    const queryClient = useQueryClient();
  
    return useMutation((body: Omit<social, 'id'>) => createSocial(body), {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [FETCH_SOCIAL] });
      },
    });
  };