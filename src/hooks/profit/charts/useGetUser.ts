import { API } from "api";
import { GET_USER } from "../constants";
import { useMutation } from "react-query";
import { config } from "../config";

interface IGetUserBody {
  uid: string;
}

const getUser = (uid: string) => {
  return API.get(config)(`/admin/profit/deposit/user/${uid}`);
};

export const useGetUser = () => {
  const mutation = useMutation(
    [GET_USER],
    (uid: string) => {
      return getUser(uid);
    }
  );
  return mutation;
};
