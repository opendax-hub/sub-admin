import { useQuery } from "react-query";
import apiOurTeam from "../apiOurTeam";
import { FETCH_SOCIAL } from "../constants";
import { ourTeamApiResponse, social } from "../ourTeam.type";

export const fetchSocial = async (
) => {
  return  await apiOurTeam('get')(
    `/socials`
  );
};

export const useFetchSocial = (
) => {
  return useQuery<ourTeamApiResponse<social[]>>(
    [FETCH_SOCIAL],
    () => fetchSocial()
  );
};
