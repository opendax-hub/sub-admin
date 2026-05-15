import { useMutation, useQueryClient } from "react-query";
import { apiCoinList } from "../apiCoinList";
import { COIN_LIST, DELETE_COIN_DETAIL } from "../constants";

export async function deleteCoinDetail(currencyId: string) {
    const endpoint = `/token/${currencyId}`;
    return await apiCoinList('delete')(endpoint);
}

export function useDeleteCoinDetail() {
    const queryClient = useQueryClient();
    return useMutation(
        [DELETE_COIN_DETAIL],
        (currencyId: string) => deleteCoinDetail(currencyId),
        {
            onSuccess: () => queryClient.invalidateQueries({ queryKey: [COIN_LIST] })
        }
    )
}