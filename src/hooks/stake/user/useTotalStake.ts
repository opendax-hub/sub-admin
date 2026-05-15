import { useQuery } from "react-query";
import apiStake from "../apiStake";
import { TOTAL_STAKE } from "../constants";

export const fetchTotalStake = async () => {
    const result = await apiStake('get')(`users/total-stake`);
    return result;
  };
  
  export const useTotalStake = () => {
    return useQuery<{data:number}>(
      [TOTAL_STAKE],
      () =>  fetchTotalStake()
    );
  };
  