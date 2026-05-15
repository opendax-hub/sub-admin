import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_HISTORY_TRANSFER_LIST, HISTORY_PAGE_SIZE } from "../constants";
import { CompetitionTransferHistoryFetchArguments, CompetitionTransferHistoryFetchResponse } from "../types";

export async function fetchCompetitionTransferHistory(args: CompetitionTransferHistoryFetchArguments) {
    args.page = args.page ?? 1;
    args.pageSize = args.pageSize ?? HISTORY_PAGE_SIZE;

    const queryString = new URLSearchParams();
    Object.keys(args).forEach((key) => {(args as any)[key] && queryString.append(key, (args as any)[key]);});

    const endpoint = `/history/transfer?${queryString.toString()}`;
    const result = await apiCompetition('get')(endpoint);
    return result;
}

export function useFetchCompetitionTransferHistory(args: CompetitionTransferHistoryFetchArguments) {
    return useQuery<CompetitionTransferHistoryFetchResponse>(
        [COMPETITION_HISTORY_TRANSFER_LIST, args],
        () => fetchCompetitionTransferHistory(args),
        { keepPreviousData: true }
    )
}
