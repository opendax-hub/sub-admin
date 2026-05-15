import { API } from 'api';
import { useMutation } from 'react-query';
import { config } from './config';
import { UPDATE_FREE_SALE_PROJECT } from './constants';
import { UpdateProjectInfoDto } from './types/update-project-info';

export const useUpdatePreSaleProjectInfo = (projectId: number) => {
  const mutation = useMutation(
    [UPDATE_FREE_SALE_PROJECT],
    (body: UpdateProjectInfoDto) => {
      return API.put(config)(`/admin/projects/${projectId}`, body);
    }
  );
  return mutation;
};
