export type TaskType = 'DEPOSIT' | 'TRADE';

export interface ITask {
    startedAt: Date;
    taskId?: string;
    taskName: string;
    taskType: TaskType;
    currencyId: string;
    amount: number;
    iconUrl?:string;
    createdAt?: Date;
    depositAt?: Date; 
    marketIds?: string;
}
