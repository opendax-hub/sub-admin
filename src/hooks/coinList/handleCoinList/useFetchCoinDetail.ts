import { useQuery } from "react-query";
import { apiCoinList } from "../apiCoinList";
import { CoinDetailFetchArguments, CoinDetailResponse } from "../type";
import { COIN_DETAIL } from "../constants";

export async function fetchCoinDetail({ currencyId }: CoinDetailFetchArguments) {
    const endpoint = `/token/detail/${currencyId}`;
    return await apiCoinList('get')(endpoint);
}

export function useFetchCoinDetail(args: CoinDetailFetchArguments) {
    args.autoRefetch = args.autoRefetch ?? true;
    return useQuery<CoinDetailResponse>(
        [COIN_DETAIL, args],
        () => fetchCoinDetail(args),
        {
            keepPreviousData: true,
            staleTime: args.autoRefetch ? 0 : Infinity,
            cacheTime: args.autoRefetch ? 0 : Infinity,
        }
    )
}