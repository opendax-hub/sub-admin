import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_HOST_USER_DETAIL } from "../constants";

export async function fetchHostUserBalance(memberId?: string, currencyId?: string) {
    if (!memberId || !currencyId) {
        return null;
    }
    const endpoint = `/host-users/balance/${memberId}/${currencyId}`;
    return await apiCompetition('get')(endpoint);
}

export function useFetchHostUserBalance(memberId?: string, currencyId?: string) {
    return useQuery(
        [COMPETITION_HOST_USER_DETAIL, memberId, currencyId],
        () => fetchHostUserBalance(memberId, currencyId)
    )
}
