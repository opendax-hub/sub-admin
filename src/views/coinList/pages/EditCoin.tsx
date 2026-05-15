import { useEditCoinDetail } from "@/hooks/coinList/handleCoinList/useEditCoinDetail";
import { useFetchCoinDetail } from "@/hooks/coinList/handleCoinList/useFetchCoinDetail";
import { useFetchCoinIdList } from "@/hooks/coinList/handleCoinList/useFetchCoinIdList";
import { currenciesState } from "@/recoils";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import CoinDetailNoId from "../components/CoinDetailNoId";

function EditCoin() {
    const { id } = useParams();
    const { data: coinDetailData, status: coinDetailStatus } = useFetchCoinDetail({ currencyId: id || "", autoRefetch: false});
    const formData = coinDetailData?.data;
    const { mutate: coinListMutate } = useEditCoinDetail(formData?.id || "");
    const { data: coinIdListData, status: coinIdListStatus } = useFetchCoinIdList();
    const coinIdList = coinIdListData ? coinIdListData.data : [];
    const currencies = useRecoilValue(currenciesState).filter(
        (currency) => !coinIdList.includes(currency.id) || currency.id === formData?.currencyId
    );

    return <CoinDetailNoId
        currencies={currencies}
        isLoading={coinDetailStatus === 'loading' || coinIdListStatus === 'loading'}
        initFormValue={formData}
        mode="edit"
        mutateFunction={coinListMutate}
    />
}

export default EditCoin;