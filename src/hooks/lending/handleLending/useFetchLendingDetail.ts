import { useQuery } from "react-query";
import { LENDING_DETAIL } from "../constants";
import { APILendingResponse } from "../apiResponse";
import apiLending from "../apiLending";
import { Lending } from "./type";

interface LendingDetailData {
    lending: Lending
}

export async function fetchLendingDetail(lendingId: string) {
    return await apiLending('get')("lending/" + lendingId);
}

export function useFetchLendingDetail(lendingId: string) {
    const query = useQuery<APILendingResponse<LendingDetailData>>(
        [LENDING_DETAIL, lendingId], 
        () => fetchLendingDetail(lendingId),
        { keepPreviousData: true }
    );

    return query;
}