import { useMutation, useQueryClient } from "react-query";
import apiLending from "../apiLending"
import { BLOCK_WITHDRAW, MEMBER_LENDING } from "../constants";

const blockWithdraw = async (accountId: number, isBlock: number)=>{
    return await apiLending('post')("/block-transfer", {accountId, isBlock});
}


export function useBlockWithdraw() {
    const queryClient = useQueryClient();
    const mutation = useMutation(
      BLOCK_WITHDRAW,
      (body: {accountId: number, isBlock: number}) => {
        return blockWithdraw(body.accountId, body.isBlock);
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [MEMBER_LENDING] });
        },
      }
    );
    return mutation;
  }