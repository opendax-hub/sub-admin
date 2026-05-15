import { useParams } from "react-router-dom";
import CoinDetailNoId from "../components/CoinDetailNoId";
import { useFetchCoinDetail } from "@/hooks/coinList/handleCoinList/useFetchCoinDetail";
import { useRecoilValue } from "recoil";
import { currenciesState } from "@/recoils";

function CoinDetail() {
    const { id } = useParams();
    const { data: coinListDetailData, status } = useFetchCoinDetail({ currencyId: id || "" });
    const formData = coinListDetailData?.data;
    const currencies = useRecoilValue(currenciesState).filter((currency) => currency.id === formData?.currencyId);

    return <CoinDetailNoId
        currencies={currencies}
        mode="detail"
        initFormValue={formData}
        isLoading={status === "loading"}
    />
}

export default CoinDetail;