import { useCreateLending } from "@/hooks/lending/handleLending/useCreateLending";
import LendingDetailNoId from "../lendingDetail/LendingDetailNoId";

function CreateLending() {
  const { mutate: lendingMutate } = useCreateLending();
  return <LendingDetailNoId
    mutateFunction={lendingMutate}
    resetFieldsAfterSubmit={true}
    buttonLabel="Create +"
  />
}

export default CreateLending;