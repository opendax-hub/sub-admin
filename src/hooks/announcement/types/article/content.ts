export interface AnnouncementNewListingContent {
    tokenNameSymbol: string;
    tradingStartDate: Date | null;
    tradingPairs: string;
    depositsOpenDate: Date | null;
    withdrawalsOpenDate: Date | null;
    moreInfoUrl: string;
    announcementDate: Date | null;
  }
