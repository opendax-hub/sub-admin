import { useMutation, useQueryClient } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_DETAIL, EDIT_COMPETITION_DETAIL } from "../constants";
import { Competition } from "../types";

export async function fetchCompetitionDetail(competitionId: string, body: Competition) {
    const endpoint = `/competitions/${competitionId}`;
    const result = await apiCompetition('put')(endpoint, body);
    return result;
}

export function useEditCompetition(competitionId: string) {
    const queryClient = useQueryClient();
    return useMutation(
        [EDIT_COMPETITION_DETAIL],
        (body: Competition) => fetchCompetitionDetail(competitionId, body),
        {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: [COMPETITION_DETAIL], })
                queryClient.invalidateQueries({ queryKey: [EDIT_COMPETITION_DETAIL]});
            },
        }
    );
}