import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_LIST, PAGE_SIZE } from "../constants";
import { CompetitionListFetchArguments, CompetitionListResponse } from "../types";

export async function fetchCompetitionList(args: CompetitionListFetchArguments) {
    args.page = args.page ?? 1;
    args.pageSize = args.pageSize ?? PAGE_SIZE;

    const queryString = new URLSearchParams();
    Object.keys(args).forEach((key) => {(args as any)[key] && queryString.append(key, (args as any)[key]);});

    const endpoint = `/competitions?${queryString.toString()}`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchCompetitionList(args?: CompetitionListFetchArguments) {
    return useQuery<CompetitionListResponse>(
        [COMPETITION_LIST, args],
        () => fetchCompetitionList(args ?? {}),
        { keepPreviousData: true }
    )
}
