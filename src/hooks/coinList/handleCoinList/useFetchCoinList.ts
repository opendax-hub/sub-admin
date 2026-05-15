import { useQuery } from "react-query";
import { apiCoinList } from "../apiCoinList";
import { COIN_LIST, PAGE_SIZE } from "../constants";
import { CoinListFetchArguments, CoinListResponse } from "../type";

export async function fetchCoinList(args?: CoinListFetchArguments) {
    const { page = 1, pageSize = PAGE_SIZE, search = "" } = args || {};
    const endpoint = `/tokens?page=${page}&pageSize=${pageSize}&search=${search}`;
    const result = await apiCoinList('get')(endpoint);
    return result;
}

export function useFetchCoinList(args?: CoinListFetchArguments) {
    return useQuery<CoinListResponse>(
        [COIN_LIST, args],
        () => fetchCoinList(args),
        { keepPreviousData: true }
    );
}