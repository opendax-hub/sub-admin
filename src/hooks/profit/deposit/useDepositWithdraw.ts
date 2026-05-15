import { API } from "api";
import { POST_DEPOSIT_WITHDRAW } from "../constants";
import { useMutation } from "react-query";
import { config } from "../config";
import { ProfitDepositWithdrawBody } from "../models";

const depositWithdraw = (body: ProfitDepositWithdrawBody) => {
  return API.post(config)(`/admin/profit/deposit/withdraw`, body);
};

export const useProfitDepositWithdraw = () => {
  const mutation = useMutation(
    [POST_DEPOSIT_WITHDRAW],
    (body: ProfitDepositWithdrawBody) => {
      return depositWithdraw(body);
    }
  );
  return mutation;
};
