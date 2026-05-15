import { useFetchLendingDetail } from "@/hooks/lending/handleLending/useFetchLendingDetail";
import LendingDetailNoId from "../lendingDetail/LendingDetailNoId";
import { useParams } from "react-router-dom";
import { toNumber } from "lodash";
import { useEditLending } from "@/hooks/lending/handleLending/useEditLending";
import { Lending } from "@/hooks/lending/handleLending/type";

function EditLending() {
    const { lendingId } = useParams();
    const {data, isLoading} = useFetchLendingDetail(lendingId as string);
    const {mutate: lendingMutate} = useEditLending(toNumber(lendingId));
    const value = data?.data?.lending;
    return <LendingDetailNoId 
        mutateFunction={lendingMutate} 
        initFormValue={{
            ...value,
            totalAmount: toNumber(value?.totalAmount),
            capAmount: toNumber(value?.capAmount),
            minAmount: toNumber(value?.minAmount),
            capAmountPerUser: toNumber(value?.capAmountPerUser),
            active: !!value?.active,
        } as Lending} 
        buttonLabel="Edit +"
        isLoading={isLoading}
    />
}

export default EditLending;