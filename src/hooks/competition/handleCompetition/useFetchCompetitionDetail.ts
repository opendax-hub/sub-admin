import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_DETAIL } from "../constants";
import { CompetitionDetailFetchArguments, CompetitionDetailResponse } from "../types";

export async function fetchCompetitionDetail(args: CompetitionDetailFetchArguments)  {
    const { competitionId } = args;
    const endpoint = `/competitions/${competitionId}`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchCompetitionDetail(args: CompetitionDetailFetchArguments) {
    args.autoRefetch = args.autoRefetch ?? true;
    return useQuery<CompetitionDetailResponse>(
        [COMPETITION_DETAIL],
        () => fetchCompetitionDetail(args),
        {
            keepPreviousData: true,
            staleTime: args.autoRefetch ? 0 : Infinity,
            cacheTime: args.autoRefetch ? 0 : Infinity,
        }
    );
}