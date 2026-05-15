import { API } from 'api';
import { useMutation, useQuery } from 'react-query';
import { config } from '../config';
import {
  GET_PRODUCTS,
  GET_PRODUCT_DETAILS,
  GET_PRODUCT_RANGES,
  CREATE_PRODUCT,
  UPDATE_PRODUCT_STATUS,
  UPDATE_PRODUCT_RATE,
  UPDATE_PRODUCT_MIN_AMOUNT,
  UPDATE_HOST_UID,
} from './constants';
import {
  IProduct,
  ICreateProductBody,
  IUpdateProductStatusBody,
  IUpdateProductRateBody,
  IUpdateProductMinAmountBody,
  IProductsResponse,
  IUpdateHostUidBody,
} from './types';

export const useGetProducts = (page = 1, limit = 10) => {
  return useQuery<IProductsResponse>(
    [GET_PRODUCTS, page, limit],
    () => API.get(config)(`/admin/products?page=${page}&limit=${limit}`),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetProductDetails = (id: string) => {
  return useQuery<IProduct>(
    [GET_PRODUCT_DETAILS, id],
    () => API.get(config)(`/admin/products/${id}`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetProductRanges = (id: string) => {
  return useQuery(
    [GET_PRODUCT_RANGES, id],
    () => API.get(config)(`/admin/products/${id}/ranges`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useCreateProduct = () => {
  return useMutation([CREATE_PRODUCT], (data: ICreateProductBody) => {
    return API.post(config)(`/admin/products`, data);
  });
};

export const useUpdateProductStatus = () => {
  return useMutation(
    [UPDATE_PRODUCT_STATUS],
    ({ id, data }: { id: string; data: IUpdateProductStatusBody }) => {
      return API.put(config)(`/admin/products/${id}/status`, data);
    }
  );
};

export const useUpdateProductRate = () => {
  return useMutation(
    [UPDATE_PRODUCT_RATE],
    ({ id, data }: { id: string; data: IUpdateProductRateBody }) => {
      return API.put(config)(`/admin/products/${id}/rate`, data);
    }
  );
};

export const useUpdateProductMinAmount = () => {
  return useMutation(
    [UPDATE_PRODUCT_MIN_AMOUNT],
    ({ id, data }: { id: string; data: IUpdateProductMinAmountBody }) => {
      return API.put(config)(`/admin/products/${id}/min-amount`, data);
    }
  );
};

export const useUpdateHostUid = () => {
  return useMutation(
    [UPDATE_HOST_UID],
    ({ id, data }: { id: string; data: IUpdateHostUidBody }) => {
      return API.put(config)(`/admin/products/${id}/host-uid`, data);
    }
  );
};