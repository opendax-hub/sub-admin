import { API, HTTPMethod } from "@/api";
import { RequestOptions } from "@/api";

const apiCompetitionConfig: RequestOptions = {
    apiVersion: 'competition'
}

export function apiCompetition(method: HTTPMethod) {
    return API[method](apiCompetitionConfig);
}