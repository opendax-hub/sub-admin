import { API, HTTPMethod } from "@/api";
import { RequestOptions } from "@/api";

const apiCoinListConfig: RequestOptions = {
    apiVersion: 'coinList'
}

export function apiCoinList(method: HTTPMethod) {
    return API[method](apiCoinListConfig)
}