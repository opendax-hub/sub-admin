export interface PushRequest {
  id: number;
  title?: string;
  screenType: string;
  detailId: string;
  creatorUid: string;
  creatorEmail: string;
  status: string;
  successTokens: number;
  failedTokens: number;
  createdAt: string;
  updatedAt: string;
}
