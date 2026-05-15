type ApiResponse<T> = {
  data: T;
  limit?: number;
  page?: number;
  total?: number;
};
export default ApiResponse;
