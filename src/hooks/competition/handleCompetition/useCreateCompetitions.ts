import { useMutation, useQueryClient } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_HOST_USER_DETAIL, COMPETITION_HOST_USER_LIST, CREATE_COMPETITION_DETAIL } from "../constants";
import { Competition } from "../types";

export async function createCompetition(body: Competition) {
    const endpoint = `/competitions`;
    return await apiCompetition('post')(endpoint, body);
}

export function useCreateCompetition() {
    const queryClient = useQueryClient();

    return useMutation(
        [CREATE_COMPETITION_DETAIL],
        (body: Competition) => createCompetition(body),
        {
            onSuccess: () => queryClient.invalidateQueries({ queryKey: [
                COMPETITION_HOST_USER_DETAIL,
                COMPETITION_HOST_USER_LIST
            ]})
        }
    )
}
