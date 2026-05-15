import { API } from "api";
import { POST_CREATE_INVESTOR } from "../constants";
import { useMutation } from "react-query";
import { config } from "../config";
import { ProfitCreateInvestorBody } from "../models";

const createInvestor = (body: ProfitCreateInvestorBody) => {
  return API.post(config)(`/admin/profit/investor/create-investor`, body);
};

export const useCreateInvestor = () => {
  const mutation = useMutation(
    [POST_CREATE_INVESTOR],
    (body: ProfitCreateInvestorBody) => {
      return createInvestor(body);
    }
  );
  return mutation;
};
