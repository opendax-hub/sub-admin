import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { CreateTemplatePayload, EmailTemplate } from '../model';
import { FETCH_TEMPLATES } from './constant';

/**
 * Creates a new email template
 * @param templateData The template data to create
 * @returns Promise with the created template
 */
export const createTemplate = (templateData: CreateTemplatePayload) => {
  return API.post(config)('/admin/templates', templateData);
};

/**
 * Hook for creating email templates
 * @returns React Query mutation object for template creation
 */
export const useCreateTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation<EmailTemplate, Error, CreateTemplatePayload>(
    (templateData: CreateTemplatePayload) => createTemplate(templateData),
    {
      // When the mutation succeeds, invalidate the templates query
      onSuccess: () => {
        queryClient.invalidateQueries([FETCH_TEMPLATES]);
      },
    }
  );
};
