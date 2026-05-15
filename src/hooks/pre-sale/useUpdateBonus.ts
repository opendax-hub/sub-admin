import { API } from 'api';
import { useMutation } from 'react-query';
import { config } from './config';
import { UPDATE_BONUS } from './constants';
import { CoinBonuse } from './types/pre-sale';

interface IUpdateBonus {
  projectId: number;
  bonusList: CoinBonuse[];
}

export const useUpdateBonus = () => {
  const mutation = useMutation([UPDATE_BONUS], (body: IUpdateBonus) => {
    return API.put(config)(`/admin/bonuses/update`, body);
  });
  return mutation;
};
