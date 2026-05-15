export class UpdateProjectInfoDto {
  projectId?: number;
  projectName?: string;
  tokenId?: string;
  tokenIcon?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  totalSupply?: string;
  pricePerToken?: string;
  socialMetaJson?: object | null;
  minBuy?: number;
  maxBuy?: number;
  status?: 'upcoming' | 'active' | 'completed';
  createdAt?: Date | null;
  updatedAt?: Date | null;
}
