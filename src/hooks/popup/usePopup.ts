import { API } from 'api';
import { CREATE_POPUP, DELETE_POPUP, GET_POPUP_LIST, UPDATE_POPUP } from './constants';
import { useMutation, useQuery } from 'react-query';
import { config } from './config';
import { IPopup } from './types/popup';

export const useGetPopupList = () => {
  return useQuery<IPopup[]>(
    [GET_POPUP_LIST],
    () => API.get(config)(`/admin/popups`),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetPopup = (id: string) => {
  return useQuery<IPopup>(
    [GET_POPUP_LIST, id],
    () => API.get(config)(`/admin/popups/${id}`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
}

export const useCreatePopup = () => {
  const mutation = useMutation([CREATE_POPUP], (data: any) => {
    return API.post(config)(`/admin/create-popup`, data);
  });

  return mutation;
};


export const useUpdatePopup = () => {
  return useMutation([UPDATE_POPUP], ({ id, data }: { id: string; data: any }) =>
    API.put(config)(`/admin/update-popup/${id}`, data)
  );
};

export const useDeletePopup = () => {
  return useMutation([DELETE_POPUP], (id: string) =>
    API.delete(config)(`/admin/delete-popup/${id}`)
  );
};
