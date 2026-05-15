import { API } from 'api';
import { REJECT_LISTING_SUBMITION } from '../constants';
import { useMutation } from 'react-query';
import { config } from '../config';
interface RejectListingSubmitionBody {
  submitionId: string;
}

export const rejectListingSubmition = (body: RejectListingSubmitionBody) => {
  return API.post(config)(`/admin/listing/reject`, {
    submitionId: body?.submitionId,
  });
};

export const useRejectListingSubmition = () => {
  const mutation = useMutation(
    [REJECT_LISTING_SUBMITION],
    (body: RejectListingSubmitionBody) => {
      return rejectListingSubmition(body);
    }
  );
  return mutation;
};
