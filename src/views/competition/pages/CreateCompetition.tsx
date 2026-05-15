import { useCreateCompetition } from "@/hooks/competition/handleCompetition/useCreateCompetitions";
import { useMarkets } from "@/hooks/markets/useMarkets";
import { currenciesState } from "@/recoils";
import { useRecoilValue } from "recoil";
import { CompetitionDetailNoId } from "../components/CompetitionDetailNoId";

export function CreateCompetition() {
    const currencies = useRecoilValue(currenciesState);
    const { data: markets, isLoading: isLoadingMarkets } = useMarkets();
    const { mutate: createCompetitionMutate, isLoading: createCompetitionLoading } = useCreateCompetition();

    return (
        <CompetitionDetailNoId
            mutateFunction={createCompetitionMutate}
            mode={"create"}
            currencies={currencies}
            markets={markets ?? []}
            isLoading={isLoadingMarkets}
            submitLoading={createCompetitionLoading}
        />
    )
}
