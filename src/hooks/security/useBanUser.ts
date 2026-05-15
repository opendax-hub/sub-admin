import { useMutation, useQueryClient } from "react-query";
import apiSecurity from './apiSecurity';
import { BAN_USER, BLACK_LIST } from "./constant";
const banUser = async (userId: number)=>{
    return await apiSecurity('get')(`ban/${userId}`);
}


export function useBanUser() {
    const queryClient = useQueryClient();
    const mutation = useMutation(
      BAN_USER,
    (body: { userId: number }) => {
        return banUser(body.userId);
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [BLACK_LIST] });
        },
      }
    );
    return mutation;
  }