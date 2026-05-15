import { API } from "api";
import { POST_TRADE_WITHDRAW } from "../constants";
import { useMutation } from "react-query";
import { config } from "../config";
import { ProfitDepositWithdrawBody } from "../models";

const tradeWithdraw = (body: ProfitDepositWithdrawBody) => {
  return API.post(config)(`/admin/profit/trade/withdraw`, body);
};

export const useProfitTradeWithdraw = () => {
  const mutation = useMutation(
    [POST_TRADE_WITHDRAW],
    (body: ProfitDepositWithdrawBody) => {
      return tradeWithdraw(body);
    }
  );
  return mutation;
};
