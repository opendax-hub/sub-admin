import { useMutation } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_AWARD_TRANSFER } from "../constants";
import { CompetitionAwardTransferRequestBody } from "../types";

export async function transferAwardCompetition(competitionId: string, body: CompetitionAwardTransferRequestBody) {
    const endpoint = `/competitions/${competitionId}/awards`;
    return await apiCompetition('post')(endpoint, body);
}

export function useTransferAwardCompetition(competitionId: string) {
    return useMutation(
        [COMPETITION_AWARD_TRANSFER],
        (body: CompetitionAwardTransferRequestBody) => transferAwardCompetition(competitionId, body)
    )
}
