import { useQuery } from 'react-query';
import { Winner } from './winner';
import apiTelegramTask from './telegramTaskApi';
import { LIST_WINNER } from './constants';



export type WinnerListResponse = {
  data: { winners: Winner[] };
};

export const fetchWinnerList = async () => {
  const result = await apiTelegramTask('get')(`admin/winners`);
  return result;
};

export const useFetchWinnerList = () => {
  return useQuery<WinnerListResponse>([LIST_WINNER], () =>fetchWinnerList()
  );
};
