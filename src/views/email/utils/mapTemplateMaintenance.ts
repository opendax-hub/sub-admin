import dayjs from 'dayjs';
import { MaintenanceContent } from '../../annoucement/pages/Article/types';

export const mapTemplateMaintenance = (
  header: string,
  template: string,
  values: MaintenanceContent,
) => {
  const headerTemplate = header.replace('{{eventname}}', values.eventName || 'Scheduled Maintenance');

  return {
    header: headerTemplate,
    body: template
      .replace('{{eventname}}', values.eventName || 'Scheduled Maintenance')
      .replace('{{maintenanceStartDate}}', values.maintenanceStartDate ? dayjs(values.maintenanceStartDate).format('YYYY-MM-DD') : '')
      .replace('{{maintenanceStartTime}}', values.maintenanceStartTime ? dayjs(values.maintenanceStartTime).format('HH:mm') : '')
      .replace('{{maintenanceEndTime}}', values.maintenanceEndTime ? dayjs(values.maintenanceEndTime).format('HH:mm') : '')
      .replace('{{announcementDate}}', values.announcementDate ? dayjs(values.announcementDate).format('YYYY-MM-DD') : '')
  };
};

