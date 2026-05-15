import { COMPETITION_DETAIL } from "@/hooks/competition/constants";
import { useEditCompetition } from "@/hooks/competition/handleCompetition/useEditCompetition";
import { useFetchCompetitionDetail } from "@/hooks/competition/handleCompetition/useFetchCompetitionDetail";
import { CompetitionFormValues } from "@/hooks/competition/types";
import { useMarkets } from "@/hooks/markets/useMarkets";
import { currenciesState } from "@/recoils";
import { useEffect } from "react";
import { useQueryClient } from "react-query";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { CompetitionDetailNoId } from "../components/CompetitionDetailNoId";
import { useFetchHostUserBalance } from "@/hooks/competition/handleCompetition/useFetchHostUserBalance";

export function EditCompetition() {
    const { competitionId } = useParams();
    const queryClient = useQueryClient();

    useEffect(() => {
        queryClient.invalidateQueries(COMPETITION_DETAIL);
    }, []);
    const currencies = useRecoilValue(currenciesState);
    const { data: markets, isLoading } = useMarkets();
    const { data: competitionResponse, isLoading: competitionLoading } = useFetchCompetitionDetail({
        competitionId: competitionId || "",
        autoRefetch: false,
    });
    const { mutate: editCompetitionMutate, isLoading: editCompetitionLoading } = useEditCompetition(competitionId || "");

    const hostMemberId = competitionResponse?.data.competition.hostMemberId;
    const rewardCurrencyId = competitionResponse?.data.competition.rewardCurrencyId;
    const { data: currentHostUserResponse, isLoading: hostUserLoading } = useFetchHostUserBalance(hostMemberId, rewardCurrencyId);

    const formData: CompetitionFormValues = {
        ...competitionResponse?.data.competition,
        marketIds: competitionResponse?.data.competition.marketIds?.split(',') ?? [],
        awards: competitionResponse?.data?.competition.awards ?? [],
        totalAwards: competitionResponse?.data.totalAwards,
        currentHostUser: currentHostUserResponse?.data,
    } as CompetitionFormValues;

    return (
        <CompetitionDetailNoId
            mutateFunction={editCompetitionMutate}
            initFormValue={formData}
            isLoading={competitionLoading || isLoading || hostUserLoading}
            mode="edit"
            currencies={currencies}
            markets={markets ?? []}
            submitLoading={editCompetitionLoading}
        />
    )
}
