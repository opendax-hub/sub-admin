import { useMutation } from "react-query";
import { CREATE_LENDING } from "../constants";
import apiLending from "../apiLending";
import { Lending } from "./type";

export function CreateLending(body: Lending) {
    return apiLending('post')('/lending', body);
}

export function useCreateLending() {
    const mutation = useMutation(CREATE_LENDING, (body: Lending) => {
        return CreateLending(body);
    });

    return mutation;
}