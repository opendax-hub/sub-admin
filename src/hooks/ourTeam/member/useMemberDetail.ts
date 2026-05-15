import { useQuery } from "react-query";
import apiOurTeam from "../apiOurTeam";
import {  MEMBER_DETAIL } from "../constants";
import { memberDetail, ourTeamApiResponse } from "../ourTeam.type";

export const getMemberDetail = (id: string) => {
  return  apiOurTeam('get')(`/detail/${id}`);
};

export const useMemberDetail = (id: string) => {
    return  useQuery<ourTeamApiResponse<memberDetail>>([MEMBER_DETAIL,id], () => {
    return getMemberDetail(id);
  });
};
