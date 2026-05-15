import { AnnouncementSidebarKey } from '../constants';

// ======= Định nghĩa types ======= //
export interface BaseAnnouncement {
  state: boolean;
  priority: number;
  photo_url: string;
  thumbnail_url: string;
  category: AnnouncementSidebarKey;
  name: string;
}

export interface BaseContentState {
  announcementDate: Date;
  moreInfoUrl: string;
}

export interface NewListingContent extends BaseContentState {
  tokenNameSymbol: string;
  tradingStartDate: Date;
  tradingPairs: string;
  depositsOpenDate: Date;
  withdrawalsOpenDate: Date;
}

export interface DelistingContent extends BaseContentState {
  tokenNameSymbol: string;
  delistedPairs: string;
  delistingDate: Date;
}

export interface MaintenanceContent {
  eventName: string;
  maintenanceStartDate: Date;
  maintenanceStartTime: Date;
  maintenanceEndTime: Date;
  announcementDate: Date;
}

export type ContentState = NewListingContent | DelistingContent;

export type AnnouncementState = {
  announcement: BaseAnnouncement;
  contentState: {
    [AnnouncementSidebarKey.NEW_LISTINGS]: NewListingContent;
    [AnnouncementSidebarKey.DELISTINGS]: DelistingContent;
    [AnnouncementSidebarKey.MAINTENANCE_NEWS]: MaintenanceContent;
  };
  tag: string[];
};

export const initNewListingContent: NewListingContent = {
  tokenNameSymbol: '',
  tradingStartDate: new Date(),
  tradingPairs: '',
  depositsOpenDate: new Date(),
  withdrawalsOpenDate: new Date(),
  announcementDate: new Date(),
  moreInfoUrl: '',
};

export const initDelistingContent: DelistingContent = {
  tokenNameSymbol: '',
  delistedPairs: '',
  delistingDate: new Date(),
  announcementDate: new Date(),
  moreInfoUrl: '',
};

export const initMaintenanceContent: MaintenanceContent = {
  eventName: '',
  maintenanceStartDate: new Date(),
  maintenanceStartTime: new Date(),
  maintenanceEndTime: new Date(),
  announcementDate: new Date(),
};
