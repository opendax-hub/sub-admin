import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_RANKING_MEMBER_LIST } from "../constants";
import { CompetitionRankingMemberListFetchArguments, CompetitionRankingMemberListResponse } from "../types";

export async function fetchCompetitionRankingMemberList(args: CompetitionRankingMemberListFetchArguments)  {
    const { competitionId } = args;
    const endpoint = `/ranking/${competitionId}/members`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchRankingMemberList(args: CompetitionRankingMemberListFetchArguments) {
    return useQuery<CompetitionRankingMemberListResponse>(
        [COMPETITION_RANKING_MEMBER_LIST, args],
        () => fetchCompetitionRankingMemberList(args),
        { keepPreviousData: true }
    )
}