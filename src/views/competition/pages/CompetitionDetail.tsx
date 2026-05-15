import { useFetchCompetitionDetail } from "@/hooks/competition/handleCompetition/useFetchCompetitionDetail";
import { CompetitionFormValues } from "@/hooks/competition/types";
import { useMarkets } from "@/hooks/markets/useMarkets";
import { currenciesState } from "@/recoils";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { CompetitionDetailNoId } from "../components/CompetitionDetailNoId";
import { useFetchHostUserBalance } from "@/hooks/competition/handleCompetition/useFetchHostUserBalance";

export function CompetitionDetail() {
    const { competitionId } = useParams();
    const currencies = useRecoilValue(currenciesState);
    const { data: markets, isLoading } = useMarkets();
    const { data: competitionResponse, isLoading: competitionLoading } = useFetchCompetitionDetail({ competitionId: competitionId || "" });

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
            initFormValue={formData}
            isLoading={competitionLoading || isLoading || hostUserLoading}
            mode="detail"
            currencies={currencies}
            markets={markets ?? []}
        />
    )
}
