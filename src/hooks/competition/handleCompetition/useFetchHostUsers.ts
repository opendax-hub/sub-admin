import { useQuery } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { COMPETITION_HOST_USER_LIST } from "../constants";
import { useDebounce } from "@/hooks/stake/helpers/useDebounce";

export interface Member {
    id: string;
    uid: string;
    email: string;
    level: number;
    role: string;
    group: string;
    state: string;
    createdAt: Date;
    updatedAt: Date;
    username: string | null;
}

export async function fetchHostUsers(search: string) {
    const endpoint = `/host-users?search=${search}`;
    return await apiCompetition('get')(endpoint);
}

export function useFetchHostUsers(search: string) {
    const debouncedSearch = useDebounce(search, 300);

    return useQuery(
        [COMPETITION_HOST_USER_LIST, debouncedSearch],
        () => fetchHostUsers(debouncedSearch),
        {
            enabled: !!debouncedSearch.length,
            staleTime: 30 * 1000, // cache for 30 seconds
            cacheTime: 5 * 60 * 1000, // keep in cache for 5 minutes
            retry: 1, // only retry once on failure
            retryDelay: 1000, // wait 1 second before retry
        }
    )
}
