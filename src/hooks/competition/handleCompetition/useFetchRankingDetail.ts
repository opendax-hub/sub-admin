import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_RANKING_LIST, RANKING_PAGE_SIZE } from "../constants";
import { CompetitionRankingFetchArguments, CompetitionRankingFetchResponse } from "../types";

export async function fetchCompetitionRanking(args: CompetitionRankingFetchArguments) {
    args.page = args.page ?? 1;
    args.pageSize = args.pageSize ?? RANKING_PAGE_SIZE;

    const queryString = new URLSearchParams();
    Object.keys(args).forEach((key) => {(args as any)[key] && queryString.append(key, (args as any)[key]);});
    const endpoint = `/ranking/${args.competitionId}/detail?${queryString.toString()}`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchCompetitionRankingDetail(args: CompetitionRankingFetchArguments) {
    return useQuery<CompetitionRankingFetchResponse>(
        [COMPETITION_RANKING_LIST, args],
        () => fetchCompetitionRanking(args),
        { keepPreviousData: true }
    )
}
