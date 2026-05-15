import { Moment } from "moment";
import { Member } from "./handleCompetition/useFetchHostUsers";
import { history } from "../stake/types/history";

export type CompetitionType = 'stake' | 'trade' | 'deposit';

export interface Award {
    id: string,
    prize: string,
    rank: number,
}

export interface Rank {
    id: number;
    memberId: number;
    rank: number;
    volume: string;
    uid: string;
    email: string;
}

export interface HistoryAward {
    id: number;
    competitionId: number;
    memberId: number;
    rank: number;
    prize: string;
    isSent: boolean;
    createdAt: Date;
    updatedAt: Date;
    awardCurrency: string;
}

export interface HistoryTransfer {
    id: string;
    memberId: string;
    prize: string;
    createdAt: Date;
    uid: string;
    email: string;
    rewardCurrencyId: string;
}

export interface CompetitionRankingFetchArguments {
    competitionId: string;
    page?: number;
    pageSize?: number;
}

export interface CompetitionRankingFetchResponse {
    data: {
        ranks: History[];
        totalItemCount: number;
    };
    httpStatusCode: number;
}

export interface CompetitionAwardHistoryFetchArguments {
    page?: number;
    pageSize?: number;
    competitionId?: string;
}

export interface CompetitionTransferHistoryFetchArguments {
    page?: number;
    pageSize?: number;
    competitionId?: string;
}

export interface CompetitionAwardHistoryFetchResponse {
    data: {
        histories: HistoryAward[];
        totalItemCount: number;
    };
    httpStatusCode: number;
}

export interface CompetitionTransferHistoryFetchResponse {
    data: {
        histories: HistoryTransfer[];
        totalItemCount: number;
    };
    httpStatusCode: number;
}

export interface Competition {
    id: string;
    currencyId: string;
    type: CompetitionType;
    bannerUrl: string | null;
    marketIds: string | null;
    startDate: string;
    endDate: string;
    title: string;
    description: string;
    rewardCurrencyId: string;
    createdAt: Date;
    updatedAt: Date;
    startUpdatedAt: Date | null;
    endUpdatedAt: Date | null;
    isUpdating: boolean;
    isFinished: boolean;
    hostMemberId: string;
    awards: Award[] | null;
}

export interface History {
    id: string;
    memberId: string;
    competitionId: string;
    prize: string;
    createdAt: Date;
    updatedAt: Date;
    rewardCurrencyId: string;
    uid: string;
    email: string;
    rank: number;
    isSent: boolean;
}

export interface CompetitionAwardTransfer {
    id: string;
    // awardId: number;
    memberId: number;
}

export interface CompetitionFormValues extends Omit<Competition, 'marketIds'> {
    marketIds: string[];
    time?: [Moment, Moment];
    totalAwards?: string;
    currentHostUser: {
        member: Member,
        accountBalance: string,
        hostBalance: string,
        totalBalance: string
    }
}

export type CompetitionStatus = 'RUNNING' | 'UPCOMING' | 'ENDED';

export interface CompetitionListFetchArguments {
    page?: number;
    pageSize?: number;
    currencyId?: string;
    type?: CompetitionType;
    startDate?: string;
    endDate?: string;
    status?: CompetitionStatus;
}

export interface CompetitionListResponse {
    data: {
        competitions: Competition[];
        totalItemCount: number;
    },
    httpStatusCode: number;
}

export interface CompetitionDetailFetchArguments {
    competitionId: string;
    autoRefetch?: boolean;
};

export interface CompetitionDetailResponse {
    data: {
        competition: Competition;
        awards: Award[];
        memberCount: number;
        totalAwards: string;
    };
    httpStatusCode: number;
}

export interface CompetitionHistoryListFetchArguments {
    competitionId: string;
}

export interface CompetitionHistoryListResponse {
    data: {
        histories: History[];
    };
    httpStatusCode: number;
}

export interface CompetitionAwardTransferFetchArguments {
    competitionId: string;
}

export interface CompetitionAwardTransferRequestBody {
    awards: Omit<CompetitionAwardTransfer, "id">[];
}
