export interface IBotConfig {
  projectId: number;
  numberBots: number;
  status: 'active' | 'paused' | 'stopped';
  maxUsdt: number;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateBotConfig {
  projectId: number;
  numberBots: number;
  status: 'active' | 'paused' | 'stopped';
  maxUsdt: number;
  createdAt: string;
  updatedAt: string;
}

export interface IUpdateBotConfig extends Partial<ICreateBotConfig> {}
