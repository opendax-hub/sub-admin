import { API } from "api";
import { CREATE_REWARD } from "../constants";
import { useMutation } from "react-query";
import { config } from "../config";

interface CreateReferralRewardBody {
    amount: number;
    currencyId: string;
}

const create = (body: CreateReferralRewardBody) => {
    return API.post(config)(`/admin/create-reward`, body);
};

export const useCreateReferralReward = () => {
    const mutation = useMutation(
        [CREATE_REWARD],
        (body: CreateReferralRewardBody) => {
            return create(body);
        }
    );
    return mutation;
};
