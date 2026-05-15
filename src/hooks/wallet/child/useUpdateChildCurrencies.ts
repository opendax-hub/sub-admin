import { API } from 'api';
import { useMutation } from 'react-query';
import { useRecoilState } from 'recoil';
import { childCurrenciesState } from 'recoils';
import { config } from '../config';

interface updateChildCurrenciesDto {
  removedIds: number[];
  newChilds: string[];
  parent_id: string;
}
export const updateChildCurrencies = (body: updateChildCurrenciesDto) => {
  return API.put(config)('/admin/wallet/relation-currency/update-child', body);
};
export const useUpdateChildCurrencies = () => {
  const [currencies, setChildCurrencies] = useRecoilState(childCurrenciesState);

  return useMutation(
    (body: updateChildCurrenciesDto) => updateChildCurrencies(body),
    {
      retry: 2,
      onSuccess(data: ChildCurrency[], variables, context) {
        setChildCurrencies([...data]);
      },
    }
  );
};
