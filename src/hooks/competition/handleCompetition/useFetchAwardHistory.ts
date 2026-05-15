import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_HISTORY_AWARD_LIST, HISTORY_PAGE_SIZE } from "../constants";
import { CompetitionAwardHistoryFetchArguments, CompetitionAwardHistoryFetchResponse } from "../types";

export async function fetchCompetitionAwardHistory(args: CompetitionAwardHistoryFetchArguments) {
    args.page = args.page ?? 1;
    args.pageSize = args.pageSize ?? HISTORY_PAGE_SIZE;

    const queryString = new URLSearchParams();
    Object.keys(args).forEach((key) => {(args as any)[key] && queryString.append(key, (args as any)[key]);});

    const endpoint = `/history/awards?${queryString.toString()}`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchCompetitionAwardHistory(args: CompetitionAwardHistoryFetchArguments) {
    return useQuery<CompetitionAwardHistoryFetchResponse>(
        [COMPETITION_HISTORY_AWARD_LIST, args],
        () => fetchCompetitionAwardHistory(args),
        { keepPreviousData: true }
    )
}
