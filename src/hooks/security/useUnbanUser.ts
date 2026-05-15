import { useMutation, useQueryClient } from "react-query";
import apiSecurity from './apiSecurity';
import { BLACK_LIST, UNBAN_USER } from "./constant";
const unBanUser = async (userId: number)=>{
    return await apiSecurity('get')(`unban/${userId}`);
}


export function useUnBanUser() {
    const queryClient = useQueryClient();
    const mutation = useMutation(
      UNBAN_USER,
    (body: { userId: number }) => {
        return unBanUser(body.userId);
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [BLACK_LIST] });
        },
      }
    );
    return mutation;
  }