import { useMutation } from "react-query";
import { apiCoinList } from "../apiCoinList";
import { CoinDetail } from "../type";
import { CREATE_COIN_DETAIL } from "../constants";

export async function createCoinDetail(body: CoinDetail) {
    const endpoint = `/token`;
    return await apiCoinList('post')(endpoint, body);
}

export function useCreateCoinDetail() {
    return useMutation(
        [CREATE_COIN_DETAIL],
        (body: CoinDetail) => createCoinDetail(body)
    )
}