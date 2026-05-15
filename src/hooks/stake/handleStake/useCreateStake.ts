import { StakeBody } from '../types/stakeDto';
import { useMutation } from 'react-query';
import { CREATE_STAKE } from '../constants';
import apiStake from '../apiStake';

export const createStake = (body: StakeBody) => {
  return apiStake('post')(`/stake`, body);
};

export const useCreateStake = () => {
  const mutation = useMutation(CREATE_STAKE, (body: StakeBody) => {
    return createStake(body);
  });
  return mutation;
};
