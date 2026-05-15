import { useQuery } from "react-query";
import { apiCoinList } from "../apiCoinList";
import { COIN_ID_LIST } from "../constants";
import { CoinIdListResponse } from "../type";

export async function fetchCoinIdList() {
    const endpoint = `/tokens/id`;
    const result = await apiCoinList('get')(endpoint);
    return result;
}

export function useFetchCoinIdList() {
    return useQuery<CoinIdListResponse>(
        [COIN_ID_LIST],
        () => fetchCoinIdList(),
        { keepPreviousData: true }
    );
}