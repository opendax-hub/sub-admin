import { useMutation, useQueryClient } from "react-query";
import { apiCoinList } from "../apiCoinList";
import { COIN_DETAIL, EDIT_COIN_DETAIL } from "../constants";
import { CoinDetail } from "../type";

export async function editCoinDetail(id: string, body: CoinDetail) {
    const endpoint = `/token/${id}`
    return await apiCoinList('put')(endpoint, body);
}

export function useEditCoinDetail(id: string) {
    const queryClient = useQueryClient();
    return useMutation(
        [EDIT_COIN_DETAIL],
        (body: CoinDetail) => editCoinDetail(id, body),
        {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: [COIN_DETAIL], })
                queryClient.invalidateQueries({ queryKey: [EDIT_COIN_DETAIL], })
            },
        }
    )
}