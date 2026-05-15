import { useParams } from "react-router-dom";
import LendingDetailNoId from "./LendingDetailNoId";
import { useFetchLendingDetail } from "@/hooks/lending/handleLending/useFetchLendingDetail";
import { toNumber } from "lodash";
import { Lending } from "@/hooks/lending/handleLending/type";

function LendingDetail() {
    const { lendingId } = useParams();

    const { data, isLoading } = useFetchLendingDetail(lendingId as string);
    const value = data?.data?.lending;
    
    return <LendingDetailNoId initFormValue={{...value,
        totalAmount: toNumber(value?.totalAmount),
        capAmount: toNumber(value?.capAmount),
        minAmount: toNumber(value?.minAmount),
        capAmountPerUser: toNumber(value?.capAmountPerUser),
        active: !!value?.active,} as Lending} 
        isLoading={isLoading} 
    />
}

export default LendingDetail;