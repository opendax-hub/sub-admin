import { useMutation, useQueryClient } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_LIST, DELETE_COMPETITION_DETAIL } from "../constants";

export async function deleteCompetitionDetail(id: string) {
    const endpoint = `/competitions/${id}`;
    return await apiCompetition('delete')(endpoint);
}

export function useDeleteCompetitionDetail() {
    const queryClient = useQueryClient();
    return useMutation(
        [DELETE_COMPETITION_DETAIL],
        (id: string) => deleteCompetitionDetail(id),
        {
            onSuccess: () => queryClient.invalidateQueries({ queryKey: [COMPETITION_LIST] })
        }
    )
}