import { useQuery } from "react-query";
import apiLending from "../apiLending";
import { APILendingResponse } from "../apiResponse";
import { REWARD_STATISTIC } from "../constants";

type RewardStatisticData = {
  paid: number,
  needToPay: number
  currencyId: string
};
export const fetchRewardStatistic = async (
  lendingId: number,
  rewardId: number,
) => {
  const result = await apiLending('get')(
    `/reward/statistics?lendingId=${lendingId}&rewardId=${rewardId}`
  );
  return result;
};

export const useFetchPeriodStatistic = (
  lendingId: number,
  rewardId: number,
) => {
  return useQuery<APILendingResponse<RewardStatisticData>>(
    [REWARD_STATISTIC, lendingId, rewardId],
    () => fetchRewardStatistic(lendingId,  rewardId),
    {
      keepPreviousData: true,
    }
  );
};
