import { useCreateCoinDetail } from "@/hooks/coinList/handleCoinList/useCreateCoinDetail";
import CoinDetailNoId from "../components/CoinDetailNoId";
import { useRecoilValue } from "recoil";
import { currenciesState } from "@/recoils";
import { useFetchCoinIdList } from "@/hooks/coinList/handleCoinList/useFetchCoinIdList";

function CreateCoin() {
    const { mutate: coinListMutate } = useCreateCoinDetail();
    const { data: coinIdListData, status } = useFetchCoinIdList();
    const coinIdList = coinIdListData ? coinIdListData.data : [];
    const currencies = useRecoilValue(currenciesState).filter((currency) => !coinIdList.includes(currency.id));

    return <CoinDetailNoId
        currencies={currencies}
        mutateFunction={coinListMutate}
        mode="create"
        isLoading={ status === "loading" }
    />
}

export default CreateCoin;