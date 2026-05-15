import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_RANKING_MEMBER_LIST } from "../constants";
import { CompetitionHistoryListFetchArguments, CompetitionHistoryListResponse } from "../types";

export async function fetchCompetitionHistoryList(args: CompetitionHistoryListFetchArguments)  {
    const { competitionId } = args;
    const endpoint = `/history/${competitionId}`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchHistory(args: CompetitionHistoryListFetchArguments) {
    return useQuery<CompetitionHistoryListResponse>(
        [COMPETITION_RANKING_MEMBER_LIST, args],
        () => fetchCompetitionHistoryList(args),
        { keepPreviousData: true }
    )
}
