import { API } from 'api';
import { APPROVE_LISTING_SUBMITION } from '../constants';
import { useMutation } from 'react-query';
import { config } from '../config';
interface ApproveListingSubmitionBody {
  submitionId: string;
}

export const approveListingSubmition = (body: ApproveListingSubmitionBody) => {
  return API.post(config)(`/admin/listing/approve`, {
    submitionId: body?.submitionId,
  });
};

export const useApproveListingSubmition = () => {
  const mutation = useMutation(
    [APPROVE_LISTING_SUBMITION],
    (body: ApproveListingSubmitionBody) => {
      return approveListingSubmition(body);
    }
  );
  return mutation;
};
