import { Moment } from 'moment';

export enum SocialType {
    REDDIT = 'reddit',
    TWITTER = 'twitter',
    DISCORD = 'discord',
    COINGECKO = 'coingecko',
    COINMARKETCAP = 'coinmarketcap',
    COINPAPRIKA = 'coinpaprika',
    LINK = 'link',
    TELEGRAM = 'telegram',
}

export interface TokenSocial {
    id: string;
    tokenId: string;
    url: string;
    socialType: SocialType;
}

export interface CoinDetail {
    id: string;
    currencyId: string;
    title: string;
    information: string;
    officialWebsite: string;
    releaseDate: Date | Moment | string;
    maximumSupply: number;
    createdAt: Date | Moment | string;
    updatedAt: Date | Moment | string;
    position: number;
    blockchainType: string;
    blockchainExplorerDisplay: string;
    blockchainExplorerUrl: string;
    tokenSocials: TokenSocial[];
}

export interface CoinListFetchArguments {
    page?: number;
    pageSize?: number;
    search?: string;
}

export interface CoinListResponseData {
    tokens: CoinDetail[];
    page: number;
    pageSize: number;
    totalItemCount: number;
    totalPageCount: number;
}

export interface CoinListResponse {
    httpStatusCode: number;
    data: CoinListResponseData;
}

export interface CoinDetailFetchArguments {
    currencyId: string;
    autoRefetch?: boolean;
}

export interface CoinDetailResponse {
    httpStatusCode: number;
    data: CoinDetail;
}

export interface CoinIdListResponse {
    httpStatusCode: number;
    data: string[];
}